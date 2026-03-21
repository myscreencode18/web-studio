/**
 * AdminSidebar.jsx
 * Drop into: client/src/components/admin/layout/AdminSidebar.jsx
 */

import { NavLink, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard, Users, MessageSquare, BarChart3,
  Settings, LogOut, Zap, X, Bell, ChevronRight,
} from 'lucide-react'
import { useAdminAuth } from '@/context/AdminAuthContext'

const navItems = [
  { icon: LayoutDashboard, label: 'Overview',    path: '/admin/dashboard' },
  { icon: Users,           label: 'Leads',       path: '/admin/leads',    badge: 8 },
  { icon: MessageSquare,   label: 'Messages',    path: '/admin/messages', badge: 3 },
  { icon: BarChart3,       label: 'Analytics',   path: '/admin/analytics' },
  { icon: Settings,        label: 'Settings',    path: '/admin/settings' },
]

export default function AdminSidebar({ mobileOpen, onClose }) {
  const { logout } = useAdminAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/admin')
  }

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <div className="flex items-center justify-between px-6 py-6 flex-shrink-0"
        style={{ borderBottom: '1px solid rgba(30,30,50,0.7)' }}>
        <div className="flex items-center gap-3">
          <div className="relative w-8 h-8 flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-indigo to-accent-violet rounded-sm opacity-90" />
            <Zap className="relative z-10 w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <div>
            <p className="font-heading font-bold text-sm text-text-primary tracking-tight leading-none">
              NEXUS <span className="text-accent-cyan">STUDIO</span>
            </p>
            <p className="font-mono text-xs text-text-muted tracking-widest leading-none mt-0.5">
              ADMIN
            </p>
          </div>
        </div>
        {/* Mobile close */}
        <button onClick={onClose} className="lg:hidden text-text-muted hover:text-text-primary transition-colors p-1">
          <X size={18} />
        </button>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-3 py-6 space-y-1 overflow-y-auto">
        <p className="font-mono text-xs tracking-[0.25em] text-text-muted uppercase px-3 mb-4">
          Navigation
        </p>
        {navItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center justify-between px-3 py-2.5 rounded-sm text-sm transition-all duration-200 group ${
                  isActive
                    ? 'text-text-primary'
                    : 'text-text-secondary hover:text-text-primary'
                }`
              }
              style={({ isActive }) => ({
                background: isActive ? 'rgba(0,229,255,0.07)' : 'transparent',
                border: isActive ? '1px solid rgba(0,229,255,0.15)' : '1px solid transparent',
              })}
            >
              {({ isActive }) => (
                <>
                  <div className="flex items-center gap-3">
                    <Icon
                      size={16}
                      style={{ color: isActive ? '#00e5ff' : 'inherit', flexShrink: 0 }}
                    />
                    <span className="font-body text-sm">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    {item.badge && (
                      <span
                        className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-mono font-bold"
                        style={{ background: 'rgba(0,229,255,0.15)', color: '#00e5ff', fontSize: '10px' }}
                      >
                        {item.badge}
                      </span>
                    )}
                    {isActive && <ChevronRight size={12} style={{ color: '#00e5ff' }} />}
                  </div>
                </>
              )}
            </NavLink>
          )
        })}
      </nav>

      {/* Status + Logout */}
      <div className="px-3 pb-6 flex-shrink-0" style={{ borderTop: '1px solid rgba(30,30,50,0.7)', paddingTop: '16px' }}>
        {/* Status bar */}
        <div
          className="flex items-center gap-2 px-3 py-2.5 mb-3 rounded-sm"
          style={{ background: 'rgba(16,185,129,0.07)', border: '1px solid rgba(16,185,129,0.15)' }}
        >
          <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse flex-shrink-0" />
          <p className="font-mono text-xs text-green-400 tracking-wider">Systems Operational</p>
        </div>
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-sm text-sm text-text-secondary hover:text-text-primary transition-all duration-200 group"
          style={{ border: '1px solid transparent' }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(239,68,68,0.07)'; e.currentTarget.style.borderColor = 'rgba(239,68,68,0.15)'; e.currentTarget.style.color = '#ef4444' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.color = '' }}
        >
          <LogOut size={16} className="flex-shrink-0" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  )

  return (
    <>
      {/* Desktop sidebar */}
      <aside
        className="hidden lg:flex flex-col w-64 flex-shrink-0 h-screen sticky top-0"
        style={{ background: 'rgba(9,9,15,0.95)', borderRight: '1px solid rgba(30,30,50,0.7)' }}
      >
        <SidebarContent />
      </aside>

      {/* Mobile overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-40 lg:hidden"
              style={{ background: 'rgba(0,0,0,0.7)', backdropFilter: 'blur(4px)' }}
              onClick={onClose}
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed left-0 top-0 bottom-0 z-50 w-64 flex flex-col lg:hidden"
              style={{ background: 'rgba(9,9,15,0.98)', borderRight: '1px solid rgba(30,30,50,0.7)' }}
            >
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
