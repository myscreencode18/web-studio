/**
 * WebDevelopmentPage.jsx
 * ─────────────────────────────────────────────────────────────────
 * Service page: Digital Presence & Web Development
 * Drop into: client/src/pages/services/WebDevelopmentPage.jsx
 *
 * Route: /services/web-development
 * ─────────────────────────────────────────────────────────────────
 */

import { motion } from 'framer-motion'
import {
  Globe, Layout, User, AppWindow, Gauge,
  AlertTriangle, Lightbulb, ArrowRight, Star, Zap,
  Smartphone, Search, Mail, Shield, Code2, TrendingUp,
} from 'lucide-react'
import ServicePageLayout, {
  SectionLabel, GlassCard, DeliverableItem, ProcessStep, IdealTag,
} from '@/components/service/ServicePageLayout'

// ── Data ──────────────────────────────────────────────────────────

const ACCENT = '#00e5ff'

const subServices = [
  {
    icon: Layout,
    title: 'Professional Portfolio Websites',
    slug: 'professional-portfolios',
    desc: 'Showcase your work, skills, and achievements through a precision-crafted personal site.',
  },
  {
    icon: Globe,
    title: 'Business Websites',
    slug: 'business-websites',
    desc: 'Authority-first business sites designed to convert visitors into qualified leads.',
  },
  {
    icon: User,
    title: 'Personal Branding Platforms',
    slug: 'personal-branding',
    desc: 'Own your narrative online. A platform that positions you as a leader in your space.',
  },
  {
    icon: AppWindow,
    title: 'Custom Web Applications',
    slug: 'web-applications',
    desc: 'Purpose-built web apps that solve specific problems with clean UX and robust architecture.',
  },
  {
    icon: Gauge,
    title: 'Performance Optimization',
    slug: 'performance-optimization',
    desc: 'Speed audits, Core Web Vitals improvements, and modern UI overhauls for existing platforms.',
  },
]

const problems = [
  'Outdated or templated sites that undermine professional credibility.',
  'Slow load times that drive visitors away before they engage.',
  'No clear messaging — visitors leave without understanding your value.',
  'Generic design that fails to differentiate you in a crowded market.',
  'Sites that look broken on mobile, losing over half your audience.',
]

const deliverables = [
  'Custom design tailored to your brand identity',
  'Mobile-first, fully responsive layout',
  'Strategic copywriting framework & narrative structure',
  'SEO foundation — metadata, schema, sitemaps',
  'Contact forms, booking, and lead capture integration',
  'Performance optimization (Core Web Vitals)',
  'CMS integration for self-managed content',
  '30-day post-launch support',
]

const process = [
  { title: 'Discovery & Brand Audit', description: 'We analyze your market, competition, and positioning goals before anything visual happens.' },
  { title: 'Design & Architecture', description: 'Wireframes, design system, and component planning — reviewed with you before development begins.' },
  { title: 'Development', description: 'Built with modern React or Next.js stack. Performance, accessibility, and scalability are non-negotiable.' },
  { title: 'Review & Refinement', description: 'Two structured revision rounds to ensure every detail is precise and aligned to your goals.' },
  { title: 'Launch & Optimization', description: 'Deployment, analytics setup, search console integration, and post-launch performance review.' },
]

const idealFor = [
  'Designers & Creatives', 'Software Engineers', 'Consultants',
  'Founders & Entrepreneurs', 'Career Changers', 'Agencies',
  'Academics & Researchers', 'Product Managers',
]

const techStack = ['React', 'Next.js', 'Tailwind CSS', 'Framer Motion', 'Vercel', 'Sanity CMS', 'MongoDB']

const stats = [
  { value: '3×', label: 'Avg. increase in inbound inquiries' },
  { value: '<1.2s', label: 'Target load time' },
  { value: '100%', label: 'Mobile responsive' },
  { value: '30d', label: 'Post-launch support' },
]

// ── Component ─────────────────────────────────────────────────────

