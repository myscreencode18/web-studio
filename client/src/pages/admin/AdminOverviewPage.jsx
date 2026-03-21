

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import {
  TrendingUp, Users, MessageSquare, DollarSign,
  ArrowRight, Activity, Zap, AlertCircle,
} from 'lucide-react'
import { adminApi, statusConfig, serviceColors, getAvatar } from '@/utils/adminData'

// ── Loading skeleton ───────────────────────────────────────────────
const Skeleton = ({ className }) => (
  <div
    className={`rounded-sm animate-pulse ${className}`}
    style={{ background: 'rgba(30,30,50,0.5)' }}
  />
)

// ── Stat card ──────────────────────────────────────────────────────
const StatCard = ({ icon: Icon, label, value, growth, color, delay, loading }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay, ease: [0.16, 1, 0.3, 1] }}
    className="p-5 rounded-sm relative overflow-hidden group transition-all duration-300"
    style={{ background: 'rgba(13,13,20,0.8)', border: '1px solid rgba(30,30,50,0.8)' }}
    onMouseEnter={e => { e.currentTarget.style.borderColor = `${color}25`; e.currentTarget.style.background = 'rgba(19,19,31,0.9)' }}
    onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(30,30,50,0.8)'; e.currentTarget.style.background = 'rgba(13,13,20,0.8)' }}
  >
    <div className="flex items-start justify-between mb-4">
      <div className="w-9 h-9 rounded-sm flex items-center justify-center"
        style={{ background: `${color}12`, border: `1px solid ${color}25` }}>
        <Icon size={16} style={{ color }} />
      </div>
      {loading
        ? <Skeleton className="h-6 w-14" />
        : <span className="font-mono text-xs font-medium px-2 py-1 rounded-full"
            style={{ background: `${color}12`, color, fontSize: '10px' }}>
            {growth}
          </span>
      }
    </div>
    {loading
      ? <><Skeleton className="h-8 w-20 mb-2" /><Skeleton className="h-3 w-28" /></>
      : <>
          <div className="font-heading font-extrabold text-3xl text-text-primary mb-1">{value}</div>
          <div className="font-mono text-xs text-text-muted tracking-wider uppercase">{label}</div>
        </>
    }
    <div className="absolute bottom-0 left-0 h-px w-0 group-hover:w-full transition-all duration-700"
      style={{ background: `linear-gradient(90deg, ${color}, transparent)` }} />
  </motion.div>
)

