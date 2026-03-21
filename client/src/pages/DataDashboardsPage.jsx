/**
 * DataDashboardsPage.jsx
 * ─────────────────────────────────────────────────────────────────
 * Service page: Data Systems & Business Dashboards
 * Drop into: client/src/pages/services/DataDashboardsPage.jsx
 * Route: /services/data-dashboards
 * ─────────────────────────────────────────────────────────────────
 */

import { motion } from 'framer-motion'
import {
  BarChart3, PieChart, TrendingUp, Activity, Table2,
  FileBarChart, AlertTriangle, ArrowRight, Database,
  Layers, Eye, RefreshCw, Zap, LineChart,
} from 'lucide-react'
import ServicePageLayout, {
  SectionLabel, GlassCard, DeliverableItem, ProcessStep, IdealTag,
} from '@/components/service/ServicePageLayout'

const ACCENT = '#06b6d4'   // teal-cyan
const ACCENT2 = '#0ea5e9'  // sky

const subServices = [
  {
    icon: BarChart3,
    title: 'Business Dashboards',
    desc: 'Unified real-time dashboards that pull data from every tool in your stack into a single command centre.',
  },
  {
    icon: LineChart,
    title: 'Sales Analytics Systems',
    desc: 'Visual pipelines, conversion tracking, and revenue forecasting tools built specifically for your sales process.',
  },
  {
    icon: Activity,
    title: 'KPI Tracking Platforms',
    desc: 'Custom KPI boards that keep your team aligned on the metrics that actually drive business performance.',
  },
  {
    icon: Table2,
    title: 'Internal Admin Panels',
    desc: 'Bespoke admin interfaces that give you full control over your data, users, and operations without third-party limitations.',
  },
  {
    icon: RefreshCw,
    title: 'Reporting Automation',
    desc: 'Scheduled, automated reports delivered to your inbox or Slack — no manual data pulling ever again.',
  },
]

const problems = [
  'Revenue, leads, and operations data scattered across 5–10 disconnected tools.',
  'Hours wasted every week manually compiling reports in spreadsheets.',
  'No real-time visibility into what is working and what is not.',
  'Decisions made on gut feeling instead of current, reliable data.',
  'Generic BI tools that require expensive analysts to operate.',
]

const deliverables = [
  'Data source audit and integration mapping',
  'Custom dashboard UI (fully branded)',
  'Real-time data connections via APIs and webhooks',
  'KPI selection and metric architecture design',
  'Role-based access control (admin / viewer / analyst)',
  'Automated scheduled report generation',
  'Mobile-responsive dashboard layout',
  'Documentation and team onboarding session',
]

const process = [
  { title: 'Data Audit', description: 'We map every tool and data source you use — CRM, ad platforms, payment processors, spreadsheets — and identify the key metrics your business needs to see.' },
  { title: 'Metric Architecture', description: 'We define which KPIs matter, how they should be calculated, and what visualisation type communicates each one most effectively.' },
  { title: 'Integration Build', description: 'We connect all data sources using APIs, webhooks, or direct database queries. Everything feeds into one clean, structured data layer.' },
  { title: 'Dashboard Development', description: 'We build the front-end dashboard: charts, tables, filters, and drill-downs — designed to be intuitive for non-technical users.' },
  { title: 'Launch & Training', description: 'We deploy, configure access controls, and run a live training session with your team so everyone can extract value from day one.' },
]

const idealFor = [
  'Business owners', 'Operations managers', 'Marketing teams',
  'Sales leaders', 'E-commerce brands', 'SaaS companies',
  'Agency directors', 'Finance teams',
]

const stats = [
  { value: '70%', label: 'Reduction in manual reporting' },
  { value: '1 view', label: 'All data, one place' },
  { value: 'Real-time', label: 'Data refresh rate' },
  { value: '10+', label: 'Integrations per dashboard' },
]

const techStack = ['React', 'Recharts / D3.js', 'Node.js', 'MongoDB', 'PostgreSQL', 'REST APIs', 'Webhooks', 'Metabase']

