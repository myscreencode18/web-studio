
import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Calendar, Mail, Send, CheckCircle, AlertCircle } from 'lucide-react'
import axios from 'axios'
import toast from 'react-hot-toast'

// ── Must match server/models/Contact.js projectType enum exactly ──
const projectTypes = [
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
]

export default function ContactSection() {
  const [form, setForm] = useState({
    name: '', email: '', company: '', projectType: '', message: ''
  })
  const [loading,   setLoading]   = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [error,     setError]     = useState('')

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
    if (error) setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      await axios.post(`${import.meta.env.VITE_API_URL}/api/contact`, form)
      setSubmitted(true)
      toast.success('Message received. We will be in touch shortly.')
    } catch (err) {
      // Show the actual server error message if available
      const message =
        err?.response?.data?.errors?.[0]?.msg ||   // express-validator error
        err?.response?.data?.message ||             // general server error
        'Something went wrong. Please try again or email us directly.'

      setError(message)
      toast.error('Submission failed.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Top divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-border to-transparent" />

      {/* Background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-accent-violet/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-20">

          {/* Left: CTA copy */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="section-label mb-6">Start a Project</div>
            <h2
              className="font-heading font-extrabold leading-tight mb-8"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
            >
              Build Your Next<br />
              <span className="gradient-text">Digital System.</span>
            </h2>
            <p className="text-text-secondary text-lg font-light leading-relaxed mb-12">
              Whether you're looking to establish a strong digital presence, refine your career
              positioning, or integrate AI into your workflow — let's explore how technology can
              support your goals.
            </p>

            <div className="space-y-4">
              <a
                href="mailto:hello@chitrapulse.com"
                className="flex items-center gap-4 p-5 glass-card-hover rounded-sm group"
              >
                <div className="w-10 h-10 rounded-sm bg-accent-cyan/10 border border-accent-cyan/20 flex items-center justify-center flex-shrink-0">
                  <Mail size={18} className="text-accent-cyan" />
                </div>
                <div>
                  <p className="text-xs font-mono text-text-muted tracking-wider mb-1">EMAIL</p>
                  <p className="text-text-primary font-medium">hello@chitrapulse.com</p>
                </div>
                <ArrowRight size={16} className="text-text-muted ml-auto group-hover:text-accent-cyan group-hover:translate-x-1 transition-all" />
              </a>

              <a
                href="#"
                className="flex items-center gap-4 p-5 glass-card-hover rounded-sm group"
              >
                <div className="w-10 h-10 rounded-sm bg-accent-violet/10 border border-accent-violet/20 flex items-center justify-center flex-shrink-0">
                  <Calendar size={18} className="text-accent-violet" />
                </div>
                <div>
                  <p className="text-xs font-mono text-text-muted tracking-wider mb-1">CONSULTATION</p>
                  <p className="text-text-primary font-medium">Schedule a 30-min discovery call</p>
                </div>
                <ArrowRight size={16} className="text-text-muted ml-auto group-hover:text-accent-violet group-hover:translate-x-1 transition-all" />
              </a>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center p-12 glass-card rounded-sm"
              >
                <div className="w-16 h-16 rounded-full bg-accent-cyan/10 border border-accent-cyan/30 flex items-center justify-center mb-6">
                  <CheckCircle size={32} className="text-accent-cyan" />
                </div>
                <h3 className="font-heading font-bold text-2xl text-text-primary mb-4">
                  Message Received
                </h3>
                <p className="text-text-secondary font-light leading-relaxed">
                  Thank you for reaching out. Our team will review your project brief and respond
                  within 24 hours with next steps.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-mono text-text-muted tracking-wider mb-2">NAME *</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      required
                      placeholder="Your name"
                      className="w-full px-4 py-3 bg-surface border border-border rounded-sm text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-accent-cyan/50 transition-colors font-body"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-text-muted tracking-wider mb-2">EMAIL *</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      required
                      placeholder="your@email.com"
                      className="w-full px-4 py-3 bg-surface border border-border rounded-sm text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-accent-cyan/50 transition-colors font-body"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono text-text-muted tracking-wider mb-2">COMPANY / ORGANIZATION</label>
                  <input
                    type="text"
                    name="company"
                    value={form.company}
                    onChange={handleChange}
                    placeholder="Optional"
                    className="w-full px-4 py-3 bg-surface border border-border rounded-sm text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-accent-cyan/50 transition-colors font-body"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono text-text-muted tracking-wider mb-2">PROJECT TYPE *</label>
                  <select
                    name="projectType"
                    value={form.projectType}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-surface border border-border rounded-sm text-text-primary text-sm focus:outline-none focus:border-accent-cyan/50 transition-colors font-body appearance-none"
                  >
                    <option value="">Select a service area</option>
                    {projectTypes.map(pt => (
                      <option key={pt} value={pt}>{pt}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-mono text-text-muted tracking-wider mb-2">PROJECT BRIEF *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Describe your goals, current challenges, and what success looks like..."
                    className="w-full px-4 py-3 bg-surface border border-border rounded-sm text-text-primary text-sm placeholder:text-text-muted focus:outline-none focus:border-accent-cyan/50 transition-colors font-body resize-none"
                  />
                </div>

                {/* Error banner */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start gap-3 p-4 rounded-sm"
                    style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}
                  >
                    <AlertCircle size={15} className="flex-shrink-0 mt-0.5" style={{ color: '#ef4444' }} />
                    <p className="text-xs font-mono leading-relaxed" style={{ color: '#ef4444' }}>
                      {error}
                    </p>
                  </motion.div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="btn-primary w-full justify-center"
                >
                  <span className="flex items-center gap-2">
                    {loading ? 'Sending...' : 'Send Project Brief'}
                    <Send size={15} />
                  </span>
                </button>

                <p className="text-xs text-text-muted text-center font-mono">
                  We respond within 24 hours. No spam, ever.
                </p>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
