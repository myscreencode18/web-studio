import express from 'express'
import rateLimit from 'express-rate-limit'
import { body, validationResult } from 'express-validator'
import { submitContact, getContacts } from '../controllers/contactController.js'

const router = express.Router()

// Rate limiting: 5 submissions per 15 minutes per IP
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: { success: false, message: 'Too many submissions. Please wait 15 minutes.' },
  standardHeaders: true,
  legacyHeaders: false,
})

// Validation middleware
const validateContact = [
  body('name').trim().notEmpty().withMessage('Name is required').isLength({ max: 100 }),
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('projectType').notEmpty().withMessage('Project type is required'),
  body('message').trim().notEmpty().withMessage('Message is required').isLength({ min: 20, max: 2000 }).withMessage('Message must be 20-2000 characters'),
  (req, res, next) => {
    const errors = validationResult(req)
    if (!errors.isEmpty()) {
      return res.status(400).json({ success: false, errors: errors.array() })
    }
    next()
  }
]

router.post('/', contactLimiter, validateContact, submitContact)
router.get('/', getContacts) // Add auth middleware in production

export default router
