/**
 * AdminTopbar.jsx
 * Drop into: client/src/components/admin/layout/AdminTopbar.jsx
 */

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, Search, Bell, ExternalLink, Clock } from 'lucide-react'
// import { activities } from '@/utils/adminData'

export default function AdminTopbar({ title, subtitle, onMenuOpen }) {
  const [notifOpen, setNotifOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  const now = new Date()
  const dateStr = now.toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

  return (
    <header
      className="flex items-center justify-between px-6 py-4 flex-shrink-0 sticky top-0 z-30"
      style={{ background: 'rgba(9,9,15,0.92)', backdropFilter: 'blur(20px)', borderBottom: '1px solid rgba(30,30,50,0.7)' }}
    >
      {/* Left */}
      <div className="flex items-center gap-4">
        {/* Mobile menu */}
        <button
          onClick={onMenuOpen}
          className="lg:hidden p-2 text-text-muted hover:text-text-primary transition-colors"
        >
          <Menu size={20} />
        </button>

        <div>
          <h1 className="font-heading font-bold text-xl text-text-primary leading-tight">{title}</h1>
          {subtitle && <p className="font-mono text-xs text-text-muted tracking-wider">{subtitle}</p>}
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-3">
        {/* Date - desktop only */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-sm"
          style={{ background: 'rgba(19,19,31,0.6)', border: '1px solid rgba(30,30,50,0.7)' }}>
          <Clock size={12} className="text-text-muted" />
          <span className="font-mono text-xs text-text-muted">{dateStr}</span>
        </div>

        {/* Search */}
        <button
          onClick={() => setSearchOpen(!searchOpen)}
          className="p-2.5 rounded-sm text-text-muted hover:text-accent-cyan transition-all duration-200"
          style={{ background: 'rgba(19,19,31,0.6)', border: '1px solid rgba(30,30,50,0.7)' }}
        >
          <Search size={16} />
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative p-2.5 rounded-sm text-text-muted hover:text-accent-cyan transition-all duration-200"
            style={{ background: 'rgba(19,19,31,0.6)', border: '1px solid rgba(30,30,50,0.7)' }}
          >
            <Bell size={16} />
            <span
              className="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center justify-center text-xs font-mono font-bold"
              style={{ background: '#00e5ff', color: '#060608', fontSize: '9px' }}
            >
              3
            </span>
          </button>

          <AnimatePresence>
            {notifOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setNotifOpen(false)} />
                <motion.div
                  initial={{ opacity: 0, y: 8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 8, scale: 0.97 }}
                  transition={{ duration: 0.2 }}
                  className="absolute right-0 top-12 w-80 rounded-sm z-20 overflow-hidden"
                  style={{ background: 'rgba(13,13,20,0.98)', border: '1px solid rgba(30,30,50,0.9)', backdropFilter: 'blur(20px)' }}
                >
                  <div className="flex items-center justify-between px-4 py-3"
                    style={{ borderBottom: '1px solid rgba(30,30,50,0.7)' }}>
                    <span className="font-mono text-xs tracking-widest text-text-muted uppercase">Activity</span>
                    <span className="font-mono text-xs text-accent-cyan">3 new</span>
                  </div>
                  <div className="max-h-80 overflow-y-auto">
                    {activities.slice(0, 5).map((a, i) => (
                      <div
                        key={a.id}
                        className="flex items-start gap-3 px-4 py-3 transition-colors"
                        style={{ borderBottom: '1px solid rgba(30,30,50,0.4)' }}
                        onMouseEnter={e => e.currentTarget.style.background = 'rgba(30,30,50,0.4)'}
                        onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                      >
                        <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: a.color }} />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-text-secondary font-light leading-snug">{a.text}</p>
                          <p className="font-mono text-xs text-text-muted mt-0.5">{a.time}</p>
                        </div>
                        {i < 3 && (
                          <div className="w-1.5 h-1.5 rounded-full flex-shrink-0 mt-2" style={{ background: '#00e5ff' }} />
                        )}
                      </div>
                    ))}
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>
        </div>

        {/* View site */}
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-sm text-xs font-mono tracking-wider text-text-muted hover:text-accent-cyan transition-all duration-200"
          style={{ background: 'rgba(19,19,31,0.6)', border: '1px solid rgba(30,30,50,0.7)' }}
        >
          View Site <ExternalLink size={11} />
        </a>
      </div>
    </header>
  )
}
