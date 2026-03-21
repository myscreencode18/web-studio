

import axios from 'axios'


export const adminApi = axios.create({
  baseURL:`${import.meta.env.VITE_API_URL}/api`,
})

// 🔥 INTERCEPTOR ADD
adminApi.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

// ── UI Config  ─────────────────────────────
export const statusConfig = {
  new:       { label: 'New',       color: '#00e5ff', bg: 'rgba(0,229,255,0.1)',    border: 'rgba(0,229,255,0.25)' },
  contacted: { label: 'Contacted', color: '#f59e0b', bg: 'rgba(245,158,11,0.1)',   border: 'rgba(245,158,11,0.25)' },
  qualified: { label: 'Qualified', color: '#7c3aed', bg: 'rgba(124,58,237,0.1)',   border: 'rgba(124,58,237,0.25)' },
  proposal:  { label: 'Proposal',  color: '#4f46e5', bg: 'rgba(79,70,229,0.1)',    border: 'rgba(79,70,229,0.25)' },
  won:       { label: 'Won',       color: '#10b981', bg: 'rgba(16,185,129,0.1)',   border: 'rgba(16,185,129,0.25)' },
  lost:      { label: 'Lost',      color: '#ef4444', bg: 'rgba(239,68,68,0.1)',    border: 'rgba(239,68,68,0.25)' },
}

export const priorityConfig = {
  high:   { label: 'High',   color: '#ef4444' },
  medium: { label: 'Medium', color: '#f59e0b' },
  low:    { label: 'Low',    color: '#6b7280' },
}

// ── Service colour map (used by analytics charts) ──────────────────
export const serviceColors = {
  'Web Development':        '#00e5ff',
  'AI Automation':          '#4f46e5',
  'Growth System':          '#f97316',
  'Career Consulting':      '#7c3aed',
  'Data Dashboards':        '#06b6d4',
  'Startup MVP':            '#10b981',
  'Internal Tools':         '#f59e0b',
  'Personal Digital Assets':'#e879f9',
  'Full Studio Engagement': '#00e5ff',
  'Strategy Session':       '#7c3aed',
}

// ── Helper: generate initials + consistent avatar colour ───────────
export const getAvatar = (name = '') => {
  const parts = name.trim().split(' ')
  const initials = parts.length >= 2
    ? parts[0][0] + parts[parts.length - 1][0]
    : (parts[0]?.[0] ?? '?')
  const palette = ['#00e5ff','#7c3aed','#f97316','#10b981','#f59e0b','#4f46e5','#e879f9','#06b6d4']
  const color = palette[name.charCodeAt(0) % palette.length]
  return { initials: initials.toUpperCase(), color }
}
