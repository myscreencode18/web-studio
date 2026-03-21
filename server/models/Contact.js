// /**
//  * Contact.js  ← REPLACE server/models/Contact.js
//  *
//  * Changes from original:
//  *  - status enum updated to 6 CRM stages (new/contacted/qualified/proposal/won/lost)
//  *  - projectType enum expanded to all 8 services
//  *  - Added: read, starred, priority fields
//  */

import mongoose from 'mongoose'

const contactSchema = new mongoose.Schema(
  {
    // ── Core fields (unchanged) ────────────────────────────
    name: {
      type: String,
      required: [true, 'Name is required'],
      trim: true,
      maxlength: [100, 'Name cannot exceed 100 characters'],
    },
    email: {
      type: String,
      required: [true, 'Email is required'],
      lowercase: true,
      trim: true,
      match: [/^\S+@\S+\.\S+$/, 'Please provide a valid email'],
    },
    company: {
      type: String,
      trim: true,
      maxlength: [100, 'Company name cannot exceed 100 characters'],
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      maxlength: [2000, 'Message cannot exceed 2000 characters'],
    },
    ipAddress: String,

    // ── UPDATED: projectType enum — all 8 services ─────────
    projectType: {
      type: String,
      required: [true, 'Project type is required'],
      enum: [
        'Web Development',
        'Career Consulting',
        'AI Automation',
        'Data Dashboards',
        'Internal Tools',
        'Startup MVP',
        'Personal Digital Assets',
        'Growth System',
        'Full Studio Engagement',
        'Strategy Session',
      ],
    },

    // ── UPDATED: status — 6 CRM pipeline stages ───────────
    status: {
      type: String,
      enum: ['new', 'contacted', 'qualified', 'proposal', 'won', 'lost'],
      default: 'new',
    },

    // ── NEW: priority ──────────────────────────────────────
    priority: {
      type: String,
      enum: ['high', 'medium', 'low'],
      default: 'medium',
    },

    // ── NEW: message inbox state ───────────────────────────
    read: {
      type: Boolean,
      default: false,
    },
    starred: {
      type: Boolean,
      default: false,
    },

    // ── NEW: lead source tracking ──────────────────────────
    source: {
      type: String,
      default: 'Website',
    },
  },
  { timestamps: true }
)

// Index for fast admin queries
contactSchema.index({ status: 1, createdAt: -1 })
contactSchema.index({ read: 1, createdAt: -1 })

export default mongoose.model('Contact', contactSchema)

/**
 * Contact.js  ← REPLACE server/models/Contact.js
 *
 * Changes from original:
 *  - status enum updated to 6 CRM stages (new/contacted/qualified/proposal/won/lost)
 *  - projectType enum expanded to all 8 services
 *  - Added: read, starred, priority fields
 */