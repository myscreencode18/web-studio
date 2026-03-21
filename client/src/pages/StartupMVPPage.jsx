/**
 * StartupMVPPage.jsx
 * ─────────────────────────────────────────────────────────────────
 * Service page: Startup MVP Development
 * Drop into: client/src/pages/services/StartupMVPPage.jsx
 * Route: /services/startup-mvp
 * ─────────────────────────────────────────────────────────────────
 */

import { motion } from 'framer-motion'
import {
  Rocket, Code2, Layers, FlaskConical, Gauge, GitBranch,
  ArrowRight, AlertTriangle, Target, Zap, CheckCircle2,
  Users, DollarSign, Clock, TrendingUp, Lightbulb,
} from 'lucide-react'
import ServicePageLayout, {
  SectionLabel, GlassCard, DeliverableItem, ProcessStep, IdealTag,
} from '@/components/service/ServicePageLayout'

const ACCENT = '#10b981'   // emerald green — growth, go-to-market energy
const ACCENT2 = '#06b6d4'  // cyan

const subServices = [
  {
    icon: Rocket,
    title: 'MVP Development',
    desc: 'A focused, functional first version of your product — built to validate your core value proposition with real users as fast as possible.',
  },
  {
    icon: Layers,
    title: 'SaaS Product Prototypes',
    desc: 'Interactive, investor-ready prototypes that demonstrate your SaaS product\'s flow, UX, and core features before full build.',
  },
  {
    icon: FlaskConical,
    title: 'Product Validation Systems',
    desc: 'Lightweight landing pages, waitlist systems, and feedback loops that test market demand before writing production code.',
  },
  {
    icon: Code2,
    title: 'Early-Stage Product Builds',
    desc: 'Full-stack product development for pre-seed and seed-stage startups who need a working product to raise, acquire, or launch.',
  },
]

const problems = [
  'Founders building the full product before validating whether users actually want it.',
  'Spending 6–12 months in development only to discover a wrong assumption on day one.',
  'Tech co-founder dependency — great idea, no technical person to build it.',
  'Over-engineering too early — building complexity that slows everything down.',
  'No investor-ready demo to raise the first round or close early customers.',
]

const deliverables = [
  'Product scope and feature prioritisation (MoSCoW framework)',
  'User flow and wireframe design',
  'Full-stack MVP development',
  'User authentication and onboarding',
  'Core feature set (scoped to validate your thesis)',
  'Basic admin panel',
  'Deployment on scalable cloud infrastructure',
  'Analytics integration (usage tracking)',
  'Source code ownership — yours from day one',
  '30-day post-launch support',
]

const process = [
  { title: 'Founder Discovery', description: 'We understand your vision, target user, core hypothesis, and the one problem your MVP must prove it can solve.' },
  { title: 'Scope & Prioritisation', description: 'We separate must-have from nice-to-have ruthlessly. An MVP is not a small product — it is the smallest possible test of your biggest assumption.' },
  { title: 'Design & Architecture', description: 'Wireframes, user flows, and system architecture designed for fast iteration — not premature scalability.' },
  { title: 'Rapid Build', description: 'Focused development sprints using modern stack. Weekly demos so you see progress and can course-correct early.' },
  { title: 'Launch & Learn', description: 'We deploy, instrument with analytics, and help you interpret early user behaviour to plan your next iteration.' },
]

const idealFor = [
  'First-time founders', 'Non-technical founders', 'Pre-seed startups',
  'Seed-stage startups', 'Domain experts building SaaS', 'Side project builders',
  'Hackathon winners', 'Angel-funded teams',
]

const stats = [
  { value: '8–12wk', label: 'Typical MVP delivery' },
  { value: '1 thesis', label: 'One core assumption tested' },
  { value: '100%', label: 'Code ownership — yours' },
  { value: '$0', label: 'Licensing fees on your codebase' },
]

const mvpPrinciples = [
  { icon: Target, label: 'One core problem', desc: 'Great MVPs solve exactly one problem brilliantly, not ten problems adequately.' },
  { icon: Clock, label: 'Speed to market', desc: 'The faster you\'re in front of real users, the less money you waste on wrong assumptions.' },
  { icon: FlaskConical, label: 'Validate, then build', desc: 'A validated MVP is worth 100 un-validated products. Build to learn, not to impress.' },
  { icon: GitBranch, label: 'Built to iterate', desc: 'Your MVP architecture should make the next version faster to build, not harder.' },
]

