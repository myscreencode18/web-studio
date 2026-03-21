/**
 * GrowthSystemPage.jsx
 * ─────────────────────────────────────────────────────────────────
 * Service page: Growth System — For Serious Businesses
 * Drop into: client/src/pages/services/GrowthSystemPage.jsx
 * Route: /services/growth-system
 * ─────────────────────────────────────────────────────────────────
 */

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Globe, Users, MessageCircle, LayoutDashboard,
  ArrowRight, CheckCircle2, AlertTriangle, Zap,
  TrendingUp, ChevronDown, ShieldCheck, Clock,
  Repeat2, Bell, Filter, BarChart3, Phone,
  Star, Lock, Cpu,
} from 'lucide-react'
import ServicePageLayout, {
  SectionLabel, GlassCard, DeliverableItem, ProcessStep, IdealTag,
} from '@/components/service/ServicePageLayout'

// ── Design tokens ─────────────────────────────────────────────────
const ACCENT  = '#f97316'   // orange — high-energy, growth, action
const ACCENT2 = '#eab308'   // gold — premium, serious
const ACCENT3 = '#00e5ff'   // cyan — tech credibility

// ── Pillar data ───────────────────────────────────────────────────
const pillars = [
  {
    number: '01',
    icon: Globe,
    title: 'High-Performance Website',
    color: ACCENT3,
    tagline: 'Your 24/7 sales engine.',
    description:
      'A conversion-optimised business website that positions your brand with authority, communicates your offer with clarity, and turns visitors into qualified leads automatically.',
    features: [
      'Custom design — brand-aligned, not templated',
      'Conversion-focused layout and copywriting structure',
      'Mobile-first, sub-2s load time',
      'SEO foundation — metadata, schema, sitemap',
      'Integrated lead capture forms and CTAs',
      'Live chat or WhatsApp widget integration',
    ],
  },
  {
    number: '02',
    icon: Users,
    title: 'Lead Management System',
    color: ACCENT,
    tagline: 'Never lose a lead again.',
    description:
      'A structured CRM-style lead pipeline built for your business — capturing, organising, tagging, and tracking every prospect from first contact to closed deal.',
    features: [
      'Lead capture from website, WhatsApp, social, and ads',
      'Pipeline stages customised to your sales process',
      'Lead scoring and priority tagging',
      'Follow-up reminders and task assignments',
      'Team access with role-based views',
      'Lead source attribution — know what channels work',
    ],
  },
  {
    number: '03',
    icon: MessageCircle,
    title: 'WhatsApp Automation',
    color: '#25D366',
    tagline: 'Respond instantly. Convert faster.',
    description:
      'Intelligent WhatsApp automation that handles enquiries, sends follow-ups, qualifies leads, and nurtures prospects — without your team lifting a finger.',
    features: [
      'Automated first-response within seconds of enquiry',
      'Lead qualification conversation flows',
      'Appointment booking via WhatsApp',
      'Follow-up sequences (1-day, 3-day, 7-day)',
      'Broadcast campaigns to segmented lead lists',
      'Handoff to human agent when needed',
    ],
  },
  {
    number: '04',
    icon: LayoutDashboard,
    title: 'Admin Panel & Dashboard',
    color: ACCENT2,
    tagline: 'Command your business from one screen.',
    description:
      'A custom-built admin panel giving you real-time visibility into leads, revenue, team activity, and marketing performance — all from a single, unified command centre.',
    features: [
      'Real-time lead and pipeline dashboard',
      'Revenue and conversion tracking',
      'Team activity and task management',
      'WhatsApp conversation history and logs',
      'Marketing channel performance overview',
      'Exportable reports — daily, weekly, monthly',
    ],
  },
]

