/**
 * NotFoundPage.jsx
 * Drop into: client/src/pages/NotFoundPage.jsx
 *
 * Add to App.jsx routes:
 *   import NotFoundPage from '@/pages/NotFoundPage'
 *   <Route path="*" element={<NotFoundPage />} />
 */

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Home, ArrowLeft, Search, Zap } from 'lucide-react'

// ── Animated grid nodes ────────────────────────────────────────────
const nodes = [
  { x: 12, y: 18, d: 0 },   { x: 88, y: 12, d: 1.2 },
  { x: 75, y: 78, d: 2.1 }, { x: 22, y: 82, d: 0.6 },
  { x: 50, y: 8,  d: 1.7 }, { x: 92, y: 50, d: 2.8 },
  { x: 8,  y: 52, d: 0.3 }, { x: 60, y: 92, d: 1.5 },
  { x: 38, y: 35, d: 3.1 }, { x: 70, y: 40, d: 0.9 },
]

// ── Glitch text effect ─────────────────────────────────────────────
const GlitchText = ({ text }) => {
  const [glitching, setGlitching] = useState(false)

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitching(true)
      setTimeout(() => setGlitching(false), 200)
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="relative inline-block select-none">
      {/* Main text */}
      <span
        className="font-display block leading-none"
        style={{
          fontSize: 'clamp(8rem, 22vw, 18rem)',
          background: 'linear-gradient(135deg, rgba(0,229,255,0.12), rgba(79,70,229,0.08))',
          WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent',
          backgroundClip: 'text',
          filter: glitching
            ? 'drop-shadow(3px 0 0 rgba(0,229,255,0.6)) drop-shadow(-3px 0 0 rgba(124,58,237,0.6))'
            : 'drop-shadow(0 0 60px rgba(0,229,255,0.08))',
          transition: 'filter 0.05s',
          letterSpacing: '-0.04em',
        }}
      >
        {text}
      </span>

      {/* Glitch overlay 1 */}
      {glitching && (
        <span
          className="font-display block leading-none absolute inset-0 pointer-events-none"
          style={{
            fontSize: 'clamp(8rem, 22vw, 18rem)',
            background: 'linear-gradient(135deg, rgba(0,229,255,0.3), transparent)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            transform: 'translate(-4px, 2px)',
            opacity: 0.7,
            letterSpacing: '-0.04em',
          }}
        >
          {text}
        </span>
      )}
    </div>
  )
}

// ── Terminal line component ────────────────────────────────────────
const TerminalLine = ({ text, delay, color = '#5a5a7a' }) => (
  <motion.div
    initial={{ opacity: 0, x: -10 }}
    animate={{ opacity: 1, x: 0 }}
    transition={{ delay, duration: 0.4 }}
    className="flex items-center gap-2 font-mono text-xs"
  >
    <span style={{ color: '#00e5ff' }}>{'>'}</span>
    <span style={{ color }}>{text}</span>
  </motion.div>
)