// Live dashboard mock widget
const MockDashboard = () => (
  <div
    className="rounded-sm overflow-hidden"
    style={{ background: 'rgba(9,9,15,0.8)', border: '1px solid rgba(6,182,212,0.15)' }}
  >
    {/* Title bar */}
    <div className="flex items-center justify-between px-4 py-3" style={{ borderBottom: '1px solid rgba(6,182,212,0.1)' }}>
      <span className="font-mono text-xs text-text-muted tracking-widest">BUSINESS OVERVIEW — LIVE</span>
      <div className="flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
        <span className="font-mono text-xs text-green-400">LIVE</span>
      </div>
    </div>
    {/* Stat cards */}
    <div className="grid grid-cols-2 gap-3 p-4">
      {[
        { label: 'Monthly Revenue', value: '₹8.4L', change: '+12%', up: true },
        { label: 'Active Leads', value: '143', change: '+23', up: true },
        { label: 'Conversion Rate', value: '6.8%', change: '+1.2%', up: true },
        { label: 'Avg. Deal Size', value: '₹58K', change: '-4%', up: false },
      ].map((stat) => (
        <div
          key={stat.label}
          className="p-3 rounded-sm"
          style={{ background: `${ACCENT}06`, border: `1px solid ${ACCENT}12` }}
        >
          <p className="text-xs font-mono text-text-muted mb-1">{stat.label}</p>
          <p className="font-heading font-bold text-xl text-text-primary">{stat.value}</p>
          <p className="text-xs mt-1" style={{ color: stat.up ? '#4ade80' : '#f87171' }}>{stat.change}</p>
        </div>
      ))}
    </div>
    {/* Mini bar chart */}
    <div className="px-4 pb-4">
      <p className="font-mono text-xs text-text-muted mb-3">REVENUE — LAST 7 DAYS</p>
      <div className="flex items-end gap-1.5 h-20">
        {[40, 65, 45, 80, 70, 90, 85].map((h, i) => (
          <motion.div
            key={i}
            className="flex-1 rounded-sm"
            style={{ background: `linear-gradient(180deg, ${ACCENT}, ${ACCENT2}50)` }}
            initial={{ height: 0 }}
            whileInView={{ height: `${h}%` }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          />
        ))}
      </div>
    </div>
  </div>
)

export default function DataDashboardsPage() {
  const handleContact = () => { window.location.href = '/#contact' }

  return (
    <ServicePageLayout accentColor={ACCENT} backLabel="Back to Services">

      {/* HERO */}
      <section className="relative py-20 overflow-hidden">
        <motion.div className="absolute -top-40 right-[-200px] w-[700px] h-[700px] rounded-full blur-[150px] pointer-events-none"
          style={{ background: 'rgba(6,182,212,0.07)' }}
          animate={{ scale: [1, 1.12, 1] }} transition={{ duration: 10, repeat: Infinity }} />
        <motion.div className="absolute bottom-0 -left-40 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none"
          style={{ background: 'rgba(14,165,233,0.05)' }}
          animate={{ scale: [1.1, 1, 1.1] }} transition={{ duration: 8, repeat: Infinity }} />

        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8 text-xs font-mono tracking-widest"
                style={{ borderColor: `${ACCENT}35`, background: `${ACCENT}10`, color: ACCENT }}>
                <BarChart3 size={12} /> Data Systems & Dashboards
              </motion.div>

              <motion.h1 initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-heading font-extrabold leading-[0.95] mb-8"
                style={{ fontSize: 'clamp(2.8rem, 6.5vw, 5.5rem)' }}>
                <span className="block text-text-primary">Your Business.</span>
                <span className="block" style={{ background: `linear-gradient(135deg, #f0f0ff 0%, ${ACCENT} 60%, ${ACCENT2} 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  One Dashboard.
                </span>
                <span className="block text-text-primary">Full Clarity.</span>
              </motion.h1>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-text-secondary text-lg font-light leading-relaxed max-w-lg mb-10">
                Stop running your business on scattered spreadsheets and disconnected tools.
                We build unified data systems that give you real-time intelligence across
                revenue, leads, marketing, and operations — all in one place.
              </motion.p>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
                className="flex flex-col sm:flex-row gap-4">
                <button onClick={handleContact}
                  className="flex items-center justify-center gap-2 px-8 py-4 text-sm font-heading font-semibold tracking-wider uppercase transition-all duration-300"
                  style={{ background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT2})`, color: '#060608', border: `1px solid ${ACCENT}50` }}>
                  Build My Dashboard <ArrowRight size={15} />
                </button>
                <button onClick={() => document.getElementById('sub-services')?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex items-center justify-center gap-2 px-8 py-4 text-sm font-heading font-semibold tracking-wider uppercase transition-all duration-300"
                  style={{ color: ACCENT, border: `1px solid ${ACCENT}35`, background: 'transparent' }}
                  onMouseEnter={e => e.currentTarget.style.background = `${ACCENT}08`}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  See Solutions
                </button>
              </motion.div>
            </div>

            {/* Live mock dashboard */}
            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}>
              <MockDashboard />
            </motion.div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-12 border-y" style={{ borderColor: 'rgba(30,30,50,0.6)' }}>
        <div className="container-custom grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
              <div className="font-heading font-extrabold text-3xl mb-1"
                style={{ background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT2})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', filter: `drop-shadow(0 0 16px ${ACCENT}40)` }}>
                {s.value}
              </div>
              <div className="text-xs font-mono text-text-muted tracking-wider">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* SUB-SERVICES */}
      <section id="sub-services" className="py-28">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <SectionLabel>What We Build</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}>
              Five Data Systems.<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                One Strategic View.
              </span>
            </h2>
            <p className="text-text-secondary font-light max-w-xl mb-14">
              Each system is architected for your specific industry, team size, and data sources.
              No generic templates — every dashboard is purpose-built.
            </p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {subServices.map((s, i) => {
              const Icon = s.icon
              return (
                <motion.div key={s.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6 }}>
                  <GlassCard accentColor={ACCENT} className="h-full group cursor-default">
                    <div className="w-11 h-11 rounded-sm flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                      style={{ background: `${ACCENT}12`, border: `1px solid ${ACCENT}28` }}>
                      <Icon size={20} style={{ color: ACCENT }} />
                    </div>
                    <h3 className="font-heading font-bold text-xl text-text-primary mb-3">{s.title}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed font-light">{s.desc}</p>
                    <div className="mt-5 h-px w-0 group-hover:w-full transition-all duration-700" style={{ background: `linear-gradient(90deg, ${ACCENT}, transparent)` }} />
                  </GlassCard>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* PROBLEM / SOLUTION */}
      <section className="py-20" style={{ background: 'rgba(9,9,15,0.6)' }}>
        <div className="container-custom grid lg:grid-cols-2 gap-16 items-start">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <SectionLabel>The Problem</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Data Everywhere.<br /><span style={{ color: '#ff6b6b' }}>Clarity Nowhere.</span>
            </h2>
            <p className="text-text-secondary font-light leading-relaxed mb-8">
              Most growing businesses have more data than ever — and less visibility than they need.
              When your revenue is in Stripe, leads are in a CRM, marketing data is in Meta Ads,
              and operations live in spreadsheets, strategic decisions become guesswork.
            </p>
            <ul className="space-y-3">
              {problems.map((p, i) => (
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
                <Eye size={18} style={{ color: ACCENT }} />
                <span className="font-mono text-xs tracking-widest" style={{ color: ACCENT }}>WHAT YOU GAIN</span>
              </div>
              <p className="text-text-secondary text-sm leading-relaxed font-light mb-5">
                A single dashboard where you see revenue, leads, marketing performance, and
                operational metrics — all updating in real time. You make faster decisions,
                spot problems earlier, and stop flying blind.
              </p>
              <div className="grid grid-cols-2 gap-3">
                {['Real-time data', 'All tools connected', 'Custom KPIs', 'Mobile access', 'Team sharing', 'Auto reports'].map(item => (
                  <div key={item} className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: ACCENT }} />
                    <span className="text-xs text-text-secondary">{item}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
            <GlassCard accentColor={ACCENT}>
              <p className="font-mono text-xs tracking-widest text-text-muted uppercase mb-4">Case Highlight</p>
              <p className="text-text-secondary text-sm leading-relaxed font-light">
                A logistics company with data across 5 tools spent 8 hours weekly on manual
                reporting. We built a unified operations dashboard connecting their order
                management, fleet tracking, and finance tools.{' '}
                <span className="text-text-primary font-medium">Reporting time dropped by 70% and the owner gained a real-time view they had never had before.</span>
              </p>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* DELIVERABLES */}
      <section className="py-28">
        <div className="container-custom grid lg:grid-cols-2 gap-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <SectionLabel>What's Included</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              From Raw Data to<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Strategic Intelligence.</span>
            </h2>
            <p className="text-text-secondary font-light leading-relaxed mb-8">Every engagement includes end-to-end delivery — from mapping your data to training your team.</p>
            <ul className="space-y-4">{deliverables.map(d => <DeliverableItem key={d} text={d} accent={ACCENT} />)}</ul>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <GlassCard accentColor={ACCENT} className="mb-5">
              <p className="font-mono text-xs tracking-[0.25em] text-text-muted uppercase mb-5">Tech Stack</p>
              <div className="flex flex-wrap gap-2">{techStack.map(t => (
                <span key={t} className="px-3 py-1.5 text-xs font-mono rounded-sm" style={{ background: `${ACCENT}10`, border: `1px solid ${ACCENT}22`, color: ACCENT }}>{t}</span>
              ))}</div>
            </GlassCard>
            <GlassCard accentColor={ACCENT}>
              <p className="font-mono text-xs tracking-widest text-text-muted uppercase mb-4">Data Sources We Connect</p>
              <div className="flex flex-wrap gap-2">
                {['Stripe', 'Razorpay', 'HubSpot', 'Salesforce', 'Google Ads', 'Meta Ads', 'Shopify', 'WooCommerce', 'Notion', 'Airtable', 'Google Sheets', 'PostgreSQL'].map(s => (
                  <span key={s} className="px-2 py-1 text-xs font-mono text-text-muted rounded-sm" style={{ background: 'rgba(30,30,50,0.5)', border: '1px solid rgba(30,30,50,0.9)' }}>{s}</span>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-20" style={{ background: 'rgba(9,9,15,0.6)' }}>
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
            <SectionLabel>Our Process</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Data Connected.<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Insights Delivered.</span>
            </h2>
          </motion.div>
          <div className="max-w-xl">
            {process.map((step, i) => (
              <motion.div key={step.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.12 }}>
                <ProcessStep number={i + 1} title={step.title} description={step.description} accent={ACCENT} isLast={i === process.length - 1} />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* IDEAL FOR */}
      <section className="py-28">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <SectionLabel>Ideal For</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>Built for Leaders Who Run on Data.</h2>
            <p className="text-text-secondary font-light max-w-xl mx-auto mb-10">If you're making decisions without reliable, real-time visibility — this system is built for you.</p>
            <div className="flex flex-wrap gap-3 justify-center">{idealFor.map(l => <IdealTag key={l} label={l} accent={ACCENT} />)}</div>
          </motion.div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className="py-28 mb-20 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse at center, ${ACCENT}06 0%, transparent 70%)` }} />
        <div className="container-custom text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="w-16 h-16 rounded-sm mx-auto flex items-center justify-center mb-8" style={{ background: `${ACCENT}12`, border: `1px solid ${ACCENT}30` }}>
              <Database size={28} style={{ color: ACCENT }} />
            </div>
            <h2 className="font-heading font-extrabold leading-tight mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              See Your Business<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff 0%, ${ACCENT} 50%, ${ACCENT2} 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                In Full Clarity.
              </span>
            </h2>
            <p className="text-text-secondary text-lg font-light max-w-xl mx-auto mb-10">
              Let's build a dashboard that turns your scattered data into a real strategic advantage.
            </p>
            <button onClick={handleContact}
              className="inline-flex items-center gap-2 px-10 py-5 text-sm font-heading font-semibold tracking-wider uppercase transition-all duration-300"
              style={{ background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT2})`, color: '#060608' }}>
              Build My Dashboard <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>
      </section>
    </ServicePageLayout>
  )
}
