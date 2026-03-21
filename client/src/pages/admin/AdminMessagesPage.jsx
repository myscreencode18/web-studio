

import { useState, useEffect, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Mail, MailOpen, Reply, Star, Search, X, AlertCircle, RefreshCw,
} from 'lucide-react'
import { adminApi, getAvatar } from '@/utils/adminData'
import toast from 'react-hot-toast'

// ── Message detail drawer (unchanged visually, uses _id) ──────────
const MessageDetail = ({ message, onClose, onToggleRead, onToggleStar }) => {
  const { initials } = getAvatar(message.name)
  return (
    <>
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-40" style={{ background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(4px)' }}
        onClick={onClose} />
      <motion.div
        initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        className="fixed right-0 top-0 bottom-0 z-50 w-full max-w-lg overflow-y-auto"
        style={{ background: 'rgba(9,9,15,0.98)', borderLeft: '1px solid rgba(30,30,50,0.9)' }}
      >
        <div className="flex items-center justify-between p-6"
          style={{ borderBottom: '1px solid rgba(30,30,50,0.7)' }}>
          <div className="flex items-center gap-3">
            <button onClick={() => onToggleStar(message._id, !message.starred)}
              className={`p-2 rounded-sm transition-colors ${message.starred ? 'text-yellow-400' : 'text-text-muted hover:text-yellow-400'}`}>
              <Star size={16} fill={message.starred ? 'currentColor' : 'none'} />
            </button>
            <button onClick={() => onToggleRead(message._id, !message.read)}
              className="p-2 rounded-sm text-text-muted hover:text-accent-cyan transition-colors">
              {message.read ? <Mail size={16} /> : <MailOpen size={16} />}
            </button>
          </div>
          <button onClick={onClose} className="p-2 text-text-muted hover:text-text-primary transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* From */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-heading font-bold flex-shrink-0"
              style={{ background: 'rgba(0,229,255,0.12)', color: '#00e5ff', border: '1px solid rgba(0,229,255,0.2)' }}>
              {initials}
            </div>
            <div>
              <p className="font-heading font-bold text-lg text-text-primary">{message.name}</p>
              <p className="text-sm text-text-muted">{message.email}</p>
            </div>
          </div>

          {/* Service tag */}
          <span className="inline-block px-3 py-1 text-xs font-mono rounded-full"
            style={{ background: 'rgba(0,229,255,0.1)', color: '#00e5ff', border: '1px solid rgba(0,229,255,0.2)' }}>
            {message.projectType}
          </span>

          {/* Company */}
          {message.company && (
            <p className="text-sm text-text-muted font-mono">
              {message.company}
            </p>
          )}

          {/* Date */}
          <p className="font-mono text-xs text-text-muted">
            {new Date(message.createdAt).toLocaleDateString('en-IN', {
              weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
              hour: '2-digit', minute: '2-digit',
            })}
          </p>

          {/* Body */}
          <div className="p-5 rounded-sm"
            style={{ background: 'rgba(13,13,20,0.7)', border: '1px solid rgba(30,30,50,0.7)' }}>
            <p className="text-text-secondary leading-relaxed font-light">{message.message}</p>
          </div>

          {/* Reply */}
          <a href={`mailto:${message.email}?subject=Re: Your ${message.projectType} enquiry`}
            className="w-full flex items-center justify-center gap-2 py-3.5 text-sm font-heading font-semibold tracking-wider uppercase"
            style={{ background: 'linear-gradient(135deg, #4f46e5, #00b8d4)', color: '#ffffff', borderRadius: '2px', display: 'flex' }}>
            <Reply size={14} /> Reply via Email
          </a>
        </div>
      </motion.div>
    </>
  )
}

