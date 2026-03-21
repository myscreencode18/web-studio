/**
 * InternalToolsPage.jsx
 * ─────────────────────────────────────────────────────────────────
 * Service page: Digital Systems & Internal Tools
 * Drop into: client/src/pages/services/InternalToolsPage.jsx
 * Route: /services/internal-tools
 * ─────────────────────────────────────────────────────────────────
 */

import { motion } from 'framer-motion'
import {
  Settings, Users, Briefcase, Building2, CalendarClock,
  PackageCheck, ArrowRight, AlertTriangle, Shield, Puzzle,
  Layers, Workflow, Database, Cpu,
} from 'lucide-react'
import ServicePageLayout, {
  SectionLabel, GlassCard, DeliverableItem, ProcessStep, IdealTag,
} from '@/components/service/ServicePageLayout'

const ACCENT = '#f59e0b'   // amber
const ACCENT2 = '#ef4444'  // red — creates a warm industrial feel

const subServices = [
  {
    icon: Users,
    title: 'Custom CRM Systems',
    desc: 'CRM platforms built around your exact sales process — not the other way around. Track contacts, deals, and relationships without compromise.',
  },
  {
    icon: Building2,
    title: 'Vendor Management Systems',
    desc: 'Centralised portals for onboarding, tracking, and communicating with vendors, suppliers, or service partners.',
  },
  {
    icon: Workflow,
    title: 'Workflow Platforms',
    desc: 'Internal workflow engines that route tasks, approvals, and requests through the right people at the right time.',
  },
  {
    icon: Settings,
    title: 'Internal Tools & Admin Panels',
    desc: 'Custom-built back-office tools that give your team full control over operations without the limitations of off-the-shelf software.',
  },
  {
    icon: Shield,
    title: 'Client Portals',
    desc: 'Secure, branded portals where your clients can access deliverables, submit requests, track project status, and communicate with your team.',
  },
]

const problems = [
  'Generic software forces your team to adapt their process to the tool — not the other way.',
  'Critical business operations managed in spreadsheets and email threads.',
  'No single system of record — data duplicated across multiple disconnected platforms.',
  'Expensive enterprise licenses for features your team only uses 20% of.',
  'New hires taking weeks to understand systems that were never designed to scale.',
]

const deliverables = [
  'Requirements discovery and system architecture document',
  'Custom UI design aligned to your brand',
  'Full-stack development (frontend + backend + database)',
  'Role-based authentication and access control',
  'Admin panel for managing users and data',
  'API integrations with your existing tools',
  'Data migration from legacy systems',
  'Documentation and team training',
  '60-day post-launch support',
]

const process = [
  { title: 'Requirements Discovery', description: 'We document exactly how your team works today, map every process and pain point, and design the system around how your business actually operates.' },
  { title: 'System Architecture', description: 'We design the data model, user roles, workflow logic, and integration points before writing a single line of code.' },
  { title: 'Iterative Development', description: 'We build in phases, delivering working modules for review so you can validate the system as it takes shape.' },
  { title: 'Integration & Migration', description: 'We connect your existing tools and migrate any existing data into the new system with full validation.' },
  { title: 'Training & Launch', description: 'We onboard your team, document every workflow, and provide hands-on support during the transition period.' },
]

const idealFor = [
  'Wedding & events businesses', 'Clinics & healthcare', 'Logistics companies',
  'Real estate agencies', 'Manufacturing SMEs', 'Professional service firms',
  'Educational institutions', 'Retail chains',
]

const stats = [
  { value: 'Custom', label: 'Built for your exact process' },
  { value: '0%', label: 'Unnecessary features' },
  { value: '100%', label: 'Your ownership, your data' },
  { value: '60d', label: 'Post-launch support' },
]