// Animated build timeline widget
const BuildTimeline = () => {
  const weeks = [
    { label: 'Wk 1–2', task: 'Discovery & Design', color: ACCENT },
    { label: 'Wk 3–5', task: 'Core Feature Build', color: ACCENT },
    { label: 'Wk 6–8', task: 'Auth & Onboarding', color: ACCENT2 },
    { label: 'Wk 9–10', task: 'Testing & Polish', color: ACCENT2 },
    { label: 'Wk 11–12', task: 'Launch 🚀', color: '#f59e0b' },
  ]
  return (
    <div className="space-y-3">
      {weeks.map((w, i) => (
        <motion.div key={w.label}
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1 }}
          className="flex items-center gap-4 p-3 rounded-sm"
          style={{ background: `${w.color}08`, border: `1px solid ${w.color}18` }}>
          <span className="font-mono text-xs w-16 flex-shrink-0" style={{ color: w.color }}>{w.label}</span>
          <div className="flex-1 h-1.5 rounded-full" style={{ background: 'rgba(30,30,50,0.8)' }}>
            <motion.div className="h-full rounded-full"
              style={{ background: `linear-gradient(90deg, ${w.color}, ${w.color}80)` }}
              initial={{ width: 0 }}
              whileInView={{ width: '100%' }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 + i * 0.1, duration: 0.8 }} />
          </div>
          <span className="text-xs text-text-secondary font-light w-36 text-right">{w.task}</span>
        </motion.div>
      ))}
    </div>
  )
}