export default function WebDevelopmentPage() {
  const handleContact = () => { window.location.href = '/#contact' }

  return (
    <ServicePageLayout accentColor={ACCENT} backLabel="Back to Services">

      {/* ── HERO ─────────────────────────────────────── */}
      <section className="relative py-20 overflow-hidden">
        {/* Background orbs */}
        <motion.div
          className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full blur-[140px] pointer-events-none"
          style={{ background: 'rgba(0,229,255,0.06)' }}
          animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.7, 0.4] }}
          transition={{ duration: 8, repeat: Infinity }}
        />
        <motion.div
          className="absolute top-20 -right-60 w-[500px] h-[500px] rounded-full blur-[140px] pointer-events-none"
          style={{ background: 'rgba(79,70,229,0.08)' }}
          animate={{ scale: [1.1, 1, 1.1] }}
          transition={{ duration: 10, repeat: Infinity }}
        />

        <div className="container-custom relative z-10">
          <div className="max-w-4xl">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8 text-xs font-mono tracking-widest"
              style={{ borderColor: `${ACCENT}30`, background: `${ACCENT}08`, color: ACCENT }}
            >
              <Globe size={12} />
              Digital Presence & Web Development
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading font-extrabold leading-[0.95] mb-8"
              style={{ fontSize: 'clamp(3rem, 7vw, 6.5rem)' }}
            >
              <span className="block text-text-primary">Your Digital</span>
              <span
                className="block"
                style={{
                  background: `linear-gradient(135deg, #f0f0ff 0%, ${ACCENT} 60%, #4f46e5 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Presence Is
              </span>
              <span className="block text-text-primary">Your First Impression.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="text-text-secondary text-lg lg:text-xl font-light leading-relaxed max-w-2xl mb-10"
            >
              A high-impact digital platform designed to showcase your expertise, establish
              authority, and convert visitors into opportunities — built with precision from
              the first pixel to the final deployment.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-4"
            >
              <button
                onClick={handleContact}
                className="flex items-center justify-center gap-2 px-8 py-4 text-sm font-heading font-semibold tracking-wider uppercase transition-all duration-300"
                style={{
                  background: `linear-gradient(135deg, #4f46e5, #00b8d4)`,
                  color: '#ffffff',
                  border: '1px solid rgba(0,229,255,0.3)',
                }}
              >
                Start a Project <ArrowRight size={15} />
              </button>
              <button
                onClick={() => document.getElementById('sub-services')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center justify-center gap-2 px-8 py-4 text-sm font-heading font-semibold tracking-wider uppercase transition-all duration-300"
                style={{ color: ACCENT, border: `1px solid ${ACCENT}35`, background: 'transparent' }}
                onMouseEnter={e => e.currentTarget.style.background = `${ACCENT}08`}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                View Services
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────── */}
      <section className="py-12 border-y" style={{ borderColor: 'rgba(30,30,50,0.6)' }}>
        <div className="container-custom grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="text-center"
            >
              <div
                className="font-heading font-extrabold text-3xl mb-1"
                style={{
                  background: `linear-gradient(135deg, ${ACCENT}, #7c3aed)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  filter: 'drop-shadow(0 0 16px rgba(0,229,255,0.25))',
                }}
              >
                {s.value}
              </div>
              <div className="text-xs font-mono text-text-muted tracking-wider">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── SUB-SERVICES ──────────────────────────────── */}
      <section id="sub-services" className="py-28">
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <SectionLabel>What We Build</SectionLabel>
            <h2
              className="font-heading font-extrabold leading-tight mb-4"
              style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}
            >
              Five Specialisations.<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                One Unified Approach.
              </span>
            </h2>
            <p className="text-text-secondary font-light max-w-xl mb-14">
              Each service area has distinct deliverables and intent — but all share the same
              commitment to performance, strategy, and design excellence.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {subServices.map((s, i) => {
              const Icon = s.icon
              return (
                <motion.div
                  key={s.slug}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                >
                  <GlassCard accentColor={ACCENT} className="h-full group cursor-default">
                    <div className="flex items-start justify-between mb-5">
                      <div
                        className="w-11 h-11 rounded-sm flex items-center justify-center transition-transform duration-300 group-hover:scale-110"
                        style={{ background: `${ACCENT}12`, border: `1px solid ${ACCENT}28` }}
                      >
                        <Icon size={20} style={{ color: ACCENT }} />
                      </div>
                      <span className="font-mono text-xs text-text-muted">0{i + 1}</span>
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

      {/* ── PROBLEM ───────────────────────────────────── */}
      <section className="py-20" style={{ background: 'rgba(9,9,15,0.6)' }}>
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <SectionLabel>The Problem</SectionLabel>
              <h2 className="font-heading font-extrabold leading-tight mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
                Most Digital Presences<br />
                <span style={{ color: '#ff6b6b' }}>Underperform.</span>
              </h2>
              <p className="text-text-secondary font-light leading-relaxed mb-8">
                In a world where your online presence is often the first — and sometimes only —
                interaction a potential client or employer has with you, an average website is
                not neutral. It actively costs you opportunities.
              </p>
              <ul className="space-y-3">
                {problems.map((p, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-start gap-3"
                  >
                    <AlertTriangle size={15} className="mt-0.5 flex-shrink-0" style={{ color: '#ff6b6b' }} />
                    <span className="text-sm text-text-secondary font-light">{p}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }}>
              <GlassCard accentColor={ACCENT}>
                <div className="flex items-center gap-3 mb-6">
                  <Lightbulb size={18} style={{ color: ACCENT }} />
                  <span className="font-mono text-xs tracking-widest" style={{ color: ACCENT }}>THE SOLUTION</span>
                </div>
                <h3 className="font-heading font-bold text-2xl text-text-primary mb-4">
                  We Build Systems,<br />Not Just Websites.
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed font-light mb-6">
                  Every platform we build starts with strategy. We design modern digital platforms
                  that combine strategic storytelling, refined design, and technical performance to
                  create a powerful, durable professional presence.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  {['Strategy-first approach', 'Performance engineered', 'Conversion optimized', 'Built to scale'].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: ACCENT }} />
                      <span className="text-xs text-text-secondary">{item}</span>
                    </div>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── DELIVERABLES ──────────────────────────────── */}
      <section className="py-28">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
              <SectionLabel>What's Included</SectionLabel>
              <h2 className="font-heading font-extrabold leading-tight mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
                Everything You Need<br />
                <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  From Day One.
                </span>
              </h2>
              <p className="text-text-secondary font-light leading-relaxed mb-8">
                Our engagements are comprehensive. You receive a complete, launch-ready system —
                not a wireframe to hand off to someone else.
              </p>
              <ul className="space-y-4">
                {deliverables.map((d) => (
                  <DeliverableItem key={d} text={d} accent={ACCENT} />
                ))}
              </ul>
            </motion.div>

            {/* Tech stack */}
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <GlassCard accentColor={ACCENT} className="mb-5">
                <p className="font-mono text-xs tracking-[0.25em] text-text-muted uppercase mb-5">Technology Stack</p>
                <div className="flex flex-wrap gap-2">
                  {techStack.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1.5 text-xs font-mono rounded-sm"
                      style={{ background: `${ACCENT}10`, border: `1px solid ${ACCENT}22`, color: ACCENT }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </GlassCard>

              <GlassCard accentColor={ACCENT}>
                <div className="flex items-center gap-3 mb-4">
                  <Star size={16} style={{ color: ACCENT }} />
                  <span className="font-mono text-xs tracking-widest text-text-muted uppercase">Case Highlight</span>
                </div>
                <p className="text-text-secondary text-sm leading-relaxed font-light">
                  A senior technology consultant came to us with a LinkedIn profile and no web presence.
                  We built a premium portfolio platform with case studies and speaking history.
                  Within 30 days of launch, they received{' '}
                  <span className="text-text-primary font-medium">three inbound consulting inquiries</span>{' '}
                  — more than in the previous six months combined.
                </p>
              </GlassCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── PROCESS ───────────────────────────────────── */}
      <section className="py-20" style={{ background: 'rgba(9,9,15,0.6)' }}>
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
            <SectionLabel>Our Process</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Five Steps.<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Zero Surprises.
              </span>
            </h2>
          </motion.div>
          <div className="max-w-xl">
            {process.map((step, i) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.12 }}
              >
                <ProcessStep
                  number={i + 1}
                  title={step.title}
                  description={step.description}
                  accent={ACCENT}
                  isLast={i === process.length - 1}
                />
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
            <h2 className="font-heading font-extrabold leading-tight mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Built for Professionals<br />Who Take Their Digital Presence Seriously.
            </h2>
            <p className="text-text-secondary font-light max-w-xl mx-auto mb-10">
              Whether you're establishing a brand from scratch or overhauling an outdated presence,
              this service is for people who understand that a website is an investment, not a cost.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              {idealFor.map((label) => (
                <IdealTag key={label} label={label} accent={ACCENT} />
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── FINAL CTA ─────────────────────────────────── */}
      <section className="py-28 mb-20 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: 'radial-gradient(ellipse at center, rgba(0,229,255,0.05) 0%, transparent 70%)' }} />
        <div className="container-custom text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="w-16 h-16 rounded-sm mx-auto flex items-center justify-center mb-8" style={{ background: `${ACCENT}12`, border: `1px solid ${ACCENT}30` }}>
              <TrendingUp size={28} style={{ color: ACCENT }} />
            </div>
            <h2 className="font-heading font-extrabold leading-tight mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              Build Your<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff 0%, ${ACCENT} 50%, #4f46e5 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Digital Presence.
              </span>
            </h2>
            <p className="text-text-secondary text-lg font-light max-w-xl mx-auto mb-10">
              Let's create a platform that represents your work and ambitions with the clarity
              and authority your expertise deserves.
            </p>
            <button
              onClick={handleContact}
              className="inline-flex items-center gap-2 px-10 py-5 text-sm font-heading font-semibold tracking-wider uppercase transition-all duration-300"
              style={{ background: 'linear-gradient(135deg, #4f46e5, #00b8d4)', color: '#ffffff', border: '1px solid rgba(0,229,255,0.3)' }}
            >
              Start a Project <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>
      </section>

    </ServicePageLayout>
  )
}