const examples = [
  {
    title: 'Wedding Vendor Marketplace',
    desc: 'A multi-vendor dashboard allowing event planners to browse, shortlist, and manage vendors with integrated booking and payment tracking.',
    accent: ACCENT,
  },
  {
    title: 'Clinic Appointment System',
    desc: 'A patient management platform with appointment scheduling, doctor assignment, records management, and WhatsApp appointment reminders.',
    accent: ACCENT2,
  },
  {
    title: 'Inventory Management Tool',
    desc: 'A warehouse management system with barcode scanning integration, low-stock alerts, supplier management, and automated purchase order generation.',
    accent: ACCENT,
  },
]

export default function InternalToolsPage() {
  const handleContact = () => { window.location.href = '/#contact' }

  return (
    <ServicePageLayout accentColor={ACCENT} backLabel="Back to Services">

      {/* HERO */}
      <section className="relative py-20 overflow-hidden">
        <motion.div className="absolute -top-20 -left-40 w-[700px] h-[700px] rounded-full blur-[140px] pointer-events-none"
          style={{ background: 'rgba(245,158,11,0.06)' }}
          animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 10, repeat: Infinity }} />
        <motion.div className="absolute bottom-0 -right-40 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none"
          style={{ background: 'rgba(239,68,68,0.04)' }}
          animate={{ scale: [1.1, 1, 1.1] }} transition={{ duration: 9, repeat: Infinity }} />

        <div className="container-custom relative z-10">
          <div className="max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8 text-xs font-mono tracking-widest"
              style={{ borderColor: `${ACCENT}35`, background: `${ACCENT}10`, color: ACCENT }}>
              <Puzzle size={12} /> Digital Systems & Internal Tools
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading font-extrabold leading-[0.95] mb-8"
              style={{ fontSize: 'clamp(2.8rem, 6.5vw, 5.5rem)' }}>
              <span className="block text-text-primary">Software Built</span>
              <span className="block" style={{ background: `linear-gradient(135deg, #f0f0ff 0%, ${ACCENT} 60%, ${ACCENT2} 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                For Your Business.
              </span>
              <span className="block text-text-primary">Not Someone Else's.</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
              className="text-text-secondary text-lg font-light leading-relaxed max-w-2xl mb-10">
              Enterprise-quality internal tools and digital systems built for the exact way your
              business operates — without the enterprise price tag, vendor lock-in, or
              unnecessary complexity.
            </motion.p>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex flex-col sm:flex-row gap-4">
              <button onClick={handleContact}
                className="flex items-center justify-center gap-2 px-8 py-4 text-sm font-heading font-semibold tracking-wider uppercase transition-all duration-300"
                style={{ background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT2})`, color: '#060608' }}>
                Discuss My System <ArrowRight size={15} />
              </button>
              <button onClick={() => document.getElementById('examples')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center justify-center gap-2 px-8 py-4 text-sm font-heading font-semibold tracking-wider uppercase transition-all duration-300"
                style={{ color: ACCENT, border: `1px solid ${ACCENT}35`, background: 'transparent' }}
                onMouseEnter={e => e.currentTarget.style.background = `${ACCENT}08`}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                See Examples
              </button>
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
                style={{ background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT2})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', filter: `drop-shadow(0 0 14px ${ACCENT}40)` }}>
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
              Five System Types.<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Infinite Business Applications.</span>
            </h2>
            <p className="text-text-secondary font-light max-w-xl mb-14">Whether you need a CRM, a client portal, or an entire operational platform — we build it around you.</p>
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

      {/* REAL EXAMPLES */}
      <section id="examples" className="py-20" style={{ background: 'rgba(9,9,15,0.6)' }}>
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
            <SectionLabel>Real Examples</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Systems We've Built<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>For Real Businesses.</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-3 gap-5">
            {examples.map((ex, i) => (
              <motion.div key={ex.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.12 }}>
                <GlassCard accentColor={ex.accent} className="h-full">
                  <div className="w-10 h-10 rounded-sm flex items-center justify-center mb-5"
                    style={{ background: `${ex.accent}12`, border: `1px solid ${ex.accent}28` }}>
                    <span className="font-mono text-sm font-bold" style={{ color: ex.accent }}>0{i + 1}</span>
                  </div>
                  <h3 className="font-heading font-bold text-xl text-text-primary mb-3">{ex.title}</h3>
                  <p className="text-text-secondary text-sm leading-relaxed font-light">{ex.desc}</p>
                </GlassCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="py-28">
        <div className="container-custom grid lg:grid-cols-2 gap-16 items-start">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <SectionLabel>Why Custom Beats Off-the-Shelf</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Generic Tools<br /><span style={{ color: '#ff6b6b' }}>Cost More Over Time.</span>
            </h2>
            <p className="text-text-secondary font-light leading-relaxed mb-8">
              Between growing subscription fees, workarounds your team has to perform, and the
              productivity loss from software that doesn't fit your process — off-the-shelf tools
              are rarely the cheaper option long term.
            </p>
            <ul className="space-y-3">
              {problems.map((p, i) => (
                <motion.li key={i} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex items-start gap-3">
                  <AlertTriangle size={15} className="mt-0.5 flex-shrink-0" style={{ color: '#ff6b6b' }} />
                  <span className="text-sm text-text-secondary font-light">{p}</span>
                </motion.li>
              ))}
            </ul>
          </motion.div>
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <GlassCard accentColor={ACCENT}>
              <p className="font-mono text-xs tracking-widest text-text-muted uppercase mb-5">What You Get Instead</p>
              <div className="space-y-4">
                {[
                  ['Fits your process exactly', 'No workarounds, no compromises'],
                  ['You own the codebase', 'No vendor lock-in, ever'],
                  ['Scales with your business', 'Add features as you grow'],
                  ['One-time build cost', 'No recurring SaaS fees'],
                  ['Designed for your team', 'Fast adoption, low training overhead'],
                ].map(([title, sub]) => (
                  <div key={title} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-sm flex items-center justify-center flex-shrink-0 mt-0.5"
                      style={{ background: `${ACCENT}15`, border: `1px solid ${ACCENT}30` }}>
                      <div className="w-1.5 h-1.5 rounded-full" style={{ background: ACCENT }} />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-text-primary">{title}</p>
                      <p className="text-xs text-text-muted font-light">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* DELIVERABLES + PROCESS */}
      <section className="py-20" style={{ background: 'rgba(9,9,15,0.6)' }}>
        <div className="container-custom grid lg:grid-cols-2 gap-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <SectionLabel>What's Included</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight mb-6" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}>
              End-to-End<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>System Delivery.</span>
            </h2>
            <ul className="space-y-4">{deliverables.map(d => <DeliverableItem key={d} text={d} accent={ACCENT} />)}</ul>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }}>
            <SectionLabel>Our Process</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight mb-10" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}>
              Structured.<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Transparent.</span>
            </h2>
            {process.map((step, i) => (
              <motion.div key={step.title} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                <ProcessStep number={i + 1} title={step.title} description={step.description} accent={ACCENT} isLast={i === process.length - 1} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* IDEAL FOR */}
      <section className="py-28">
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <SectionLabel>Ideal For</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>Businesses That Have Outgrown Generic Software.</h2>
            <p className="text-text-secondary font-light max-w-xl mx-auto mb-10">Any industry, any size. If your team is fighting your tools instead of using them — this is for you.</p>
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
              <Cpu size={28} style={{ color: ACCENT }} />
            </div>
            <h2 className="font-heading font-extrabold leading-tight mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              Build the System<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff 0%, ${ACCENT} 50%, ${ACCENT2} 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Your Business Deserves.</span>
            </h2>
            <p className="text-text-secondary text-lg font-light max-w-xl mx-auto mb-10">Let's discuss your workflow, your data, and the system that will eliminate the friction in your operations.</p>
            <button onClick={handleContact}
              className="inline-flex items-center gap-2 px-10 py-5 text-sm font-heading font-semibold tracking-wider uppercase"
              style={{ background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT2})`, color: '#060608' }}>
              Discuss My System <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>
      </section>
    </ServicePageLayout>
  )
}