export default function StartupMVPPage() {
  const handleContact = () => { window.location.href = '/#contact' }

  return (
    <ServicePageLayout accentColor={ACCENT} backLabel="Back to Services">

      {/* HERO */}
      <section className="relative py-20 overflow-hidden">
        <motion.div className="absolute -top-40 left-[-150px] w-[700px] h-[700px] rounded-full blur-[150px] pointer-events-none"
          style={{ background: 'rgba(16,185,129,0.06)' }}
          animate={{ scale: [1, 1.1, 1] }} transition={{ duration: 10, repeat: Infinity }} />
        <motion.div className="absolute -bottom-40 right-[-100px] w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none"
          style={{ background: 'rgba(6,182,212,0.05)' }}
          animate={{ scale: [1.1, 1, 1.1] }} transition={{ duration: 9, repeat: Infinity }} />

        {/* Animated particles */}
        {[{ x: 80, y: 15, d: 0 }, { x: 15, y: 30, d: 1.2 }, { x: 90, y: 70, d: 2 }, { x: 40, y: 85, d: 0.6 }].map((p, i) => (
          <motion.div key={i} className="absolute w-1 h-1 rounded-full pointer-events-none"
            style={{ left: `${p.x}%`, top: `${p.y}%`, background: ACCENT }}
            animate={{ opacity: [0, 1, 0], scale: [0, 2, 0] }}
            transition={{ duration: 3, delay: p.d, repeat: Infinity }} />
        ))}

        <div className="container-custom relative z-10">
          <div className="max-w-4xl">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8 text-xs font-mono tracking-widest"
              style={{ borderColor: `${ACCENT}35`, background: `${ACCENT}10`, color: ACCENT }}>
              <Rocket size={12} /> Startup MVP Development
            </motion.div>

            <motion.h1 initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading font-extrabold leading-[0.95] mb-8"
              style={{ fontSize: 'clamp(2.8rem, 6.5vw, 5.5rem)' }}>
              <span className="block text-text-primary">Your Idea.</span>
              <span className="block" style={{ background: `linear-gradient(135deg, #f0f0ff 0%, ${ACCENT} 60%, ${ACCENT2} 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                In Users' Hands.
              </span>
              <span className="block text-text-primary">In 12 Weeks.</span>
            </motion.h1>

            <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
              className="text-text-secondary text-lg font-light leading-relaxed max-w-2xl mb-10">
              We build the minimum viable product that validates your core hypothesis —
              fast enough to test with real users, robust enough to raise on, and
              architected to scale when you're ready.
            </motion.p>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex flex-col sm:flex-row gap-4">
              <button onClick={handleContact}
                className="flex items-center justify-center gap-2 px-8 py-4 text-sm font-heading font-semibold tracking-wider uppercase"
                style={{ background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT2})`, color: '#060608' }}>
                Build My MVP <ArrowRight size={15} />
              </button>
              <button onClick={() => document.getElementById('timeline')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center justify-center gap-2 px-8 py-4 text-sm font-heading font-semibold tracking-wider uppercase transition-all"
                style={{ color: ACCENT, border: `1px solid ${ACCENT}35`, background: 'transparent' }}
                onMouseEnter={e => e.currentTarget.style.background = `${ACCENT}08`}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                See Timeline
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

      {/* MVP PHILOSOPHY */}
      <section className="py-28">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
            <SectionLabel>Our Philosophy</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight" style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}>
              Build Less.<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Learn Faster.</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {mvpPrinciples.map((p, i) => {
              const Icon = p.icon
              return (
                <motion.div key={p.label} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <GlassCard accentColor={ACCENT} className="h-full">
                    <div className="w-10 h-10 rounded-sm flex items-center justify-center mb-5"
                      style={{ background: `${ACCENT}12`, border: `1px solid ${ACCENT}28` }}>
                      <Icon size={18} style={{ color: ACCENT }} />
                    </div>
                    <h4 className="font-heading font-bold text-lg text-text-primary mb-2">{p.label}</h4>
                    <p className="text-text-secondary text-sm leading-relaxed font-light">{p.desc}</p>
                  </GlassCard>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* SUB-SERVICES */}
      <section id="sub-services" className="py-20" style={{ background: 'rgba(9,9,15,0.6)' }}>
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
            <SectionLabel>What We Build</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight" style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}>
              Four Build Types.<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>One Goal: Launch.</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-5">
            {subServices.map((s, i) => {
              const Icon = s.icon
              return (
                <motion.div key={s.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <GlassCard accentColor={ACCENT} className="group cursor-default">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-sm flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                        style={{ background: `${ACCENT}12`, border: `1px solid ${ACCENT}28` }}>
                        <Icon size={22} style={{ color: ACCENT }} />
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-xl text-text-primary mb-2">{s.title}</h3>
                        <p className="text-text-secondary text-sm leading-relaxed font-light">{s.desc}</p>
                      </div>
                    </div>
                    <div className="mt-5 h-px w-0 group-hover:w-full transition-all duration-700" style={{ background: `linear-gradient(90deg, ${ACCENT}, transparent)` }} />
                  </GlassCard>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* PROBLEM */}
      <section className="py-28">
        <div className="container-custom grid lg:grid-cols-2 gap-16 items-start">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
            <SectionLabel>Why Founders Fail Before Launch</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Building Too Much,<br /><span style={{ color: '#ff6b6b' }}>Too Early.</span>
            </h2>
            <p className="text-text-secondary font-light leading-relaxed mb-8">
              The most expensive mistakes in startups happen before a single user touches the product.
              Months spent building features nobody asked for, on assumptions that were never validated,
              with a technical stack chosen for the wrong reasons.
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
              <div className="flex items-center gap-3 mb-5">
                <Lightbulb size={18} style={{ color: ACCENT }} />
                <span className="font-mono text-xs tracking-widest" style={{ color: ACCENT }}>THE RIGHT APPROACH</span>
              </div>
              <p className="text-text-secondary text-sm leading-relaxed font-light mb-6">
                An MVP is not a simple version of your product. It is the fastest possible way to
                answer the most important question: do real users have this problem and will they
                pay to solve it? We help you design that experiment and execute it.
              </p>
              <div className="space-y-3">
                {['Scope limited to core hypothesis', 'Real user testing from week 8', 'Built to iterate — not rebuild', 'Investor demo ready at launch'].map(item => (
                  <div key={item} className="flex items-center gap-2">
                    <CheckCircle2 size={14} style={{ color: ACCENT }} />
                    <span className="text-sm text-text-secondary font-light">{item}</span>
                  </div>
                ))}
              </div>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* TIMELINE + DELIVERABLES */}
      <section id="timeline" className="py-20" style={{ background: 'rgba(9,9,15,0.6)' }}>
        <div className="container-custom grid lg:grid-cols-2 gap-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <SectionLabel>Build Timeline</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight mb-8" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}>
              12 Weeks from<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Idea to Launch.</span>
            </h2>
            <BuildTimeline />
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <SectionLabel>What's Included</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight mb-8" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}>
              Everything to<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Ship and Validate.</span>
            </h2>
            <ul className="space-y-4">{deliverables.map(d => <DeliverableItem key={d} text={d} accent={ACCENT} />)}</ul>
          </motion.div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="py-28">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
            <SectionLabel>Our Process</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Idea to Product.<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>No Detours.</span>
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
      <section className="py-20" style={{ background: 'rgba(9,9,15,0.6)' }}>
        <div className="container-custom text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <SectionLabel>Ideal For</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>For Founders Who Need to Move Fast.</h2>
            <p className="text-text-secondary font-light max-w-xl mx-auto mb-10">Whether you're pre-idea-validation or post-funding and need your first product — we build the version that matters most.</p>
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
              <Rocket size={28} style={{ color: ACCENT }} />
            </div>
            <h2 className="font-heading font-extrabold leading-tight mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              Stop Planning.<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff 0%, ${ACCENT} 50%, ${ACCENT2} 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Start Shipping.</span>
            </h2>
            <p className="text-text-secondary text-lg font-light max-w-xl mx-auto mb-10">Your idea deserves a working product, real user feedback, and the momentum that only launch day creates. Let's build it.</p>
            <button onClick={handleContact}
              className="inline-flex items-center gap-2 px-10 py-5 text-sm font-heading font-semibold tracking-wider uppercase"
              style={{ background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT2})`, color: '#060608' }}>
              Build My MVP <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>
      </section>
    </ServicePageLayout>
  )
}
