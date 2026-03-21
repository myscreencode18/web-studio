

import { useState, useEffect, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Search, X, ArrowUpRight, Mail,
  Building2, Calendar, AlertCircle, RefreshCw,
} from 'lucide-react'
import { adminApi, statusConfig, priorityConfig, getAvatar } from '@/utils/adminData'
import toast from 'react-hot-toast'

// ── Lead drawer (visually unchanged, _id used instead of id) ──────
const LeadDrawer = ({ lead, onClose, onStatusChange, updating }) => {
  if (!lead) return null
  const st = statusConfig[lead.status] || statusConfig.new
  const pr = priorityConfig[lead.priority] || priorityConfig.medium
  const { initials, color } = getAvatar(lead.name)
  const statuses = Object.keys(statusConfig)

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
        {/* Header */}
        <div className="flex items-start justify-between p-6" style={{ borderBottom: '1px solid rgba(30,30,50,0.7)' }}>
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-sm font-heading font-bold flex-shrink-0"
              style={{ background: `${color}20`, color, border: `1px solid ${color}30` }}>
              {initials}
            </div>
            <div>
              <h3 className="font-heading font-bold text-xl text-text-primary">{lead.name}</h3>
              <p className="text-sm text-text-muted">{lead.company || 'No company'}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 text-text-muted hover:text-text-primary transition-colors">
            <X size={18} />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Status + priority + source row */}
          <div className="flex items-center flex-wrap gap-3">
            <span className="px-3 py-1.5 text-xs font-mono rounded-full"
              style={{ background: st.bg, color: st.color, border: `1px solid ${st.border}` }}>
              {st.label}
            </span>
            <span className="flex items-center gap-1.5 text-xs font-mono">
              <div className="w-2 h-2 rounded-full" style={{ background: pr.color }} />
              <span style={{ color: pr.color }}>{pr.label} Priority</span>
            </span>
            {lead.source && (
              <span className="ml-auto px-2.5 py-1 text-xs font-mono rounded-sm"
                style={{ background: 'rgba(30,30,50,0.6)', color: '#5a5a7a', border: '1px solid rgba(30,30,50,0.9)' }}>
                {lead.source}
              </span>
            )}
          </div>

          {/* Service */}
          <div className="p-4 rounded-sm" style={{ background: 'rgba(19,19,31,0.6)', border: '1px solid rgba(30,30,50,0.7)' }}>
            <p className="font-mono text-xs tracking-widest text-text-muted uppercase mb-2">Enquired About</p>
            <p className="font-heading font-bold text-lg text-text-primary">{lead.projectType}</p>
          </div>

          {/* Contact details */}
          <div className="space-y-3">
            <p className="font-mono text-xs tracking-widest text-text-muted uppercase">Contact</p>
            {[
              { icon: Mail, label: lead.email, href: `mailto:${lead.email}` },
              { icon: Building2, label: lead.company || 'No company provided' },
              { icon: Calendar, label: new Date(lead.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric', hour: '2-digit', minute: '2-digit' }) },
            ].map((item, i) => {
              const Icon = item.icon
              return (
                <div key={i} className="flex items-center gap-3 p-3 rounded-sm"
                  style={{ background: 'rgba(13,13,20,0.6)', border: '1px solid rgba(30,30,50,0.6)' }}>
                  <Icon size={14} className="text-text-muted flex-shrink-0" />
                  {item.href
                    ? <a href={item.href} className="text-sm text-accent-cyan hover:opacity-80 transition-opacity truncate">{item.label}</a>
                    : <span className="text-sm text-text-secondary truncate">{item.label}</span>
                  }
                </div>
              )
            })}
          </div>

          {/* Message */}
          <div>
            <p className="font-mono text-xs tracking-widest text-text-muted uppercase mb-3">Message</p>
            <div className="p-4 rounded-sm" style={{ background: 'rgba(13,13,20,0.6)', border: '1px solid rgba(30,30,50,0.6)' }}>
              <p className="text-sm text-text-secondary leading-relaxed font-light">{lead.message}</p>
            </div>
          </div>

          {/* Update status */}
          <div>
            <p className="font-mono text-xs tracking-widest text-text-muted uppercase mb-3">
              Update Status {updating && <span className="text-accent-cyan ml-2">Saving...</span>}
            </p>
            <div className="grid grid-cols-3 gap-2">
              {statuses.map(s => {
                const sc = statusConfig[s]
                const isActive = lead.status === s
                return (
                  <button key={s}
                    disabled={updating}
                    onClick={() => onStatusChange(lead._id, s)}
                    className="py-2 px-3 text-xs font-mono rounded-sm text-center transition-all duration-200 disabled:opacity-50"
                    style={{
                      background: isActive ? sc.bg : 'rgba(13,13,20,0.6)',
                      border: isActive ? `1px solid ${sc.border}` : '1px solid rgba(30,30,50,0.6)',
                      color: isActive ? sc.color : '#5a5a7a',
                    }}>
                    {sc.label}
                  </button>
                )
              })}
            </div>
          </div>

          {/* Reply CTA */}
          <a href={`mailto:${lead.email}`}
            className="w-full flex items-center justify-center gap-2 py-3 text-sm font-heading font-semibold tracking-wider uppercase transition-all duration-300"
            style={{ background: 'linear-gradient(135deg, #4f46e5, #00b8d4)', color: '#ffffff', borderRadius: '2px' }}>
            <Mail size={14} /> Reply via Email
          </a>
        </div>
      </motion.div>
    </>
  )
}

