/**
 * ServicePageLayout.jsx
 * ─────────────────────────────────────────────────────────────────
 * Shared wrapper for all three service pages.
 * Drop this into: client/src/components/service-pages/ServicePageLayout.jsx
 * ─────────────────────────────────────────────────────────────────
 */

import { motion } from 'framer-motion'
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react'

// ── Reusable sub-components ───────────────────────────────────────

export const SectionLabel = ({ children }) => (
  <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.3em] uppercase text-accent-cyan mb-6">
    <span className="w-6 h-px bg-accent-cyan" />
    {children}
  </div>
)

export const SectionHeading = ({ children, accent }) => (
  <h2
    className="font-heading font-extrabold leading-tight mb-6"
    style={{ fontSize: 'clamp(2.2rem, 4.5vw, 3.8rem)' }}
  >
    {children}
  </h2>
)

export const GlassCard = ({ children, className = '', accentColor = '#00e5ff' }) => (
  <div
    className={`rounded-sm p-7 transition-all duration-500 ${className}`}
    style={{
      background: 'rgba(19, 19, 31, 0.6)',
      backdropFilter: 'blur(20px)',
      border: '1px solid rgba(30, 30, 50, 0.8)',
    }}
    onMouseEnter={e => {
      e.currentTarget.style.borderColor = `${accentColor}25`
      e.currentTarget.style.background = 'rgba(30, 30, 50, 0.65)'
    }}
    onMouseLeave={e => {
      e.currentTarget.style.borderColor = 'rgba(30, 30, 50, 0.8)'
      e.currentTarget.style.background = 'rgba(19, 19, 31, 0.6)'
    }}
  >
    {children}
  </div>
)

export const DeliverableItem = ({ text, accent = '#00e5ff' }) => (
  <li className="flex items-start gap-3">
    <CheckCircle size={16} className="mt-0.5 flex-shrink-0" style={{ color: accent }} />
    <span className="text-sm text-text-secondary font-light">{text}</span>
  </li>
)

export const ProcessStep = ({ number, title, description, accent = '#00e5ff', isLast = false }) => (
  <div className="flex gap-5">
    <div className="flex flex-col items-center">
      <div
        className="w-10 h-10 rounded-sm flex items-center justify-center flex-shrink-0 font-mono text-sm font-bold"
        style={{ background: `${accent}15`, border: `1px solid ${accent}35`, color: accent }}
      >
        {String(number).padStart(2, '0')}
      </div>
      {!isLast && (
        <div className="w-px flex-1 mt-3" style={{ background: `linear-gradient(180deg, ${accent}40, transparent)`, minHeight: '48px' }} />
      )}
    </div>
    <div className="pb-10">
      <h4 className="font-heading font-bold text-lg text-text-primary mb-2">{title}</h4>
      <p className="text-text-secondary text-sm leading-relaxed font-light">{description}</p>
    </div>
  </div>
)

export const IdealTag = ({ label, accent = '#00e5ff' }) => (
  <span
    className="px-4 py-2 text-sm font-body rounded-sm transition-all duration-300"
    style={{
      background: `${accent}10`,
      border: `1px solid ${accent}25`,
      color: accent,
    }}
  >
    {label}
  </span>
)

// ── Main layout wrapper ────────────────────────────────────────────
export default function ServicePageLayout({ children, accentColor = '#00e5ff', backLabel = 'All Services' }) {
  const handleBack = () => {
    // Navigate back — works with react-router history
    if (window.history.length > 1) window.history.back()
    else window.location.href = '/#services'
  }

  const handleContact = () => {
    window.location.href = '/#contact'
  }

  return (
    <div className="relative min-h-screen bg-obsidian overflow-x-hidden">
      {/* Grid background */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(0,229,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.025) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Back nav */}
      <div className="relative z-10 pt-28 pb-4 container-custom">
        <motion.button
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          onClick={handleBack}
          className="flex items-center gap-2 text-xs font-mono tracking-widest text-text-muted hover:text-accent-cyan transition-colors group"
        >
          <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
          {backLabel}
        </motion.button>
      </div>

      {/* Page content */}
      <div className="relative z-10">{children}</div>

      {/* Floating CTA bar */}
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
        className="fixed bottom-0 left-0 right-0 z-50 py-4 px-6"
        style={{
          background: 'rgba(6, 6, 8, 0.92)',
          backdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(30, 30, 50, 0.7)',
        }}
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <p className="text-sm text-text-secondary hidden sm:block font-light">
            Ready to get started? Let's build something exceptional.
          </p>
          <button
            onClick={handleContact}
            className="flex items-center gap-2 px-6 py-3 text-sm font-heading font-semibold tracking-wider uppercase transition-all duration-300 flex-shrink-0"
            style={{
              background: `linear-gradient(135deg, ${accentColor}20, ${accentColor}10)`,
              border: `1px solid ${accentColor}40`,
              color: accentColor,
            }}
            onMouseEnter={e => {
              e.currentTarget.style.background = `${accentColor}20`
              e.currentTarget.style.borderColor = `${accentColor}70`
            }}
            onMouseLeave={e => {
              e.currentTarget.style.background = `${accentColor}10`
              e.currentTarget.style.borderColor = `${accentColor}40`
            }}
          >
            Start a Project <ArrowRight size={14} />
          </button>
        </div>
      </motion.div>
    </div>
  )
}