// ── Accordion item ─────────────────────────────────────────────────
const PillarCard = ({ pillar, isOpen, onToggle }) => {
  const Icon = pillar.icon
  return (
    <motion.div
      layout
      className="rounded-sm overflow-hidden cursor-pointer"
      style={{
        background: isOpen ? 'rgba(19,19,31,0.8)' : 'rgba(13,13,20,0.6)',
        border: isOpen
          ? `1px solid ${pillar.color}30`
          : '1px solid rgba(30,30,50,0.7)',
        transition: 'border-color 0.4s ease, background 0.4s ease',
      }}
      onClick={onToggle}
    >
      {/* Header row */}
      <div className="flex items-center gap-5 p-6">
        <div
          className="w-12 h-12 rounded-sm flex items-center justify-center flex-shrink-0 transition-transform duration-300"
          style={{
            background: `${pillar.color}15`,
            border: `1px solid ${pillar.color}30`,
            transform: isOpen ? 'scale(1.08)' : 'scale(1)',
          }}
        >
          <Icon size={22} style={{ color: pillar.color }} />
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 mb-1">
            <span className="font-mono text-xs tracking-widest text-text-muted">{pillar.number}</span>
            {isOpen && (
              <motion.span
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-xs font-mono px-2 py-0.5 rounded-full"
                style={{ background: `${pillar.color}20`, color: pillar.color }}
              >
                Active
              </motion.span>
            )}
          </div>
          <h3 className="font-heading font-bold text-xl text-text-primary leading-tight">
            {pillar.title}
          </h3>
          <p className="text-xs font-mono mt-1" style={{ color: pillar.color }}>
            {pillar.tagline}
          </p>
        </div>

        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: 0.3 }}
          className="flex-shrink-0"
        >
          <ChevronDown size={18} className="text-text-muted" />
        </motion.div>
      </div>

      {/* Expandable content */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="px-6 pb-6">
              {/* Divider */}
              <div className="h-px mb-6" style={{ background: `linear-gradient(90deg, ${pillar.color}40, transparent)` }} />

              <p className="text-text-secondary text-sm leading-relaxed font-light mb-6">
                {pillar.description}
              </p>

              <div className="grid sm:grid-cols-2 gap-3">
                {pillar.features.map((f) => (
                  <div key={f} className="flex items-start gap-2.5">
                    <CheckCircle2 size={14} className="mt-0.5 flex-shrink-0" style={{ color: pillar.color }} />
                    <span className="text-xs text-text-secondary font-light leading-relaxed">{f}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

// ── System flow diagram ───────────────────────────────────────────
const SystemFlow = () => {
  const steps = [
    { label: 'Visitor lands on website', icon: Globe, color: ACCENT3 },
    { label: 'Submits form or clicks WhatsApp', icon: MessageCircle, color: '#25D366' },
    { label: 'Auto-response sent in seconds', icon: Zap, color: ACCENT },
    { label: 'Lead captured in pipeline', icon: Users, color: ACCENT },
    { label: 'Follow-up sequence triggered', icon: Repeat2, color: ACCENT2 },
    { label: 'Owner reviews in dashboard', icon: LayoutDashboard, color: ACCENT2 },
  ]

  return (
    <div className="relative">
      {/* Vertical connector */}
      <div className="absolute left-5 top-5 bottom-5 w-px"
        style={{ background: 'linear-gradient(180deg, rgba(249,115,22,0.4), rgba(234,179,8,0.4), rgba(0,229,255,0.2))' }} />

      <div className="space-y-4">
        {steps.map((step, i) => {
          const Icon = step.icon
          return (
            <motion.div
              key={step.label}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex items-center gap-4 relative"
            >
              <div
                className="w-10 h-10 rounded-sm flex items-center justify-center flex-shrink-0 z-10"
                style={{ background: `${step.color}15`, border: `1px solid ${step.color}35` }}
              >
                <Icon size={16} style={{ color: step.color }} />
              </div>
              <div
                className="flex-1 py-3 px-4 rounded-sm text-sm text-text-secondary font-light"
                style={{ background: 'rgba(19,19,31,0.5)', border: '1px solid rgba(30,30,50,0.5)' }}
              >
                <span className="font-mono text-xs mr-2" style={{ color: step.color }}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                {step.label}
              </div>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}

// ── Live metrics mockup ───────────────────────────────────────────
const MetricsMockup = () => (
  <div
    className="rounded-sm overflow-hidden"
    style={{ background: 'rgba(9,9,15,0.85)', border: `1px solid ${ACCENT}18` }}
  >
    {/* Top bar */}
    <div className="flex items-center justify-between px-5 py-3.5"
      style={{ borderBottom: `1px solid ${ACCENT}12` }}>
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 rounded-full" style={{ background: ACCENT }} />
        <span className="font-mono text-xs text-text-muted tracking-widest">GROWTH COMMAND CENTRE</span>
      </div>
      <div className="flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
        <span className="font-mono text-xs text-green-400">LIVE</span>
      </div>
    </div>

    <div className="p-5 space-y-4">
      {/* Stat row */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'New Leads', value: '24', change: '+8 today', color: ACCENT },
          { label: 'Converted', value: '11', change: '45.8%', color: '#25D366' },
          { label: 'Revenue', value: '₹2.1L', change: '+18%', color: ACCENT2 },
        ].map((m) => (
          <div key={m.label} className="p-3 rounded-sm text-center"
            style={{ background: `${m.color}08`, border: `1px solid ${m.color}18` }}>
            <div className="font-heading font-bold text-lg" style={{ color: m.color }}>{m.value}</div>
            <div className="font-mono text-xs text-text-muted mt-0.5">{m.label}</div>
            <div className="text-xs mt-1" style={{ color: m.color, opacity: 0.7 }}>{m.change}</div>
          </div>
        ))}
      </div>

      {/* WhatsApp feed */}
      <div className="p-3 rounded-sm" style={{ background: 'rgba(37,211,102,0.06)', border: '1px solid rgba(37,211,102,0.15)' }}>
        <div className="flex items-center gap-2 mb-3">
          <MessageCircle size={13} style={{ color: '#25D366' }} />
          <span className="font-mono text-xs" style={{ color: '#25D366' }}>WHATSAPP AUTOMATION</span>
        </div>
        <div className="space-y-2">
          {[
            { msg: 'Auto-response sent to Rahul K.', time: '2m ago' },
            { msg: 'Follow-up sequence triggered — Priya M.', time: '14m ago' },
            { msg: 'Appointment confirmed — Amit S.', time: '1hr ago' },
          ].map((item) => (
            <div key={item.msg} className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <div className="w-1 h-1 rounded-full bg-green-400 flex-shrink-0" />
                <span className="text-xs text-text-secondary font-light">{item.msg}</span>
              </div>
              <span className="text-xs text-text-muted font-mono flex-shrink-0">{item.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Pipeline mini */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <span className="font-mono text-xs text-text-muted">LEAD PIPELINE</span>
          <span className="font-mono text-xs" style={{ color: ACCENT }}>24 active</span>
        </div>
        <div className="flex gap-1.5">
          {[
            { label: 'New', count: 8, pct: 34, color: ACCENT3 },
            { label: 'Contacted', count: 7, pct: 29, color: ACCENT },
            { label: 'Qualified', count: 5, pct: 21, color: ACCENT2 },
            { label: 'Won', count: 4, pct: 16, color: '#25D366' },
          ].map((stage) => (
            <div key={stage.label} className="flex-1">
              <motion.div
                className="h-1.5 rounded-full mb-1"
                style={{ background: `${stage.color}40` }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.3 }}
              >
                <div className="h-full rounded-full" style={{ width: `${stage.pct}%`, background: stage.color }} />
              </motion.div>
              <div className="text-center">
                <span className="font-heading font-bold text-xs" style={{ color: stage.color }}>{stage.count}</span>
                <p className="font-mono text-xs text-text-muted" style={{ fontSize: '9px' }}>{stage.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
)

// ── Comparison table ──────────────────────────────────────────────
const ComparisonTable = () => {
  const rows = [
    { feature: 'Professional website', without: false, with: true },
    { feature: 'Leads captured automatically', without: false, with: true },
    { feature: 'Instant WhatsApp response', without: false, with: true },
    { feature: 'Follow-up on auto-pilot', without: false, with: true },
    { feature: 'Real-time business dashboard', without: false, with: true },
    { feature: 'Lost leads from slow response', without: true, with: false },
    { feature: 'Data across 5+ disconnected tools', without: true, with: false },
    { feature: 'Hours spent on manual follow-up', without: true, with: false },
  ]

  return (
    <div className="rounded-sm overflow-hidden" style={{ border: '1px solid rgba(30,30,50,0.8)' }}>
      {/* Header */}
      <div className="grid grid-cols-3 text-xs font-mono tracking-widest"
        style={{ borderBottom: '1px solid rgba(30,30,50,0.8)' }}>
        <div className="p-4 text-text-muted">CAPABILITY</div>
        <div className="p-4 text-center" style={{ background: 'rgba(255,100,100,0.05)', borderLeft: '1px solid rgba(30,30,50,0.8)', color: '#ff6b6b' }}>WITHOUT</div>
        <div className="p-4 text-center" style={{ background: `${ACCENT}06`, borderLeft: '1px solid rgba(30,30,50,0.8)', color: ACCENT }}>WITH GROWTH SYSTEM</div>
      </div>
      {rows.map((row, i) => (
        <motion.div
          key={row.feature}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.05 }}
          className="grid grid-cols-3 text-sm"
          style={{ borderBottom: i < rows.length - 1 ? '1px solid rgba(30,30,50,0.4)' : 'none' }}
        >
          <div className="p-4 text-text-secondary font-light">{row.feature}</div>
          <div className="p-4 flex items-center justify-center"
            style={{ background: 'rgba(255,100,100,0.03)', borderLeft: '1px solid rgba(30,30,50,0.5)' }}>
            {row.without
              ? <CheckCircle2 size={16} style={{ color: '#ff6b6b' }} />
              : <div className="w-4 h-px bg-text-muted opacity-30" />}
          </div>
          <div className="p-4 flex items-center justify-center"
            style={{ background: `${ACCENT}04`, borderLeft: '1px solid rgba(30,30,50,0.5)' }}>
            {row.with
              ? <CheckCircle2 size={16} style={{ color: ACCENT }} />
              : <div className="w-4 h-px bg-text-muted opacity-30" />}
          </div>
        </motion.div>
      ))}
    </div>
  )
}

// ── Main page ─────────────────────────────────────────────────────
const processSteps = [
  { title: 'Business Deep-Dive', description: 'We map your current lead flow, sales process, team structure, and the exact gaps costing you revenue. This session defines the entire system.' },
  { title: 'System Design', description: 'We architect all four components together — website, lead pipeline, WhatsApp flows, and dashboard — as one connected system, not four separate tools.' },
  { title: 'Build Phase 1: Website + Lead Capture', description: 'Your website launches first, immediately creating a professional presence and starting to capture leads into the pipeline.' },
  { title: 'Build Phase 2: WhatsApp Automation', description: 'Conversation flows, auto-responses, qualification sequences, and follow-up campaigns are built and tested with real scenarios.' },
  { title: 'Build Phase 3: Admin Panel', description: 'The command centre is built last — pulling data from all components into one unified dashboard your team uses daily.' },
  { title: 'Launch, Train, Optimise', description: 'We go live, train your team, monitor the first 30 days closely, and optimise flows based on real lead behaviour.' },
]

const idealFor = [
  'Coaching & consulting businesses', 'Real estate agencies', 'Clinics & wellness centres',
  'Education & training institutes', 'Event management companies', 'Home services businesses',
  'Financial advisors', 'Recruitment agencies',
]

const deliverables = [
  'Custom-designed business website (5–8 pages)',
  'Lead management CRM with custom pipeline stages',
  'WhatsApp Business API integration and setup',
  'Automated welcome message and FAQ flows',
  'Lead qualification conversation sequences',
  'Multi-step follow-up automation (7-day sequence)',
  'Broadcast campaign setup for lead nurturing',
  'Custom admin panel and business dashboard',
  'Real-time lead, revenue, and conversion tracking',
  'Team access with roles and permissions',
  'Integration with your existing tools (email, calendar, etc.)',
  'Full documentation and team training',
  '60-day post-launch support and optimisation',
]

export default function GrowthSystemPage() {
  const [openPillar, setOpenPillar] = useState(0)
  const handleContact = () => { window.location.href = '/#contact' }

  return (
    <ServicePageLayout accentColor={ACCENT} backLabel="Back to Services">

      {/* ── HERO ─────────────────────────────────────── */}
      <section className="relative py-20 overflow-hidden">
        {/* Background orbs */}
        <motion.div
          className="absolute -top-40 -left-40 w-[700px] h-[700px] rounded-full blur-[150px] pointer-events-none"
          style={{ background: 'rgba(249,115,22,0.07)' }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute -bottom-40 -right-40 w-[600px] h-[600px] rounded-full blur-[140px] pointer-events-none"
          style={{ background: 'rgba(234,179,8,0.05)' }}
          animate={{ scale: [1.1, 1, 1.1] }}
          transition={{ duration: 12, repeat: Infinity }}
        />
        {/* Animated particles */}
        {[{ x: 75, y: 12, d: 0 }, { x: 88, y: 55, d: 1.4 }, { x: 20, y: 70, d: 2.2 }, { x: 60, y: 88, d: 0.7 }, { x: 10, y: 30, d: 1.9 }].map((p, i) => (
          <motion.div key={i} className="absolute w-1 h-1 rounded-full pointer-events-none"
            style={{ left: `${p.x}%`, top: `${p.y}%`, background: ACCENT }}
            animate={{ opacity: [0, 1, 0], scale: [0, 2, 0] }}
            transition={{ duration: 3.5, delay: p.d, repeat: Infinity }} />
        ))}

        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            {/* Left copy */}
            <div>
              {/* Badge */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8 text-xs font-mono tracking-widest"
                style={{ borderColor: `${ACCENT}40`, background: `${ACCENT}10`, color: ACCENT }}
              >
                <TrendingUp size={12} />
                Growth System — For Serious Businesses
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 36 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-heading font-extrabold leading-[0.92] mb-8"
                style={{ fontSize: 'clamp(2.8rem, 6.5vw, 5.8rem)' }}
              >
                <span className="block text-text-primary">One System.</span>
                <span className="block"
                  style={{ background: `linear-gradient(135deg, #f0f0ff 0%, ${ACCENT} 45%, ${ACCENT2} 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  Four Engines.
                </span>
                <span className="block text-text-primary">Total Growth.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-text-secondary text-lg font-light leading-relaxed max-w-lg mb-8"
              >
                A complete, integrated growth infrastructure built for businesses that are serious
                about scaling. Website, lead management, WhatsApp automation, and an admin
                dashboard — all connected, all working together, all yours.
              </motion.p>

              {/* 4 pillar pills */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55 }}
                className="flex flex-wrap gap-2 mb-10"
              >
                {[
                  { label: 'Website', icon: Globe, color: ACCENT3 },
                  { label: 'Lead Management', icon: Users, color: ACCENT },
                  { label: 'WhatsApp Automation', icon: MessageCircle, color: '#25D366' },
                  { label: 'Admin Dashboard', icon: LayoutDashboard, color: ACCENT2 },
                ].map((pill) => {
                  const Icon = pill.icon
                  return (
                    <div key={pill.label}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono"
                      style={{ background: `${pill.color}12`, border: `1px solid ${pill.color}28`, color: pill.color }}>
                      <Icon size={11} /> {pill.label}
                    </div>
                  )
                })}
              </motion.div>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
                className="flex flex-col sm:flex-row gap-4">
                <button onClick={handleContact}
                  className="flex items-center justify-center gap-2 px-8 py-4 text-sm font-heading font-semibold tracking-wider uppercase"
                  style={{ background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT2})`, color: '#060608' }}>
                  Get the Growth System <ArrowRight size={15} />
                </button>
                <button
                  onClick={() => document.getElementById('pillars')?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex items-center justify-center gap-2 px-8 py-4 text-sm font-heading font-semibold tracking-wider uppercase transition-all"
                  style={{ color: ACCENT, border: `1px solid ${ACCENT}35`, background: 'transparent' }}
                  onMouseEnter={e => e.currentTarget.style.background = `${ACCENT}08`}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  See What's Inside
                </button>
              </motion.div>
            </div>

            {/* Right: live mockup */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35, duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            >
              <MetricsMockup />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── KEY METRICS STRIP ─────────────────────────── */}
      <section className="py-14 border-y" style={{ borderColor: 'rgba(30,30,50,0.6)' }}>
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { value: '4-in-1', label: 'Fully integrated system' },
              { value: '<10s', label: 'WhatsApp auto-response' },
              { value: '3×', label: 'Avg. lead conversion lift' },
              { value: '60d', label: 'Support & optimisation' },
            ].map((s, i) => (
              <motion.div key={s.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center">
                <div className="font-heading font-extrabold text-3xl mb-1"
                  style={{ background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT2})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', filter: `drop-shadow(0 0 16px ${ACCENT}35)` }}>
                  {s.value}
                </div>
                <div className="text-xs font-mono text-text-muted tracking-wider">{s.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── THE FOUR PILLARS (Accordion) ──────────────── */}
      <section id="pillars" className="py-28">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            {/* Left: copy */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <SectionLabel>The Four Pillars</SectionLabel>
              <h2 className="font-heading font-extrabold leading-tight mb-6"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)' }}>
                Four Systems,<br />
                <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  One Growth Engine.
                </span>
              </h2>
              <p className="text-text-secondary font-light leading-relaxed mb-8">
                Most businesses have pieces of this — a website here, a WhatsApp group there,
                a spreadsheet for leads. The Growth System replaces the fragmentation with
                one unified, automated infrastructure designed to compound your results.
              </p>
              <p className="text-text-secondary font-light leading-relaxed mb-10">
                Click each pillar to explore what it includes.
              </p>

              {/* System integration diagram */}
              <GlassCard accentColor={ACCENT}>
                <p className="font-mono text-xs tracking-widest text-text-muted uppercase mb-5">How It All Connects</p>
                <div className="flex items-center justify-between gap-2 flex-wrap">
                  {[
                    { icon: Globe, label: 'Website', color: ACCENT3 },
                    { icon: ArrowRight, label: '', color: 'rgba(30,30,50,0.8)' },
                    { icon: Users, label: 'Leads', color: ACCENT },
                    { icon: ArrowRight, label: '', color: 'rgba(30,30,50,0.8)' },
                    { icon: MessageCircle, label: 'WhatsApp', color: '#25D366' },
                    { icon: ArrowRight, label: '', color: 'rgba(30,30,50,0.8)' },
                    { icon: LayoutDashboard, label: 'Dashboard', color: ACCENT2 },
                  ].map((item, idx) => {
                    const Icon = item.icon
                    if (!item.label) return (
                      <Icon key={idx} size={14} style={{ color: item.color, flexShrink: 0 }} />
                    )
                    return (
                      <div key={idx} className="flex flex-col items-center gap-1.5">
                        <div className="w-9 h-9 rounded-sm flex items-center justify-center"
                          style={{ background: `${item.color}15`, border: `1px solid ${item.color}30` }}>
                          <Icon size={16} style={{ color: item.color }} />
                        </div>
                        <span className="text-xs font-mono text-text-muted">{item.label}</span>
                      </div>
                    )
                  })}
                </div>
              </GlassCard>
            </motion.div>

            {/* Right: accordion */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="space-y-3"
            >
              {pillars.map((pillar, i) => (
                <PillarCard
                  key={pillar.number}
                  pillar={pillar}
                  isOpen={openPillar === i}
                  onToggle={() => setOpenPillar(openPillar === i ? -1 : i)}
                />
              ))}
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SYSTEM FLOW ───────────────────────────────── */}
      <section className="py-20" style={{ background: 'rgba(9,9,15,0.6)' }}>
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <SectionLabel>How It Works</SectionLabel>
              <h2 className="font-heading font-extrabold leading-tight mb-6"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}>
                A Lead Goes From<br />
                <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  Stranger to Tracked
                </span><br />in Under 60 Seconds.
              </h2>
              <p className="text-text-secondary font-light leading-relaxed">
                The entire system runs on autopilot — capturing, responding, qualifying, and
                nurturing every lead while you focus on delivering your service. You only step
                in when a lead is hot and ready.
              </p>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <SystemFlow />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PROBLEM / WHY THIS EXISTS ─────────────────── */}
      <section className="py-28">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <SectionLabel>The Problem</SectionLabel>
              <h2 className="font-heading font-extrabold leading-tight mb-6"
                style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
                You're Losing Business<br />
                <span style={{ color: '#ff6b6b' }}>to Slower Competitors.</span>
              </h2>
              <p className="text-text-secondary font-light leading-relaxed mb-8">
                In most industries, the first business to respond wins. If a lead enquires at
                7pm and you respond at 10am the next morning — they've already spoken to three
                other businesses. The Growth System removes this problem entirely.
              </p>
              <ul className="space-y-3">
                {[
                  'Leads enquiring outside business hours get no response until morning — they move on.',
                  'No system to track which leads were followed up and which were forgotten.',
                  'Manual WhatsApp messages take time and get inconsistent — some leads feel ignored.',
                  'No visibility into which marketing channels are actually driving revenue.',
                  'Website looks unprofessional — leads check it and lose confidence before calling.',
                ].map((p, i) => (
                  <motion.li key={i} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3">
                    <AlertTriangle size={15} className="mt-0.5 flex-shrink-0" style={{ color: '#ff6b6b' }} />
                    <span className="text-sm text-text-secondary font-light">{p}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="space-y-5">
              <GlassCard accentColor={ACCENT}>
                <div className="flex items-center gap-3 mb-5">
                  <ShieldCheck size={18} style={{ color: ACCENT }} />
                  <span className="font-mono text-xs tracking-widest" style={{ color: ACCENT }}>WHAT CHANGES</span>
                </div>
                <div className="space-y-4">
                  {[
                    { icon: Clock, label: 'Instant response, any hour', desc: 'Your WhatsApp automation responds in seconds — 24/7, weekends, holidays.' },
                    { icon: Filter, label: 'Zero leads fall through', desc: 'Every enquiry is captured, tagged, and assigned to a follow-up sequence.' },
                    { icon: BarChart3, label: 'Full revenue visibility', desc: 'You know exactly where every lead came from and how much revenue it generated.' },
                  ].map((item) => {
                    const Icon = item.icon
                    return (
                      <div key={item.label} className="flex items-start gap-3">
                        <div className="w-8 h-8 rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5"
                          style={{ background: `${ACCENT}12`, border: `1px solid ${ACCENT}25` }}>
                          <Icon size={14} style={{ color: ACCENT }} />
                        </div>
                        <div>
                          <p className="text-sm font-heading font-semibold text-text-primary">{item.label}</p>
                          <p className="text-xs text-text-muted font-light mt-0.5">{item.desc}</p>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </GlassCard>

              <GlassCard accentColor={ACCENT}>
                <div className="flex items-center gap-3 mb-4">
                  <Star size={16} style={{ color: ACCENT2 }} />
                  <span className="font-mono text-xs tracking-widest text-text-muted uppercase">Real Impact</span>
                </div>
                <p className="text-text-secondary text-sm leading-relaxed font-light">
                  A coaching business was responding to enquiries manually, usually within 4–6 hours.
                  After deploying the Growth System, WhatsApp auto-response went live within seconds
                  and a qualification flow ran through the night.{' '}
                  <span className="text-text-primary font-medium">
                    Lead-to-consultation conversion rate increased from 22% to 61% in the first month.
                  </span>
                </p>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── COMPARISON TABLE ──────────────────────────── */}
      <section className="py-20" style={{ background: 'rgba(9,9,15,0.6)' }}>
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
            <SectionLabel>Before vs After</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              With and Without<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                the Growth System.
              </span>
            </h2>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }}>
            <ComparisonTable />
          </motion.div>
        </div>
      </section>

      {/* ── DELIVERABLES ──────────────────────────────── */}
      <section className="py-28">
        <div className="container-custom grid lg:grid-cols-2 gap-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <SectionLabel>Everything Included</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight mb-6"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Complete Infrastructure.<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Ready to Scale.
              </span>
            </h2>
            <p className="text-text-secondary font-light leading-relaxed mb-8">
              Every component of the Growth System is included in a single, comprehensive engagement.
              No add-on fees, no hidden extras.
            </p>
            <ul className="space-y-4">
              {deliverables.map((d) => <DeliverableItem key={d} text={d} accent={ACCENT} />)}
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <GlassCard accentColor={ACCENT} className="mb-5">
              <p className="font-mono text-xs tracking-[0.25em] text-text-muted uppercase mb-5">Tech Stack</p>
              <div className="flex flex-wrap gap-2">
                {['React', 'Next.js', 'Node.js', 'MongoDB', 'WhatsApp Business API', 'Twilio', 'Make.com', 'Zapier', 'Tailwind CSS', 'Recharts'].map((t) => (
                  <span key={t} className="px-3 py-1.5 text-xs font-mono rounded-sm"
                    style={{ background: `${ACCENT}10`, border: `1px solid ${ACCENT}22`, color: ACCENT }}>{t}</span>
                ))}
              </div>
            </GlassCard>

            <GlassCard accentColor={ACCENT}>
              <div className="flex items-center gap-3 mb-5">
                <Lock size={16} style={{ color: ACCENT2 }} />
                <span className="font-mono text-xs tracking-widest text-text-muted uppercase">Ownership & Security</span>
              </div>
              <div className="space-y-3">
                {[
                  'Full source code delivered to you',
                  'All data stored on your infrastructure',
                  'No third-party lock-in on core system',
                  'Role-based access — your team, your rules',
                  'GDPR-compliant lead data handling',
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2.5">
                    <CheckCircle2 size={13} style={{ color: ACCENT2 }} />
                    <span className="text-sm text-text-secondary font-light">{item}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* ── PROCESS ───────────────────────────────────── */}
      <section className="py-20" style={{ background: 'rgba(9,9,15,0.6)' }}>
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
            <SectionLabel>Implementation Process</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              From Strategy<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                to Full System Live.
              </span>
            </h2>
          </motion.div>
          <div className="max-w-xl">
            {processSteps.map((step, i) => (
              <motion.div key={step.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <ProcessStep number={i + 1} title={step.title} description={step.description}
                  accent={ACCENT} isLast={i === processSteps.length - 1} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── IDEAL FOR ─────────────────────────────────── */}
      <section className="py-28">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <SectionLabel>Ideal For</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight mb-4"
              style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              For Businesses That Are<br />Serious About Growth.
            </h2>
            <p className="text-text-secondary font-light max-w-xl mx-auto mb-10">
              If you have a strong service, a growing market, and a team that's ready —
              the Growth System removes every infrastructure bottleneck between you and scale.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              {idealFor.map((l) => <IdealTag key={l} label={l} accent={ACCENT} />)}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FINAL CTA ─────────────────────────────────── */}
      <section className="py-28 mb-20 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none"
          style={{ background: `radial-gradient(ellipse at center, ${ACCENT}07 0%, transparent 65%)` }} />
        <div className="container-custom text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="w-16 h-16 rounded-sm mx-auto flex items-center justify-center mb-8"
              style={{ background: `${ACCENT}12`, border: `1px solid ${ACCENT}30` }}>
              <Cpu size={28} style={{ color: ACCENT }} />
            </div>
            <h2 className="font-heading font-extrabold leading-tight mb-6"
              style={{ fontSize: 'clamp(2.5rem, 5vw, 4.2rem)' }}>
              Install Your<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff 0%, ${ACCENT} 45%, ${ACCENT2} 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Growth System.
              </span>
            </h2>
            <p className="text-text-secondary text-lg font-light max-w-xl mx-auto mb-12">
              Website. Lead management. WhatsApp automation. Admin dashboard.
              One system. Built for your business. Working from day one.
            </p>
            {/* Dual CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <button onClick={handleContact}
                className="flex items-center gap-2 px-10 py-5 text-sm font-heading font-semibold tracking-wider uppercase"
                style={{ background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT2})`, color: '#060608' }}>
                Get the Growth System <ArrowRight size={16} />
              </button>
              <button onClick={handleContact}
                className="flex items-center gap-2 px-10 py-5 text-sm font-heading font-semibold tracking-wider uppercase transition-all"
                style={{ color: ACCENT, border: `1px solid ${ACCENT}35`, background: 'transparent' }}
                onMouseEnter={e => e.currentTarget.style.background = `${ACCENT}08`}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                <Phone size={15} /> Schedule a Call
              </button>
            </div>
            {/* Trust note */}
            <p className="text-text-muted text-xs font-mono mt-8 tracking-wider">
              CUSTOM SCOPED TO YOUR BUSINESS · NO TEMPLATES · FULL CODE OWNERSHIP
            </p>
          </motion.div>
        </div>
      </section>

    </ServicePageLayout>
  )
}