// ── Pipeline strip ─────────────────────────────────────────────────
const PipelineStrip = ({ counts }) => (
  <div className="grid grid-cols-3 sm:grid-cols-6 gap-3 mb-6">
    {Object.entries(statusConfig).map(([key, sc]) => (
      <div key={key} className="p-3 rounded-sm text-center"
        style={{ background: 'rgba(13,13,20,0.7)', border: `1px solid ${sc.border}` }}>
        <div className="font-heading font-extrabold text-2xl" style={{ color: sc.color }}>
          {counts[key] ?? 0}
        </div>
        <div className="font-mono text-xs text-text-muted mt-0.5">{sc.label}</div>
      </div>
    ))}
  </div>
)

// ── Main page ──────────────────────────────────────────────────────
export default function AdminLeadsPage() {
  const [leads,          setLeads]          = useState([])
  const [loading,        setLoading]        = useState(true)
  const [error,          setError]          = useState(null)
  const [updating,       setUpdating]       = useState(false)
  const [selectedLead,   setSelectedLead]   = useState(null)
  const [search,         setSearch]         = useState('')
  const [statusFilter,   setStatusFilter]   = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('all')

  // Fetch leads with current filters
  const fetchLeads = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)

      const params = new URLSearchParams({ sort: '-createdAt', limit: 100 })
      if (statusFilter   !== 'all') params.set('status',   statusFilter)
      if (priorityFilter !== 'all') params.set('priority', priorityFilter)
      if (search.trim())            params.set('search',   search.trim())

      const res = await adminApi.get(`/contact?${params}`)
      setLeads(res.data.data)
    } catch (err) {
      setError('Failed to load leads.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [statusFilter, priorityFilter, search])

  // Re-fetch when filters change (debounced for search)
  useEffect(() => {
    const timer = setTimeout(fetchLeads, search ? 400 : 0)
    return () => clearTimeout(timer)
  }, [fetchLeads])

  // Update status — calls backend, then updates local state
  const handleStatusChange = async (id, newStatus) => {
    setUpdating(true)
    try {
      const res = await adminApi.patch(`/contact/${id}/status`, { status: newStatus })
      const updated = res.data.data
      setLeads(prev => prev.map(l => l._id === id ? updated : l))
      setSelectedLead(prev => prev?._id === id ? updated : prev)
      toast.success(`Status updated to ${statusConfig[newStatus].label}`)
    } catch (err) {
      toast.error('Failed to update status.')
      console.error(err)
    } finally {
      setUpdating(false)
    }
  }

  // Pipeline counts derived from current loaded leads
  const pipelineCounts = useMemo(() => {
    return leads.reduce((acc, l) => {
      acc[l.status] = (acc[l.status] || 0) + 1
      return acc
    }, {})
  }, [leads])

  return (
    <div className="max-w-screen-xl">
      <PipelineStrip counts={pipelineCounts} />

      {/* Filters row */}
      <div className="flex flex-col sm:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
          <input type="text" placeholder="Search name, email, service, company..."
            value={search} onChange={e => setSearch(e.target.value)}
            className="w-full pl-9 pr-4 py-2.5 text-sm text-text-primary placeholder:text-text-muted focus:outline-none"
            style={{ background: 'rgba(13,13,20,0.8)', border: '1px solid rgba(30,30,50,0.8)', borderRadius: '2px' }}
            onFocus={e => e.target.style.borderColor = 'rgba(0,229,255,0.35)'}
            onBlur={e => e.target.style.borderColor = 'rgba(30,30,50,0.8)'} />
        </div>
        <select value={statusFilter} onChange={e => setStatusFilter(e.target.value)}
          className="px-3 py-2.5 text-sm text-text-secondary focus:outline-none"
          style={{ background: 'rgba(13,13,20,0.8)', border: '1px solid rgba(30,30,50,0.8)', borderRadius: '2px', minWidth: '140px' }}>
          <option value="all">All Statuses</option>
          {Object.entries(statusConfig).map(([k, v]) => (
            <option key={k} value={k}>{v.label}</option>
          ))}
        </select>
        <select value={priorityFilter} onChange={e => setPriorityFilter(e.target.value)}
          className="px-3 py-2.5 text-sm text-text-secondary focus:outline-none"
          style={{ background: 'rgba(13,13,20,0.8)', border: '1px solid rgba(30,30,50,0.8)', borderRadius: '2px', minWidth: '140px' }}>
          <option value="all">All Priorities</option>
          {Object.entries(priorityConfig).map(([k, v]) => (
            <option key={k} value={k}>{v.label}</option>
          ))}
        </select>
        <button onClick={fetchLeads}
          className="p-2.5 rounded-sm text-text-muted hover:text-accent-cyan transition-colors"
          style={{ background: 'rgba(13,13,20,0.8)', border: '1px solid rgba(30,30,50,0.8)' }}>
          <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
        </button>
      </div>

      {/* Count */}
      <p className="font-mono text-xs text-text-muted tracking-wider mb-4">
        {loading ? 'Loading...' : `${leads.length} lead${leads.length !== 1 ? 's' : ''} shown`}
      </p>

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
          {[...Array(6)].map((_, i) => (
            <div key={i} className="h-16 rounded-sm animate-pulse"
              style={{ background: 'rgba(19,19,31,0.4)' }} />
          ))}
        </div>
      )}

      {/* Leads list */}
      {!loading && (
        <div className="space-y-2">
          <AnimatePresence>
            {leads.map((lead, i) => {
              const st = statusConfig[lead.status] || statusConfig.new
              const pr = priorityConfig[lead.priority] || priorityConfig.medium
              const { initials, color } = getAvatar(lead.name)
              return (
                <motion.div key={lead._id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ delay: i * 0.03, duration: 0.3 }}
                  onClick={() => setSelectedLead(lead)}
                  className="flex items-center gap-4 p-4 rounded-sm cursor-pointer transition-all duration-200"
                  style={{ background: 'rgba(13,13,20,0.7)', border: '1px solid rgba(30,30,50,0.7)' }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'rgba(19,19,31,0.9)'; e.currentTarget.style.borderColor = `${st.color}20` }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'rgba(13,13,20,0.7)'; e.currentTarget.style.borderColor = 'rgba(30,30,50,0.7)' }}>
                  {/* Avatar */}
                  <div className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-heading font-bold flex-shrink-0"
                    style={{ background: `${color}18`, color, border: `1px solid ${color}28` }}>
                    {initials}
                  </div>
                  {/* Name + email */}
                  <div className="flex-1 min-w-0 hidden sm:block">
                    <p className="text-sm font-medium text-text-primary truncate">{lead.name}</p>
                    <p className="text-xs text-text-muted truncate">{lead.email}</p>
                  </div>
                  {/* Service */}
                  <div className="flex-1 min-w-0 hidden md:block">
                    <p className="text-xs font-mono text-text-muted mb-0.5">SERVICE</p>
                    <p className="text-sm text-text-secondary truncate">{lead.projectType}</p>
                  </div>
                  {/* Date */}
                  <div className="hidden lg:block flex-shrink-0">
                    <p className="text-xs font-mono text-text-muted">
                      {new Date(lead.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                    </p>
                  </div>
                  {/* Priority */}
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <div className="w-2 h-2 rounded-full" style={{ background: pr.color }} />
                    <span className="text-xs hidden sm:inline" style={{ color: pr.color }}>{pr.label}</span>
                  </div>
                  {/* Status */}
                  <span className="px-2.5 py-1 text-xs font-mono rounded-full flex-shrink-0"
                    style={{ background: st.bg, color: st.color, border: `1px solid ${st.border}` }}>
                    {st.label}
                  </span>
                  <ArrowUpRight size={14} className="text-text-muted flex-shrink-0 hidden sm:block" />
                </motion.div>
              )
            })}
          </AnimatePresence>

          {leads.length === 0 && !error && (
            <div className="text-center py-16">
              <p className="font-mono text-sm text-text-muted tracking-wider">No leads match your filters.</p>
            </div>
          )}
        </div>
      )}

      {/* Drawer */}
      <AnimatePresence>
        {selectedLead && (
          <LeadDrawer
            lead={selectedLead}
            onClose={() => setSelectedLead(null)}
            onStatusChange={handleStatusChange}
            updating={updating}
          />
        )}
      </AnimatePresence>
    </div>
  )
}