// ── Main page ──────────────────────────────────────────────────────
export default function AdminMessagesPage() {
  const [messages, setMessages] = useState([])
  const [loading,  setLoading]  = useState(true)
  const [error,    setError]    = useState(null)
  const [selected, setSelected] = useState(null)
  const [search,   setSearch]   = useState('')
  const [filter,   setFilter]   = useState('all')

  // Fetch contacts (= messages) from backend
  const fetchMessages = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const params = new URLSearchParams({ sort: '-createdAt', limit: 100 })
      if (filter === 'unread')  params.set('read',    'false')
      if (filter === 'starred') params.set('starred', 'true')
      if (search.trim())        params.set('search',  search.trim())

      const res = await adminApi.get(`/contact?${params}`)
      setMessages(res.data.data)
    } catch (err) {
      setError('Failed to load messages.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [filter, search])

  useEffect(() => {
    const timer = setTimeout(fetchMessages, search ? 400 : 0)
    return () => clearTimeout(timer)
  }, [fetchMessages])

  // Toggle read — update backend then local state
  const handleToggleRead = async (id, readValue) => {
    try {
      const res = await adminApi.patch(`/contact/${id}/read`, { read: readValue })
      const updated = res.data.data
      setMessages(prev => prev.map(m => m._id === id ? updated : m))
      setSelected(prev => prev?._id === id ? updated : prev)
    } catch (err) {
      toast.error('Failed to update.')
      console.error(err)
    }
  }

  // Toggle starred — update backend then local state
  const handleToggleStar = async (id, starredValue) => {
    try {
      const res = await adminApi.patch(`/contact/${id}/starred`, { starred: starredValue })
      const updated = res.data.data
      setMessages(prev => prev.map(m => m._id === id ? updated : m))
      setSelected(prev => prev?._id === id ? updated : prev)
    } catch (err) {
      toast.error('Failed to update.')
      console.error(err)
    }
  }

  // Open message and mark as read
  const handleOpen = async (msg) => {
    setSelected(msg)
    if (!msg.read) await handleToggleRead(msg._id, true)
  }

  const unreadCount  = messages.filter(m => !m.read).length
  const starredCount = messages.filter(m => m.starred).length

  return (
    <div className="max-w-screen-xl">
      {/* Stats row */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        {[
          { label: 'Total',   value: messages.length, color: '#00e5ff' },
          { label: 'Unread',  value: unreadCount,     color: '#f59e0b' },
          { label: 'Starred', value: starredCount,    color: '#7c3aed' },
        ].map(s => (
          <div key={s.label} className="p-4 rounded-sm text-center"
            style={{ background: 'rgba(13,13,20,0.7)', border: `1px solid ${s.color}18` }}>
            <div className="font-heading font-extrabold text-3xl mb-1" style={{ color: s.color }}>
              {loading ? '—' : s.value}
            </div>
            <div className="font-mono text-xs text-text-muted">{s.label}</div>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted" />
          <input type="text" placeholder="Search messages..." value={search}
            onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none"
            style={{ background: 'rgba(13,13,20,0.8)', border: '1px solid rgba(30,30,50,0.8)', borderRadius: '2px' }}
            onFocus={e => e.target.style.borderColor = 'rgba(0,229,255,0.35)'}
            onBlur={e => e.target.style.borderColor = 'rgba(30,30,50,0.8)'} />
        </div>
        <div className="flex gap-2">
          {['all', 'unread', 'starred'].map(f => (
            <button key={f} onClick={() => setFilter(f)}
              className="px-4 py-2.5 text-xs font-mono tracking-wider rounded-sm capitalize transition-all"
              style={{
                background: filter === f ? 'rgba(0,229,255,0.1)' : 'rgba(13,13,20,0.8)',
                border: filter === f ? '1px solid rgba(0,229,255,0.3)' : '1px solid rgba(30,30,50,0.8)',
                color: filter === f ? '#00e5ff' : '#5a5a7a',
              }}>
              {f}
            </button>
          ))}
          <button onClick={fetchMessages}
            className="p-2.5 rounded-sm text-text-muted hover:text-accent-cyan transition-colors"
            style={{ background: 'rgba(13,13,20,0.8)', border: '1px solid rgba(30,30,50,0.8)' }}>
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          </button>
        </div>
      </div>

      {/* Error */}
      {error && (
        <div className="flex items-center gap-3 p-4 mb-4 rounded-sm"
          style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}>
          <AlertCircle size={15} style={{ color: '#ef4444' }} />
          <p className="text-sm font-light" style={{ color: '#ef4444' }}>{error}</p>
        </div>
      )}

      {/* Loading skeletons */}
      {loading && (
        <div className="space-y-2">
          {[...Array(5)].map((_, i) => (
            <div key={i} className="h-16 rounded-sm animate-pulse"
              style={{ background: 'rgba(19,19,31,0.4)' }} />
          ))}
        </div>
      )}

      {/* Message list */}
      {!loading && (
        <div className="space-y-2">
          {messages.map((msg, i) => {
            const { initials } = getAvatar(msg.name)
            return (
              <motion.div key={msg._id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.04 }}
                onClick={() => handleOpen(msg)}
                className="flex items-center gap-4 p-4 rounded-sm cursor-pointer transition-all duration-200"
                style={{
                  background: !msg.read ? 'rgba(19,19,31,0.8)' : 'rgba(13,13,20,0.6)',
                  border: !msg.read ? '1px solid rgba(0,229,255,0.1)' : '1px solid rgba(30,30,50,0.6)',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(30,30,50,0.6)'; e.currentTarget.style.borderColor = 'rgba(0,229,255,0.15)' }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = !msg.read ? 'rgba(19,19,31,0.8)' : 'rgba(13,13,20,0.6)'
                  e.currentTarget.style.borderColor = !msg.read ? 'rgba(0,229,255,0.1)' : 'rgba(30,30,50,0.6)'
                }}
              >
                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: !msg.read ? '#00e5ff' : 'transparent' }} />
                <div className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-heading font-bold flex-shrink-0"
                  style={{ background: 'rgba(0,229,255,0.1)', color: '#00e5ff', border: '1px solid rgba(0,229,255,0.2)' }}>
                  {initials}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className={`text-sm ${!msg.read ? 'font-semibold text-text-primary' : 'font-medium text-text-secondary'}`}>
                      {msg.name}
                    </span>
                    {msg.starred && <Star size={11} className="text-yellow-400 flex-shrink-0" fill="currentColor" />}
                  </div>
                  <p className={`text-xs truncate ${!msg.read ? 'text-text-secondary' : 'text-text-muted'}`}>
                    {msg.message?.substring(0, 80)}{msg.message?.length > 80 ? '...' : ''}
                  </p>
                </div>
                <div className="hidden md:flex flex-col items-end gap-1 flex-shrink-0">
                  <span className="text-xs font-mono px-2 py-0.5 rounded-full"
                    style={{ background: 'rgba(0,229,255,0.08)', color: '#00e5ff', border: '1px solid rgba(0,229,255,0.15)' }}>
                    {msg.projectType}
                  </span>
                  <span className="font-mono text-xs text-text-muted">
                    {new Date(msg.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                  </span>
                </div>
              </motion.div>
            )
          })}

          {messages.length === 0 && !error && (
            <div className="text-center py-16">
              <p className="font-mono text-sm text-text-muted tracking-wider">No messages found.</p>
            </div>
          )}
        </div>
      )}

      {/* Detail drawer */}
      <AnimatePresence>
        {selected && (
          <MessageDetail
            message={selected}
            onClose={() => setSelected(null)}
            onToggleRead={handleToggleRead}
            onToggleStar={handleToggleStar}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
