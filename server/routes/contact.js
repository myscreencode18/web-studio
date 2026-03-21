// import express from 'express'
// import rateLimit from 'express-rate-limit'
// import { body, validationResult } from 'express-validator'
// import { submitContact, getContacts } from '../controllers/contactController.js'

// const router = express.Router()

// // Rate limiting: 5 submissions per 15 minutes per IP
// const contactLimiter = rateLimit({
//   windowMs: 15 * 60 * 1000,
//   max: 5,
//   message: { success: false, message: 'Too many submissions. Please wait 15 minutes.' },
//   standardHeaders: true,
//   legacyHeaders: false,
// })

// // Validation middleware
// const validateContact = [
//   body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
//   body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
//   body('projectType').notEmpty().withMessage('Project type is required'),
//   body('message').trim().notEmpty().withMessage('Message is required').isLength({ min: 20, max: 2000 }).withMessage('Message must be 20-2000 characters'),
//   (req, res, next) => {
//     const errors = validationResult(req)
//     if (!errors.isEmpty()) {
//       return res.status(400).json({ success: false, errors: errors.array() })
//     }
//     next()
//   }
// ]

// router.post('/', contactLimiter, validateContact, submitContact)
// router.get('/', getContacts) // Add auth middleware in production

// export default router

/**
 * contact.js  ← REPLACE server/routes/contact.js
 *
 * New routes added:
 *   GET    /api/contact/stats        → admin overview stats
 *   PATCH  /api/contact/:id/status   → update pipeline stage
 *   PATCH  /api/contact/:id/read     → toggle read/unread
 *   PATCH  /api/contact/:id/starred  → toggle starred
 *
 * GET /api/contact now protected by adminAuth.
 */

import express from 'express'
import rateLimit from 'express-rate-limit'
import { body, param, validationResult } from 'express-validator'
import {
  submitContact,
  getContacts,
  getStats,
  updateStatus,
  updateRead,
  updateStarred,
} from '../controllers/contactController.js'
import { adminAuth } from '../middleware/adminAuth.js'

const router = express.Router()

// ── Rate limiting for public form ──────────────────────────────────
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { success: false, message: 'Too many submissions. Please wait 15 minutes.' },
  standardHeaders: true,
  legacyHeaders: false,
})

// ── Validation for public form ─────────────────────────────────────
const validateContact = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('projectType').notEmpty().withMessage('Project type is required'),
  body('message')
    .trim()
    .notEmpty()
    .withMessage('Message is required')
    .isLength({ min: 20, max: 2000 })
    .withMessage('Message must be 20–2000 characters'),
  (req, res, next) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() })
    }
    next()
  },
]

// ── Validate MongoDB ObjectId ──────────────────────────────────────
const validateId = [
  param('id').isMongoId().withMessage('Invalid ID format'),
  (req, res, next) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() })
    }
    next()
  },
]

// ── PUBLIC ─────────────────────────────────────────────────────────
// POST /api/contact  — contact form submission (no auth, rate-limited)
router.post('/', contactLimiter, validateContact, submitContact)

// ── ADMIN (all require adminAuth) ──────────────────────────────────
// GET /api/contact/stats  — dashboard overview stats
router.get('/stats', adminAuth, getStats)

// GET /api/contact  — all contacts with filters/search/pagination
router.get('/', adminAuth, getContacts)

// PATCH /api/contact/:id/status  — update pipeline stage
router.patch(
  '/:id/status',
  adminAuth,
  validateId,
  [body('status').notEmpty().withMessage('status is required')],
  updateStatus
)

// PATCH /api/contact/:id/read  — mark read or unread
router.patch(
  '/:id/read',
  adminAuth,
  validateId,
  [body('read').isBoolean().withMessage('read must be a boolean')],
  updateRead
)

// PATCH /api/contact/:id/starred  — star or unstar
router.patch(
  '/:id/starred',
  adminAuth,
  validateId,
  [body('starred').isBoolean().withMessage('starred must be a boolean')],
  updateStarred
)

export default router
