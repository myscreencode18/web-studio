import Contact from '../models/Contact.js'
import nodemailer from 'nodemailer'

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

export const submitContact = async (req, res) => {
  try {
    const { name, email, company, projectType, message } = req.body

    // Save to DB
    const contact = await Contact.create({
      name,
      email,
      company,
      projectType,
      message,
      ipAddress: req.ip,
    })

    // Send notification email (optional)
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

export const getContacts = async (req, res) => {
  try {
    const contacts = await Contact.find().sort({ createdAt: -1 })
    res.json({ success: true, count: contacts.length, data: contacts })
  } catch (error) {
    res.status(500).json({ success: false, message: error.message })
  }
}
