/**
 * server/routes/admin.js
 * Admin API routes — protected endpoints for dashboard data.
 * Connects to real MongoDB Contact collection.
 *
 * Add to server/index.js:
 *   import adminRoutes from './routes/admin.js'
 *   app.use('/api/admin', adminRoutes)
 */

import express from 'express'
import Contact from '../models/Contact.js'

const router = express.Router()

// Simple auth middleware — replace with JWT in production
const requireAdmin = (req, res, next) => {
  const token = req.headers['x-admin-token']
  if (token !== (process.env.ADMIN_SECRET || 'nexus-admin-secret')) {
    return res.status(401).json({ message: 'Unauthorized' })
  }
  next()
}

// GET /api/admin/stats
router.get('/stats', requireAdmin, async (req, res) => {
  try {
    const total = await Contact.countDocuments()
    const thisMonth = await Contact.countDocuments({
      createdAt: { $gte: new Date(new Date().setDate(1)) }
    })
    const byService = await Contact.aggregate([
      { $group: { _id: '$projectType', count: { $sum: 1 } } },
      { $sort: { count: -1 } }
    ])
    res.json({ total, thisMonth, byService })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// GET /api/admin/contacts
router.get('/contacts', requireAdmin, async (req, res) => {
  try {
    const { status, page = 1, limit = 20 } = req.query
    const query = status ? { status } : {}
    const contacts = await Contact.find(query)
      .sort({ createdAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))
    const total = await Contact.countDocuments(query)
    res.json({ contacts, total, page: Number(page), pages: Math.ceil(total / limit) })
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

// PATCH /api/admin/contacts/:id/status
router.patch('/contacts/:id/status', requireAdmin, async (req, res) => {
  try {
    const { status } = req.body
    const validStatuses = ['new', 'contacted', 'qualified', 'proposal', 'won', 'lost']
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Invalid status' })
    }
    const contact = await Contact.findByIdAndUpdate(
      req.params.id,
      { status },
      { new: true }
    )
    if (!contact) return res.status(404).json({ message: 'Contact not found' })
    res.json(contact)
  } catch (err) {
    res.status(500).json({ message: err.message })
  }
})

export default router
