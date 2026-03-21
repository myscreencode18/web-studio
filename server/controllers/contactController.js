
/**
 * contactController.js  ← REPLACE server/controllers/contactController.js
 *
 * New functions added:
 *  - getStats()      → GET /api/contact/stats
 *  - updateStatus()  → PATCH /api/contact/:id/status
 *  - updateRead()    → PATCH /api/contact/:id/read
 *  - updateStarred() → PATCH /api/contact/:id/starred
 *
 * Existing functions unchanged:
 *  - submitContact() → POST /api/contact
 *  - getContacts()   → GET  /api/contact  (now requires adminAuth)
 */

import Contact from '../models/Contact.js'
import nodemailer from 'nodemailer'

// ── Nodemailer (unchanged) ─────────────────────────────────────────
const createTransporter = () => {
  if (process.env.EMAIL_USER && process.env.EMAIL_PASS) {
    return nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    })
  }
  return null
}

// ── EXISTING: Submit contact form ──────────────────────────────────
export const submitContact = async (req, res) => {
  try {
    const { name, email, company, projectType, message } = req.body

    const contact = await Contact.create({
      name,
      email,
      company,
      projectType,
      message,
      ipAddress: req.ip,
      source: req.body.source || 'Website',
    })

    const transporter = createTransporter()
    if (transporter) {
      const mailOptions = {
        from: process.env.EMAIL_USER,
        to: process.env.EMAIL_USER,
        subject: `[Nexus Studio] New Project Brief — ${projectType}`,
        html: `
          <div style="font-family: 'DM Sans', sans-serif; max-width: 600px; margin: 0 auto; background: #060608; color: #f0f0ff; padding: 40px; border: 1px solid #1e1e32;">
            <h2 style="color: #00e5ff; font-family: 'Syne', sans-serif; margin-bottom: 8px;">New Project Brief</h2>
            <p style="color: #9898b8; margin-top: 0;">Received ${new Date().toLocaleString()}</p>
            <hr style="border-color: #1e1e32; margin: 24px 0;" />
            <table style="width: 100%; border-collapse: collapse;">
              ${[
                ['Name', name],
                ['Email', email],
                ['Company', company || 'Not provided'],
                ['Project Type', projectType],
              ].map(([label, value]) => `
                <tr>
                  <td style="padding: 10px 0; color: #5a5a7a; font-size: 12px; font-family: monospace; text-transform: uppercase; letter-spacing: 2px; width: 140px; vertical-align: top;">${label}</td>
                  <td style="padding: 10px 0; color: #f0f0ff;">${value}</td>
                </tr>
              `).join('')}
            </table>
            <hr style="border-color: #1e1e32; margin: 24px 0;" />
            <p style="color: #5a5a7a; font-size: 12px; font-family: monospace; text-transform: uppercase; letter-spacing: 2px; margin-bottom: 8px;">Project Brief</p>
            <p style="color: #9898b8; line-height: 1.7;">${message}</p>
          </div>
        `,
      }
      await transporter.sendMail(mailOptions)
    }

    res.status(201).json({
      success: true,
      message: 'Your project brief has been received. We will respond within 24 hours.',
      id: contact._id,
    })
  } catch (error) {
    console.error('Contact form error:', error)
    res.status(500).json({
      success: false,
      message: 'Failed to submit. Please try again or email us directly.',
    })
  }
}

