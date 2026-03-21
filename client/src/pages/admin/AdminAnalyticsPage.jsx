

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { AlertCircle, RefreshCw } from 'lucide-react'
import { adminApi, statusConfig, serviceColors } from '@/utils/adminData'

// ── Donut chart ────────────────────────────────────────────────────
const DonutChart = ({ data = [] }) => {
  if (!data.length) return (
    <p className="text-center text-text-muted font-mono text-xs py-6">No data yet</p>
  )
  const total = data.reduce((s, d) => s + d.value, 0)
  let cumulative = 0
  const r = 70, cx = 90, cy = 90
  const circum = 2 * Math.PI * r
  const segments = data.map(d => {
    const pct = (d.value / total) * 100
    const start = cumulative
    cumulative += pct
    return { ...d, pct, start }
  })

  return (
    <div className="flex flex-col lg:flex-row items-center gap-8">
      <svg width="180" height="180" viewBox="0 0 180 180" className="flex-shrink-0">
        {segments.map((s, i) => {
          const dashArray = (s.pct / 100) * circum
          const dashOffset = circum - (s.start / 100) * circum
          const color = serviceColors[s.label] || '#00e5ff'
          return (
            <motion.circle key={s.label} cx={cx} cy={cy} r={r}
              fill="none" stroke={color} strokeWidth="20"
              strokeDasharray={`${dashArray} ${circum - dashArray}`}
              strokeDashoffset={dashOffset} strokeLinecap="butt"
              transform={`rotate(-90 ${cx} ${cy})`}
              initial={{ strokeDasharray: `0 ${circum}` }}
              animate={{ strokeDasharray: `${dashArray} ${circum - dashArray}` }}
              transition={{ duration: 0.8, delay: i * 0.1 }} />
          )
        })}
        <circle cx={cx} cy={cy} r="52" fill="rgba(9,9,15,0.9)" />
        <text x={cx} y={cy - 8} textAnchor="middle" fill="#f0f0ff" fontSize="20"
          fontWeight="700" fontFamily="'Syne', sans-serif">{total}</text>
        <text x={cx} y={cy + 10} textAnchor="middle" fill="#5a5a7a"
          fontSize="9" fontFamily="monospace" letterSpacing="2">TOTAL</text>
      </svg>
      <div className="flex flex-col gap-2 flex-1 w-full">
        {data.map(item => {
          const color = serviceColors[item.label] || '#00e5ff'
          return (
            <motion.div key={item.label}
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3">
              <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ background: color }} />
              <span className="text-sm text-text-secondary font-light flex-1 truncate">{item.label}</span>
              <span className="font-mono text-xs text-text-muted">{item.value}</span>
              <span className="font-mono text-xs w-10 text-right" style={{ color }}>
                {Math.round((item.value / total) * 100)}%
              </span>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

// ── Conversion funnel ──────────────────────────────────────────────
const ConversionFunnel = ({ statusCounts = {}, total }) => {
  if (!total) return <p className="text-center text-text-muted font-mono text-xs py-6">No data yet</p>
  return (
    <div className="space-y-3">
      {Object.entries(statusConfig).map(([key, sc], i) => {
        const count = statusCounts[key] || 0
        const pct = total ? Math.round((count / total) * 100) : 0
        return (
          <motion.div key={key}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 + i * 0.08 }}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm text-text-secondary font-light">{sc.label}</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-text-muted">{count}</span>
                <span className="font-mono text-xs" style={{ color: sc.color }}>{pct}%</span>
              </div>
            </div>
            <div className="h-2 rounded-full" style={{ background: 'rgba(30,30,50,0.8)' }}>
              <motion.div className="h-full rounded-full"
                style={{ background: `linear-gradient(90deg, ${sc.color}, ${sc.color}80)` }}
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.9, delay: 0.2 + i * 0.08 }} />
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}

// ── Source breakdown ───────────────────────────────────────────────
const SourceBreakdown = ({ data = [], total }) => {
  const colors = { Website: '#00e5ff', LinkedIn: '#7c3aed', Referral: '#10b981', Instagram: '#e879f9', Google: '#f59e0b' }
  if (!data.length) return <p className="text-center text-text-muted font-mono text-xs py-6">No source data yet</p>
  return (
    <div className="space-y-4">
      {data.map((item, i) => {
        const color = colors[item.label] || '#00e5ff'
        const pct = total ? Math.round((item.value / total) * 100) : 0
        return (
          <motion.div key={item.label}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-sm text-text-secondary">{item.label || 'Unknown'}</span>
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs text-text-muted">{item.value}</span>
                <span className="font-mono text-xs" style={{ color }}>{pct}%</span>
              </div>
            </div>
            <div className="h-1.5 rounded-full" style={{ background: 'rgba(30,30,50,0.8)' }}>
              <motion.div className="h-full rounded-full"
                style={{ background: color }}
                initial={{ width: 0 }}
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.8, delay: 0.1 + i * 0.08 }} />
            </div>
          </motion.div>
        )
      })}
    </div>
  )
}

// ── Skeleton ───────────────────────────────────────────────────────
const Skeleton = ({ className }) => (
  <div className={`rounded-sm animate-pulse ${className}`} style={{ background: 'rgba(30,30,50,0.5)' }} />
)

// ── Main page ──────────────────────────────────────────────────────
export default function AdminAnalyticsPage() {
  const [stats,   setStats]   = useState(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState(null)

  const fetchStats = async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await adminApi.get('/contact/stats')
      setStats(res.data.data)
    } catch (err) {
      setError('Failed to load analytics.')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchStats() }, [])

  const s = stats || {}
  const total = s.total || 0
  const won   = s.won   || 0
  const convRate = total ? Math.round((won / total) * 100 * 10) / 10 : 0

  const summaryCards = [
    { label: 'Total Leads',       value: total,              color: '#00e5ff' },
    { label: 'Win Rate',          value: `${convRate}%`,     color: '#10b981' },
    { label: 'Projects Won',      value: won,                color: '#f59e0b' },
    { label: 'Unread Messages',   value: s.unread ?? 0,      color: '#7c3aed' },
  ]

  return (
    <div className="space-y-5 max-w-screen-xl">
      {/* Error */}
      {error && (
        <div className="flex items-center gap-3 p-4 rounded-sm"
          style={{ background: 'rgba(239,68,68,0.08)', border: '1px solid rgba(239,68,68,0.2)' }}>
          <AlertCircle size={15} style={{ color: '#ef4444' }} />
          <p className="text-sm font-light flex-1" style={{ color: '#ef4444' }}>{error}</p>
          <button onClick={fetchStats} className="text-text-muted hover:text-text-primary transition-colors">
            <RefreshCw size={14} />
          </button>
        </div>
      )}

      {/* Summary stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {summaryCards.map((s, i) => (
          <motion.div key={s.label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            className="p-5 rounded-sm"
            style={{ background: 'rgba(13,13,20,0.8)', border: `1px solid ${s.color}18` }}>
            {loading
              ? <Skeleton className="h-10 w-full mb-2" />
              : <div className="font-heading font-extrabold text-3xl mb-1" style={{ color: s.color }}>{s.value}</div>
            }
            <div className="font-mono text-xs text-text-muted">{s.label}</div>
          </motion.div>
        ))}
      </div>

      {/* Charts grid */}
      <div className="grid lg:grid-cols-2 gap-5">
        {/* Service distribution */}
        <div className="p-6 rounded-sm"
          style={{ background: 'rgba(13,13,20,0.8)', border: '1px solid rgba(30,30,50,0.8)' }}>
          <p className="font-mono text-xs tracking-widest text-text-muted uppercase mb-6">Leads by Service</p>
          {loading ? <Skeleton className="h-40 w-full" /> : <DonutChart data={s.byService || []} />}
        </div>

        {/* Conversion funnel */}
        <div className="p-6 rounded-sm"
          style={{ background: 'rgba(13,13,20,0.8)', border: '1px solid rgba(30,30,50,0.8)' }}>
          <p className="font-mono text-xs tracking-widest text-text-muted uppercase mb-6">Conversion Funnel</p>
          {loading
            ? <Skeleton className="h-40 w-full" />
            : <ConversionFunnel statusCounts={s.statusCounts} total={total} />
          }
        </div>
      </div>

      {/* Source breakdown */}
      <div className="p-6 rounded-sm"
        style={{ background: 'rgba(13,13,20,0.8)', border: '1px solid rgba(30,30,50,0.8)' }}>
        <p className="font-mono text-xs tracking-widest text-text-muted uppercase mb-5">Lead Sources</p>
        {loading
          ? <Skeleton className="h-32 w-full" />
          : <SourceBreakdown data={s.bySource || []} total={total} />
        }
      </div>
    </div>
  )
}