// ── Revenue / lead volume chart (counts per month) ─────────────────
const MonthlyChart = ({ data = [], loading }) => {
  if (loading) return <Skeleton className="h-48 w-full" />
  if (!data.length) return (
    <div className="h-48 flex items-center justify-center">
      <p className="text-text-muted font-mono text-xs">No data yet</p>
    </div>
  )

  const max = Math.max(...data.map(d => d.count), 1)
  return (
    <div className="flex items-end gap-2 h-32">
      {data.map((d, i) => {
        const isLast = i === data.length - 1
        return (
          <div key={d.label} className="flex-1 flex flex-col items-center gap-1 group">
            <motion.div
              className="w-full rounded-sm relative"
              style={{
                background: isLast
                  ? 'linear-gradient(180deg, #00e5ff, #4f46e5)'
                  : 'rgba(30,30,50,0.8)',
              }}
              initial={{ height: 0 }}
              animate={{ height: `${Math.max((d.count / max) * 100, 4)}%` }}
              transition={{ duration: 0.7, delay: i * 0.07, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={e => { if (!isLast) e.currentTarget.style.background = 'rgba(0,229,255,0.2)' }}
              onMouseLeave={e => { if (!isLast) e.currentTarget.style.background = 'rgba(30,30,50,0.8)' }}
            >
              {/* Tooltip */}
              <div className="absolute -top-7 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap px-2 py-1 rounded-sm z-10"
                style={{ background: 'rgba(13,13,20,0.95)', border: '1px solid rgba(30,30,50,0.9)', fontSize: '10px', color: '#f0f0ff', fontFamily: 'monospace' }}>
                {d.count}
              </div>
            </motion.div>
            <span className="font-mono text-text-muted" style={{ fontSize: '9px' }}>{d.label}</span>
          </div>
        )
      })}
    </div>
  )
}

// ── Service breakdown bars ─────────────────────────────────────────
const ServiceBreakdown = ({ data = [], total, loading }) => {
  if (loading) return (
    <div className="space-y-3">
      {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-8 w-full" />)}
    </div>
  )
  if (!data.length) return <p className="text-text-muted font-mono text-xs text-center py-6">No data yet</p>

  return (
    <div className="space-y-3">
      {data.map((item, i) => (
        <motion.div key={item.label}
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 + i * 0.06 }}>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-sm text-text-secondary font-light truncate pr-2">{item.label || 'Unknown'}</span>
            <span className="font-mono text-xs text-text-muted flex-shrink-0">{item.value}</span>
          </div>
          <div className="h-1.5 rounded-full" style={{ background: 'rgba(30,30,50,0.8)' }}>
            <motion.div className="h-full rounded-full"
              style={{ background: serviceColors[item.label] || '#00e5ff' }}
              initial={{ width: 0 }}
              animate={{ width: `${total ? (item.value / total) * 100 : 0}%` }}
              transition={{ duration: 0.8, delay: 0.4 + i * 0.07 }} />
          </div>
        </motion.div>
      ))}
    </div>
  )
}

// ── Recent leads strip ─────────────────────────────────────────────
const RecentLeads = ({ data = [], loading }) => {
  const navigate = useNavigate()

  if (loading) return (
    <div className="space-y-2">
      {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-14 w-full" />)}
    </div>
  )

  return (
    <div className="space-y-2">
      {data.map((lead, i) => {
        const st = statusConfig[lead.status] || statusConfig.new
        const { initials, color } = getAvatar(lead.name)
        return (
          <motion.div key={lead._id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 + i * 0.07 }}
            onClick={() => navigate('/admin/leads')}
            className="flex items-center gap-3 p-3 rounded-sm cursor-pointer transition-all duration-200"
            style={{ border: '1px solid transparent' }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(30,30,50,0.5)'; e.currentTarget.style.borderColor = 'rgba(30,30,50,0.8)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'transparent' }}
          >
            <div className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-heading font-bold flex-shrink-0"
              style={{ background: `${color}20`, color, border: `1px solid ${color}30` }}>
              {initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-text-primary truncate">{lead.name}</p>
              <p className="text-xs text-text-muted truncate">{lead.projectType}</p>
            </div>
            <span className="px-2 py-0.5 text-xs font-mono rounded-full flex-shrink-0"
              style={{ background: st.bg, color: st.color, border: `1px solid ${st.border}` }}>
              {st.label}
            </span>
          </motion.div>
        )
      })}
      {!data.length && (
        <p className="text-text-muted font-mono text-xs text-center py-6">No leads yet</p>
      )}
    </div>
  )
}

// ── Activity feed derived from recent leads ────────────────────────
const ActivityFeed = ({ recent = [], loading }) => {
  if (loading) return (
    <div className="space-y-2">
      {[...Array(5)].map((_, i) => <Skeleton key={i} className="h-10 w-full" />)}
    </div>
  )

  const items = recent.map(lead => {
    const st = statusConfig[lead.status] || statusConfig.new
    const diff = Date.now() - new Date(lead.createdAt).getTime()
    const mins = Math.floor(diff / 60000)
    const hours = Math.floor(diff / 3600000)
    const days = Math.floor(diff / 86400000)
    const time = days > 0 ? `${days}d ago` : hours > 0 ? `${hours}hr ago` : `${mins}m ago`
    return {
      id: lead._id,
      text: `New lead from ${lead.name} — ${lead.projectType}`,
      time,
      color: st.color,
    }
  })

  return (
    <div className="space-y-1">
      {items.map((a, i) => (
        <motion.div key={a.id}
          initial={{ opacity: 0, x: 16 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 + i * 0.07 }}
          className="flex items-start gap-3 p-3 rounded-sm transition-colors"
          onMouseEnter={e => e.currentTarget.style.background = 'rgba(30,30,50,0.4)'}
          onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
        >
          <div className="w-2 h-2 rounded-full mt-1.5 flex-shrink-0" style={{ background: a.color }} />
          <div className="flex-1 min-w-0">
            <p className="text-sm text-text-secondary font-light leading-snug">{a.text}</p>
            <p className="font-mono text-xs text-text-muted mt-0.5">{a.time}</p>
          </div>
        </motion.div>
      ))}
      {!items.length && <p className="text-text-muted font-mono text-xs text-center py-6">No activity yet</p>}
    </div>
  )
}

// ── Page ──────────────────────────────────────────────────────────
export default function AdminOverviewPage() {
  const [stats,   setStats]   = useState(null)
  const [recent,  setRecent]  = useState([])
  const [monthly, setMonthly] = useState([])
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true)
        setError(null)

        // Fetch stats and recent leads in parallel
        const [statsRes, recentRes] = await Promise.all([
          adminApi.get('/contact/stats'),
          adminApi.get('/contact?limit=5&sort=-createdAt'),
        ])

        setStats(statsRes.data.data)
        setRecent(recentRes.data.data)

        // Build a simple monthly lead count from recent data
        // For a real chart, you'd add a /api/contact/monthly endpoint
        // For now we show the last 4 weeks bucketed
        const now = new Date()
        const months = Array.from({ length: 6 }, (_, i) => {
          const d = new Date(now.getFullYear(), now.getMonth() - (5 - i), 1)
          return {
            label: d.toLocaleString('default', { month: 'short' }),
            start: d,
            end:   new Date(d.getFullYear(), d.getMonth() + 1, 0),
            count: 0,
          }
        })

        // count leads per month from the stats recent data
        // (limited — for accurate monthly data add a dedicated endpoint)
        setMonthly(months)
      } catch (err) {
        console.error('Admin overview fetch error:', err)
        setError('Failed to load dashboard data. Check your connection and try again.')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [])

  // Derived values from stats
  const s = stats || {}
  const statCards = [
    {
      icon: Users,
      label: 'Total Leads',
      value: loading ? '—' : s.total ?? 0,
      growth: loading ? '—' : s.leadsGrowth ?? '—',
      color: '#00e5ff',
      delay: 0,
    },
    {
      icon: Zap,
      label: 'New This Month',
      value: loading ? '—' : s.thisMonth ?? 0,
      growth: loading ? '—' : `${s.statusCounts?.new ?? 0} new`,
      color: '#7c3aed',
      delay: 0.08,
    },
    {
      icon: TrendingUp,
      label: 'Conversion Rate',
      value: loading ? '—' : `${s.conversionRate ?? 0}%`,
      growth: loading ? '—' : `${s.won ?? 0} won`,
      color: '#10b981',
      delay: 0.16,
    },
    {
      icon: MessageSquare,
      label: 'Unread Messages',
      value: loading ? '—' : s.unread ?? 0,
      growth: loading ? '—' : 'inbox',
      color: '#f59e0b',
      delay: 0.24,
    },
  ]

  return (
    <div className="space-y-6 max-w-screen-xl">
      {/* Error banner */}
      {error && (
        <div className="flex items-center gap-3 p-4 rounded-sm"
          style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}>
          <AlertCircle size={16} style={{ color: '#ef4444', flexShrink: 0 }} />
          <p className="text-sm font-light" style={{ color: '#ef4444' }}>{error}</p>
        </div>
      )}

      {/* Info banner */}
      {!loading && !error && (
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3 p-4 rounded-sm"
          style={{ background: 'rgba(0,229,255,0.04)', border: '1px solid rgba(0,229,255,0.1)' }}>
          <Activity size={16} style={{ color: '#00e5ff' }} />
          <p className="text-sm font-light text-text-secondary">
            <span className="text-text-primary font-medium">{s.statusCounts?.new ?? 0} new leads</span> awaiting first contact.
            {s.byService?.[0]?.label && (
              <span> <span className="text-text-primary font-medium">{s.byService[0].label}</span> is your top service this period.</span>
            )}
          </p>
        </motion.div>
      )}

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(sc => <StatCard key={sc.label} {...sc} loading={loading} />)}
      </div>

      {/* Charts row */}
      <div className="grid lg:grid-cols-3 gap-5">
        {/* Lead volume chart */}
        <div className="lg:col-span-2 p-6 rounded-sm"
          style={{ background: 'rgba(13,13,20,0.8)', border: '1px solid rgba(30,30,50,0.8)' }}>
          <div className="flex items-center justify-between mb-6">
            <div>
              <p className="font-mono text-xs tracking-widest text-text-muted uppercase mb-1">Lead Volume</p>
              {loading
                ? <Skeleton className="h-8 w-24" />
                : <p className="font-heading font-bold text-2xl text-text-primary">{s.total ?? 0} total</p>
              }
            </div>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
              <span className="font-mono text-xs text-text-muted">All time</span>
            </div>
          </div>
          <MonthlyChart data={monthly} loading={loading} />
          <p className="font-mono text-xs text-text-muted mt-3 text-center">
            Add /api/contact/monthly for month-by-month breakdown
          </p>
        </div>

        {/* Service breakdown */}
        <div className="p-6 rounded-sm"
          style={{ background: 'rgba(13,13,20,0.8)', border: '1px solid rgba(30,30,50,0.8)' }}>
          <p className="font-mono text-xs tracking-widest text-text-muted uppercase mb-5">Leads by Service</p>
          <ServiceBreakdown data={s.byService} total={s.total} loading={loading} />
        </div>
      </div>

      {/* Pipeline status counts */}
      {!loading && s.statusCounts && (
        <div className="grid grid-cols-3 sm:grid-cols-6 gap-3">
          {Object.entries({
            new: s.statusCounts.new || 0,
            contacted: s.statusCounts.contacted || 0,
            qualified: s.statusCounts.qualified || 0,
            proposal: s.statusCounts.proposal || 0,
            won: s.statusCounts.won || 0,
            lost: s.statusCounts.lost || 0,
          }).map(([key, count]) => {
            const sc = statusConfig[key]
            return (
              <motion.div key={key}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-3 rounded-sm text-center"
                style={{ background: 'rgba(13,13,20,0.7)', border: `1px solid ${sc.border}` }}>
                <div className="font-heading font-extrabold text-2xl" style={{ color: sc.color }}>{count}</div>
                <div className="font-mono text-xs text-text-muted mt-0.5">{sc.label}</div>
              </motion.div>
            )
          })}
        </div>
      )}

      {/* Bottom: recent + activity */}
      <div className="grid lg:grid-cols-2 gap-5">
        <div className="p-6 rounded-sm"
          style={{ background: 'rgba(13,13,20,0.8)', border: '1px solid rgba(30,30,50,0.8)' }}>
          <div className="flex items-center justify-between mb-5">
            <p className="font-mono text-xs tracking-widest text-text-muted uppercase">Recent Leads</p>
            <a href="/admin/leads" className="flex items-center gap-1 font-mono text-xs text-accent-cyan hover:opacity-80">
              View all <ArrowRight size={11} />
            </a>
          </div>
          <RecentLeads data={recent} loading={loading} />
        </div>

        <div className="p-6 rounded-sm"
          style={{ background: 'rgba(13,13,20,0.8)', border: '1px solid rgba(30,30,50,0.8)' }}>
          <p className="font-mono text-xs tracking-widest text-text-muted uppercase mb-5">Recent Activity</p>
          <ActivityFeed recent={recent} loading={loading} />
        </div>
      </div>
    </div>
  )
}