// ── Main page ──────────────────────────────────────────────────────
export default function NotFoundPage() {
  const navigate = useNavigate()
  const [typed, setTyped] = useState('')
  const inputRef = useRef(null)

  // Focus input on mount
  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  // Handle terminal input
  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      const cmd = typed.trim().toLowerCase()
      if (cmd === 'home' || cmd === 'cd /' || cmd === 'cd home') {
        navigate('/')
      } else if (cmd === 'back' || cmd === 'cd ..') {
        navigate(-1)
      } else if (cmd === 'clear') {
        setTyped('')
      }
    }
  }

  const quickLinks = [
    { label: 'Home',             path: '/' },
    { label: 'Services',         path: '/#services' },
    { label: 'Web Development',  path: '/services/web-development' },
    { label: 'AI Automation',    path: '/services/ai-automation' },
    { label: 'Growth System',    path: '/services/growth-system' },
    { label: 'Contact',          path: '/#contact' },
  ]

  return (
    <div
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden"
      style={{ background: '#060608' }}
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: `linear-gradient(rgba(0,229,255,0.025) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(0,229,255,0.025) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      {/* Ambient orbs */}
      <motion.div
        className="absolute pointer-events-none rounded-full blur-[160px]"
        style={{ width: 600, height: 600, top: '-200px', left: '-150px', background: 'rgba(79,70,229,0.07)' }}
        animate={{ scale: [1, 1.1, 1] }}
        transition={{ duration: 10, repeat: Infinity }}
      />
      <motion.div
        className="absolute pointer-events-none rounded-full blur-[140px]"
        style={{ width: 500, height: 500, bottom: '-150px', right: '-100px', background: 'rgba(0,229,255,0.05)' }}
        animate={{ scale: [1.1, 1, 1.1] }}
        transition={{ duration: 12, repeat: Infinity }}
      />

      {/* Animated grid nodes */}
      {nodes.map((n, i) => (
        <motion.div
          key={i}
          className="absolute w-1 h-1 rounded-full pointer-events-none"
          style={{ left: `${n.x}%`, top: `${n.y}%`, background: '#00e5ff' }}
          animate={{ opacity: [0, 0.7, 0], scale: [0, 1.5, 0] }}
          transition={{ duration: 3.5, delay: n.d, repeat: Infinity }}
        />
      ))}

      {/* Scan line */}
      <motion.div
        className="absolute left-0 right-0 h-px pointer-events-none"
        style={{ background: 'linear-gradient(90deg, transparent, rgba(0,229,255,0.08), transparent)' }}
        animate={{ top: ['-2px', '100vh'] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
      />

      {/* Content */}
      <div className="relative z-10 w-full max-w-4xl mx-auto px-6 text-center">

        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-12"
        >
          <div className="relative w-8 h-8 flex items-center justify-center">
            <div className="absolute inset-0 bg-gradient-to-br from-accent-indigo to-accent-violet rounded-sm opacity-80" />
            <Zap className="relative z-10 w-4 h-4 text-white" strokeWidth={2.5} />
          </div>
          <span className="font-heading font-bold text-base text-text-primary tracking-tight">
            NEXUS <span className="text-accent-cyan">STUDIO</span>
          </span>
        </motion.div>

        {/* Giant 404 */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="relative mb-0"
        >
          <GlitchText text="404" />
        </motion.div>

        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-6"
          style={{ borderColor: 'rgba(239,68,68,0.3)', background: 'rgba(239,68,68,0.07)' }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
          <span className="font-mono text-xs tracking-widest" style={{ color: '#ef4444' }}>
            ROUTE NOT FOUND
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="font-heading font-extrabold leading-tight mb-4"
          style={{ fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}
        >
          <span className="text-text-primary">This page doesn't</span>{' '}
          <span
            style={{
              background: 'linear-gradient(135deg, #00e5ff, #7c3aed)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            exist.
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="text-text-muted font-light text-base max-w-md mx-auto mb-10"
        >
          The URL you requested could not be found on this server.
          It may have been moved, deleted, or never existed.
        </motion.p>

        {/* Terminal block */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="max-w-md mx-auto mb-10 text-left rounded-sm overflow-hidden"
          style={{ background: 'rgba(9,9,15,0.9)', border: '1px solid rgba(30,30,50,0.9)' }}
        >
          {/* Terminal titlebar */}
          <div
            className="flex items-center gap-2 px-4 py-3"
            style={{ borderBottom: '1px solid rgba(30,30,50,0.8)', background: 'rgba(13,13,20,0.8)' }}
          >
            <div className="w-3 h-3 rounded-full bg-red-500/60" />
            <div className="w-3 h-3 rounded-full bg-yellow-500/60" />
            <div className="w-3 h-3 rounded-full bg-green-500/60" />
            <span className="font-mono text-xs text-text-muted ml-2 tracking-wider">terminal</span>
          </div>

          {/* Terminal body */}
          <div className="p-5 space-y-2">
            <TerminalLine text="nexus-studio ~ $ navigate to page" delay={0.7} />
            <TerminalLine text={`Error 404: '${window.location.pathname}' not found`} delay={0.9} color="#ef4444" />
            <TerminalLine text="Suggested commands: home | back | clear" delay={1.1} color="#f59e0b" />

            {/* Live input line */}
            <div className="flex items-center gap-2 font-mono text-xs mt-3">
              <span style={{ color: '#00e5ff' }}>{'>'}</span>
              <input
                ref={inputRef}
                type="text"
                value={typed}
                onChange={e => setTyped(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="type 'home' and press Enter..."
                className="flex-1 bg-transparent focus:outline-none placeholder:text-text-muted"
                style={{ color: '#f0f0ff', caretColor: '#00e5ff' }}
                spellCheck={false}
                autoComplete="off"
              />
              <motion.span
                animate={{ opacity: [1, 0, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="w-2 h-4 inline-block flex-shrink-0"
                style={{ background: '#00e5ff' }}
              />
            </div>
          </div>
        </motion.div>

        {/* Action buttons */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-14"
        >
          <button
            onClick={() => navigate('/')}
            className="flex items-center gap-2 px-8 py-4 text-sm font-heading font-semibold tracking-wider uppercase transition-all duration-300 w-full sm:w-auto justify-center"
            style={{
              background: 'linear-gradient(135deg, #4f46e5, #00b8d4)',
              color: '#ffffff',
              border: '1px solid rgba(0,229,255,0.2)',
              borderRadius: '2px',
            }}
          >
            <Home size={15} /> Go Home
          </button>

          <button
            onClick={() => navigate(-1)}
            className="flex items-center gap-2 px-8 py-4 text-sm font-heading font-semibold tracking-wider uppercase transition-all duration-300 w-full sm:w-auto justify-center"
            style={{
              color: '#00e5ff',
              border: '1px solid rgba(0,229,255,0.3)',
              background: 'transparent',
              borderRadius: '2px',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(0,229,255,0.05)'}
            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
          >
            <ArrowLeft size={15} /> Go Back
          </button>
        </motion.div>

        {/* Quick links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
        >
          <p className="font-mono text-xs tracking-[0.25em] text-text-muted uppercase mb-5">
            Or go to
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {quickLinks.map((link, i) => (
              <motion.button
                key={link.path}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.05 + i * 0.06 }}
                onClick={() => {
                  if (link.path.includes('#')) {
                    navigate('/')
                    setTimeout(() => {
                      document.querySelector(link.path.split('#')[1] ? `#${link.path.split('#')[1]}` : '/')
                        ?.scrollIntoView({ behavior: 'smooth' })
                    }, 300)
                  } else {
                    navigate(link.path)
                  }
                }}
                className="px-4 py-2 text-xs font-mono tracking-wider rounded-sm transition-all duration-200"
                style={{
                  background: 'rgba(13,13,20,0.7)',
                  border: '1px solid rgba(30,30,50,0.8)',
                  color: '#5a5a7a',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = 'rgba(0,229,255,0.07)'
                  e.currentTarget.style.borderColor = 'rgba(0,229,255,0.25)'
                  e.currentTarget.style.color = '#00e5ff'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = 'rgba(13,13,20,0.7)'
                  e.currentTarget.style.borderColor = 'rgba(30,30,50,0.8)'
                  e.currentTarget.style.color = '#5a5a7a'
                }}
              >
                {link.label}
              </motion.button>
            ))}
          </div>
        </motion.div>

      </div>
    </div>
  )
}
