/**
 * AdminLoginPage.jsx
 * Drop into: client/src/pages/admin/AdminLoginPage.jsx
 */

import { useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Zap, Eye, EyeOff, AlertCircle, Lock, User } from 'lucide-react'
import { useAdminAuth } from '@/context/AdminAuthContext'

export default function AdminLoginPage() {
  const [form, setForm] = useState({ username: '', password: '' })
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [shake, setShake] = useState(false)
  const { login } = useAdminAuth()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    const ok = await login(form.username, form.password)
    setLoading(false)
    if (ok) {
      navigate('/admin/dashboard')
    } else {
      setError('Invalid credentials. Try admin / nexus@2025')
      setShake(true)
      setTimeout(() => setShake(false), 500)
    }
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{ background: '#060608' }}
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(0,229,255,0.025) 1px, transparent 1px), linear-gradient(90deg, rgba(0,229,255,0.025) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />
      {/* Orbs */}
      <motion.div className="absolute top-[-200px] left-[-200px] w-[600px] h-[600px] rounded-full blur-[140px] pointer-events-none"
        style={{ background: 'rgba(79,70,229,0.08)' }}
        animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 8, repeat: Infinity }} />
      <motion.div className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] rounded-full blur-[130px] pointer-events-none"
        style={{ background: 'rgba(0,229,255,0.06)' }}
        animate={{ scale: [1.1, 1, 1.1] }} transition={{ duration: 10, repeat: Infinity }} />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-md mx-6"
      >
        {/* Card */}
        <motion.div
          animate={shake ? { x: [-10, 10, -8, 8, -4, 4, 0] } : {}}
          transition={{ duration: 0.4 }}
          style={{
            background: 'rgba(13,13,20,0.9)',
            backdropFilter: 'blur(30px)',
            border: '1px solid rgba(30,30,50,0.9)',
          }}
          className="rounded-sm overflow-hidden"
        >
          {/* Top accent line */}
          <div style={{ height: '2px', background: 'linear-gradient(90deg, #4f46e5, #00e5ff, #7c3aed)' }} />

          <div className="p-10">
            {/* Logo */}
            <div className="flex items-center gap-3 mb-10">
              <div className="relative w-10 h-10 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-accent-indigo to-accent-violet rounded-sm opacity-90" />
                <Zap className="relative z-10 w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <span className="font-heading font-bold text-lg text-text-primary tracking-tight">CHITRAPULSE</span>
                <span className="font-heading font-light text-lg text-accent-cyan ml-1">STUDIO</span>
                <span className="block font-mono text-xs text-text-muted tracking-[0.2em]">ADMIN CONSOLE</span>
              </div>
            </div>

            <h1 className="font-heading font-extrabold text-3xl text-text-primary mb-2">
              Welcome back.
            </h1>
            <p className="text-text-muted text-sm font-light mb-10">
              Sign in to access your agency command centre.
            </p>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Username */}
              <div>
                <label className="block font-mono text-xs tracking-[0.2em] text-text-muted uppercase mb-2">
                  Username
                </label>
                <div className="relative">
                  <User size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
                  <input
                    type="text"
                    value={form.username}
                    onChange={e => setForm(p => ({ ...p, username: e.target.value }))}
                    placeholder="admin"
                    required
                    className="w-full pl-11 pr-4 py-3.5 text-sm text-text-primary placeholder:text-text-muted font-body focus:outline-none transition-all duration-200"
                    style={{
                      background: 'rgba(9,9,15,0.8)',
                      border: '1px solid rgba(30,30,50,0.9)',
                      borderRadius: '2px',
                    }}
                    onFocus={e => e.target.style.borderColor = 'rgba(0,229,255,0.4)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(30,30,50,0.9)'}
                  />
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block font-mono text-xs tracking-[0.2em] text-text-muted uppercase mb-2">
                  Password
                </label>
                <div className="relative">
                  <Lock size={15} className="absolute left-4 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
                  <input
                    type={showPass ? 'text' : 'password'}
                    value={form.password}
                    onChange={e => setForm(p => ({ ...p, password: e.target.value }))}
                    placeholder="••••••••••"
                    required
                    className="w-full pl-11 pr-12 py-3.5 text-sm text-text-primary placeholder:text-text-muted font-body focus:outline-none transition-all duration-200"
                    style={{
                      background: 'rgba(9,9,15,0.8)',
                      border: '1px solid rgba(30,30,50,0.9)',
                      borderRadius: '2px',
                    }}
                    onFocus={e => e.target.style.borderColor = 'rgba(0,229,255,0.4)'}
                    onBlur={e => e.target.style.borderColor = 'rgba(30,30,50,0.9)'}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass(!showPass)}
                    className="absolute right-4 top-1/2 -translate-y-1/2 text-text-muted hover:text-text-secondary transition-colors"
                  >
                    {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                  </button>
                </div>
              </div>

              {/* Error */}
              {error && (
                <motion.div
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex items-center gap-2.5 p-3 rounded-sm"
                  style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}
                >
                  <AlertCircle size={14} style={{ color: '#ef4444', flexShrink: 0 }} />
                  <p className="text-xs font-mono" style={{ color: '#ef4444' }}>{error}</p>
                </motion.div>
              )}

              {/* Submit */}
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 text-sm font-heading font-semibold tracking-wider uppercase transition-all duration-300 relative overflow-hidden"
                style={{
                  background: loading ? 'rgba(79,70,229,0.5)' : 'linear-gradient(135deg, #4f46e5, #00b8d4)',
                  color: '#ffffff',
                  border: '1px solid rgba(0,229,255,0.2)',
                  borderRadius: '2px',
                }}
              >
                {loading ? (
                  <span className="flex items-center justify-center gap-2">
                    <motion.div
                      className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full"
                      animate={{ rotate: 360 }}
                      transition={{ duration: 0.8, repeat: Infinity, ease: 'linear' }}
                    />
                    Authenticating...
                  </span>
                ) : (
                  'Access Dashboard'
                )}
              </button>
            </form>

            {/* Hint */}
            {/* <p className="text-center text-xs font-mono text-text-muted mt-6 tracking-wider">
              Demo: admin / nexus@2025
            </p> */}
          </div>
        </motion.div>

        {/* Back link */}
        <div className="text-center mt-6">
          <a href="/" className="text-xs font-mono text-text-muted hover:text-accent-cyan transition-colors tracking-wider">
            ← Back to site
          </a>
        </div>
      </motion.div>
    </div>
  )
}