// ── EXISTING: Get all contacts (now protected) ─────────────────────
export const getContacts = async (req, res) => {
  try {
    const {
      status,
      priority,
      read,
      starred,
      search,
      page = 1,
      limit = 50,
      sort = '-createdAt',
    } = req.query

    // Build query
    const query = {}
    if (status && status !== 'all')     query.status   = status
    if (priority && priority !== 'all') query.priority = priority
    if (read !== undefined)             query.read     = read === 'true'
    if (starred === 'true')             query.starred  = true

    // Text search across name, email, company, message
    if (search) {
      query.$or = [
        { name:        { $regex: search, $options: 'i' } },
        { email:       { $regex: search, $options: 'i' } },
        { company:     { $regex: search, $options: 'i' } },
        { projectType: { $regex: search, $options: 'i' } },
        { message:     { $regex: search, $options: 'i' } },
      ]
    }

    const skip  = (Number(page) - 1) * Number(limit)
    const total = await Contact.countDocuments(query)
    const contacts = await Contact
      .find(query)
      .sort(sort)
      .skip(skip)
      .limit(Number(limit))

    res.json({
      success: true,
      total,
      page:  Number(page),
      pages: Math.ceil(total / Number(limit)),
      data:  contacts,
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// ── NEW: Stats for admin overview dashboard ────────────────────────
export const getStats = async (req, res) => {
  try {
    const now      = new Date()
    const thisMonthStart = new Date(now.getFullYear(), now.getMonth(), 1)
    const lastMonthStart = new Date(now.getFullYear(), now.getMonth() - 1, 1)

    // Parallel queries — all run simultaneously
    const [
      total,
      thisMonth,
      lastMonth,
      unread,
      byStatus,
      byService,
      bySource,
      recent,
    ] = await Promise.all([
      // Total all time
      Contact.countDocuments(),

      // This calendar month
      Contact.countDocuments({ createdAt: { $gte: thisMonthStart } }),

      // Last calendar month (for growth % calculation)
      Contact.countDocuments({
        createdAt: { $gte: lastMonthStart, $lt: thisMonthStart },
      }),

      // Unread messages
      Contact.countDocuments({ read: false }),

      // Count per pipeline status
      Contact.aggregate([
        { $group: { _id: '$status', count: { $sum: 1 } } },
      ]),

      // Count per service type
      Contact.aggregate([
        { $group: { _id: '$projectType', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),

      // Count per lead source
      Contact.aggregate([
        { $group: { _id: '$source', count: { $sum: 1 } } },
        { $sort: { count: -1 } },
      ]),

      // 5 most recent submissions
      Contact.find().sort({ createdAt: -1 }).limit(5),
    ])

    // Leads growth vs last month
    const leadsGrowthPct = lastMonth === 0
      ? 100
      : Math.round(((thisMonth - lastMonth) / lastMonth) * 100)

    // Won count (for conversion rate)
    const won = byStatus.find(s => s._id === 'won')?.count || 0
    const conversionRate = total === 0 ? 0 : Math.round((won / total) * 100 * 10) / 10

    // Shape byStatus into a keyed object
    const statusCounts = byStatus.reduce((acc, s) => {
      acc[s._id] = s.count
      return acc
    }, {})

    res.json({
      success: true,
      data: {
        total,
        thisMonth,
        lastMonth,
        leadsGrowth:    `${leadsGrowthPct >= 0 ? '+' : ''}${leadsGrowthPct}%`,
        unread,
        conversionRate,
        won,
        statusCounts,
        byService:  byService.map(s => ({ label: s._id, value: s.count })),
        bySource:   bySource.map(s  => ({ label: s._id, value: s.count })),
        recent,
      },
    })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// ── NEW: Update pipeline status ────────────────────────────────────
export const updateStatus = async (req, res) => {
  try {
    const { status } = req.body
    const validStatuses = ['new', 'contacted', 'qualified', 'proposal', 'won', 'lost']

    if (!validStatuses.includes(status)) {
      return res.status(400).json({ success: false, message: 'Invalid status value.' })
    }

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true, runValidators: true }
    )

    if (!contact) {
      return res.status(404).json({ success: false, message: 'Contact not found.' })
    }

    res.json({ success: true, data: contact })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// ── NEW: Toggle read / unread ──────────────────────────────────────
export const updateRead = async (req, res) => {
  try {
    const { read } = req.body

    if (typeof read !== 'boolean') {
      return res.status(400).json({ success: false, message: 'read must be a boolean.' })
    }

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { read },
      { new: true }
    )

    if (!contact) {
      return res.status(404).json({ success: false, message: 'Contact not found.' })
    }

    res.json({ success: true, data: contact })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

// ── NEW: Toggle starred ────────────────────────────────────────────
export const updateStarred = async (req, res) => {
  try {
    const { starred } = req.body

    if (typeof starred !== 'boolean') {
      return res.status(400).json({ success: false, message: 'starred must be a boolean.' })
    }

    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { starred },
      { new: true }
    )

    if (!contact) {
      return res.status(404).json({ success: false, message: 'Contact not found.' })
    }

    res.json({ success: true, data: contact })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}

