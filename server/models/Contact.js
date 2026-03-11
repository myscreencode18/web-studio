import mongoose from 'mongoose'

const contactSchema = new mongoose.Schema(
  {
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
    projectType: {
      type: String,
      required: [true, 'Project type is required'],
      enum: [
        'Web Development',
        'Career Consulting',
        'AI Automation',
        'Full Studio Engagement',
        'Strategy Session',
      ],
    },
    message: {
      type: String,
      required: [true, 'Message is required'],
      maxlength: [2000, 'Message cannot exceed 2000 characters'],
    },
    status: {
      type: String,
      enum: ['new', 'reviewed', 'in-progress', 'closed'],
      default: 'new',
    },
    ipAddress: String,
  },
  { timestamps: true }
)

export default mongoose.model('Contact', contactSchema)
