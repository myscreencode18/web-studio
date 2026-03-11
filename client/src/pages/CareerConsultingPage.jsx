/**
 * CareerConsultingPage.jsx
 * ─────────────────────────────────────────────────────────────────
 * Service page: Career & Education Consulting
 * Drop into: client/src/pages/services/CareerConsultingPage.jsx
 *
 * Route: /services/career-consulting
 * ─────────────────────────────────────────────────────────────────
 */

import { motion } from 'framer-motion'
import {
  Briefcase, Map, FileText, Linkedin, Search, Target,
  AlertTriangle, ArrowRight, TrendingUp, Users, CheckCircle,
  BarChart2, BookOpen, Award,
} from 'lucide-react'
import ServicePageLayout, {
  SectionLabel, GlassCard, DeliverableItem, ProcessStep, IdealTag,
} from '@/components/service/ServicePageLayout'

// ── Data ──────────────────────────────────────────────────────────

const ACCENT = '#7c3aed'

const subServices = [
  {
    icon: Map,
    title: 'Strategic Career Roadmaps',
    desc: 'A structured 6–12 month action plan aligned to your target industry, role level, and growth ambitions.',
  },
  {
    icon: FileText,
    title: 'ATS-Optimized Resumes',
    desc: 'Resumes engineered to pass automated screening systems and impress human reviewers simultaneously.',
  },
  {
    icon: Linkedin,
    title: 'Professional Profile Optimization',
    desc: 'LinkedIn and portfolio profiles rebuilt to attract the right opportunities and rank in recruiter searches.',
  },
  {
    icon: Search,
    title: 'Job Portal & Application Strategy',
    desc: 'A systematic approach to job searching — targeting the right roles, platforms, and outreach sequences.',
  },
]

const problems = [
  'Strong professionals losing opportunities to weaker candidates with better positioning.',
  'Resumes rejected by ATS software before a human ever sees them.',
  'LinkedIn profiles that attract no recruiter attention despite real expertise.',
  'Applying to hundreds of roles with no clear strategy — scattered effort, low results.',
  'No understanding of how modern hiring pipelines actually evaluate candidates.',
]

const deliverables = [
  'Personalised career positioning strategy document',
  'ATS-tested resume (2 targeted versions)',
  'LinkedIn profile rewrite with keyword optimisation',
  'Industry-specific cover letter framework',
  'Target company and role shortlist',
  'Application tracking system setup',
  'Interview preparation guide tailored to your field',
  '60-day follow-up check-in',
]

const process = [
  { title: 'Career Audit', description: 'Deep review of your current profile, experience, skills, and target role. We identify positioning gaps before making a single recommendation.' },
  { title: 'Strategy Design', description: 'We build a custom roadmap: target roles, companies, platforms, timelines, and messaging framework — tailored to how modern hiring actually works.' },
  { title: 'Document Crafting', description: 'Resume, LinkedIn, cover letter framework, and professional narrative are written with ATS logic and human psychology in mind.' },
  { title: 'Application Launch', description: 'You begin executing with a clear system: which roles, which platforms, which order, and how to track it all.' },
  { title: 'Optimisation & Review', description: 'We review whats working at the 30-day mark and adjust your positioning, targeting, or messaging based on real-world feedback.' },
]

const idealFor = [
  'Mid-career professionals', 'Recent graduates', 'Industry switchers',
  'Returning professionals', 'Expats & international candidates',
  'Tech professionals', 'MBA graduates', 'Executive job seekers',
]

const outcomes = [
  { value: '3×', label: 'More recruiter profile views' },
  { value: '6wks', label: 'Avg. time to first interview' },
  { value: '87%', label: 'ATS pass rate on optimized resumes' },
  { value: '2×', label: 'Interview callback improvement' },
]

// ── Component ─────────────────────────────────────────────────────

export default function CareerConsultingPage() {
  const handleContact = () => { window.location.href = '/#contact' }

  return (
    <ServicePageLayout accentColor={ACCENT} backLabel="Back to Services">

      {/* ── HERO ─────────────────────────────────────── */}
      <section className="relative py-20 overflow-hidden">
        <motion.div
          className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full blur-[140px] pointer-events-none"
          style={{ background: 'rgba(124,58,237,0.06)' }}
          animate={{ scale: [1, 1.12, 1] }}
          transition={{ duration: 9, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 left-[-200px] w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none"
          style={{ background: 'rgba(79,70,229,0.05)' }}
          animate={{ scale: [1.1, 1, 1.1] }}
          transition={{ duration: 11, repeat: Infinity }}
        />

        <div className="container-custom relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8 text-xs font-mono tracking-widest"
              style={{ borderColor: `${ACCENT}35`, background: `${ACCENT}10`, color: ACCENT }}
            >
              <Briefcase size={12} />
              Career & Education Consulting
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading font-extrabold leading-[0.95] mb-8"
              style={{ fontSize: 'clamp(3rem, 7vw, 6.5rem)' }}
            >
              <span className="block text-text-primary">Your Career</span>
              <span
                className="block"
                style={{
                  background: `linear-gradient(135deg, #f0f0ff 0%, ${ACCENT} 60%, #00e5ff 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                Needs Strategy,
              </span>
              <span className="block text-text-primary">Not Just Effort.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="text-text-secondary text-lg lg:text-xl font-light leading-relaxed max-w-2xl mb-10"
            >
              Strategic career positioning for professionals who are serious about the next step.
              We transform your professional profile from a passive document into an
              opportunity-generating asset.
            </motion.p>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleContact}
                className="flex items-center justify-center gap-2 px-8 py-4 text-sm font-heading font-semibold tracking-wider uppercase transition-all duration-300"
                style={{ background: `linear-gradient(135deg, ${ACCENT}, #4f46e5)`, color: '#ffffff', border: `1px solid ${ACCENT}50` }}
              >
                Start Consulting <ArrowRight size={15} />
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

      {/* ── OUTCOME STATS ─────────────────────────────── */}
      <section className="py-12 border-y" style={{ borderColor: 'rgba(30,30,50,0.6)' }}>
        <div className="container-custom grid grid-cols-2 md:grid-cols-4 gap-6">
          {outcomes.map((s, i) => (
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
                  background: `linear-gradient(135deg, ${ACCENT}, #00e5ff)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  filter: `drop-shadow(0 0 16px ${ACCENT}40)`,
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
            <SectionLabel>Service Areas</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}>
              Four Disciplines.<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                One Career Goal.
              </span>
            </h2>
            <p className="text-text-secondary font-light max-w-xl mb-14">
              Each component is engineered to work together — positioning, visibility, strategy,
              and execution that compounds over time.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-5">
            {subServices.map((s, i) => {
              const Icon = s.icon
              return (
                <motion.div
                  key={s.title}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.6 }}
                >
                  <GlassCard accentColor={ACCENT} className="h-full group cursor-default">
                    <div className="flex items-start gap-4">
                      <div
                        className="w-12 h-12 rounded-sm flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                        style={{ background: `${ACCENT}12`, border: `1px solid ${ACCENT}28` }}
                      >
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

      {/* ── PROBLEM / SOLUTION ────────────────────────── */}
      <section className="py-20" style={{ background: 'rgba(9,9,15,0.6)' }}>
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
              <SectionLabel>The Reality</SectionLabel>
              <h2 className="font-heading font-extrabold leading-tight mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
                Qualifications Alone<br />
                <span style={{ color: '#ff6b6b' }}>Don't Get You Hired.</span>
              </h2>
              <p className="text-text-secondary font-light leading-relaxed mb-8">
                Modern hiring is a system. Resumes pass through automated filters before a human
                ever reads them. LinkedIn rankings determine recruiter visibility. Personal brand
                determines who gets considered. Working harder without the right positioning is
                invisible effort.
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

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }} className="space-y-5">
              <GlassCard accentColor={ACCENT}>
                <div className="flex items-center gap-3 mb-5">
                  <Target size={18} style={{ color: ACCENT }} />
                  <span className="font-mono text-xs tracking-widest" style={{ color: ACCENT }}>OUR APPROACH</span>
                </div>
                <p className="text-text-secondary text-sm leading-relaxed font-light">
                  We don't just polish your resume. We engineer your entire professional narrative —
                  from how your LinkedIn profile ranks in recruiter searches, to how your resume
                  is parsed by ATS systems, to how your story reads when a hiring manager reviews
                  your application.
                </p>
              </GlassCard>

              <GlassCard accentColor={ACCENT}>
                <div className="flex items-center gap-3 mb-4">
                  <Award size={16} style={{ color: ACCENT }} />
                  <span className="font-mono text-xs tracking-widest text-text-muted uppercase">Client Case</span>
                </div>
                <p className="text-text-secondary text-sm leading-relaxed font-light">
                  A C-level executive transitioning from finance to tech came to us with a strong
                  background but misaligned positioning. After a full profile rebuild and
                  strategy session,{' '}
                  <span className="text-text-primary font-medium">
                    they secured three executive interviews within 6 weeks
                  </span>{' '}
                  — none of which came through job boards.
                </p>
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
                Complete Positioning<br />
                <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  From Profile to Pipeline.
                </span>
              </h2>
              <p className="text-text-secondary font-light leading-relaxed mb-8">
                Every deliverable is custom-crafted for your specific role, industry, and
                career stage — not templated, not generic.
              </p>
              <ul className="space-y-4">
                {deliverables.map((d) => (
                  <DeliverableItem key={d} text={d} accent={ACCENT} />
                ))}
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <GlassCard accentColor={ACCENT} className="mb-5">
                <p className="font-mono text-xs tracking-[0.25em] text-text-muted uppercase mb-5">Tools We Leverage</p>
                <div className="flex flex-wrap gap-2">
                  {['ATS Scanners', 'LinkedIn Analytics', 'Job Market Data', 'Industry Reports', 'Recruiter Insights', 'Keyword Research'].map((t) => (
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
                <p className="font-mono text-xs tracking-[0.25em] text-text-muted uppercase mb-4">Typical Timeline</p>
                <div className="space-y-3">
                  {[
                    { week: 'Week 1', task: 'Career audit & strategy design' },
                    { week: 'Week 2', task: 'Resume & LinkedIn rewrite' },
                    { week: 'Week 3', task: 'Review, refinement & launch' },
                    { week: 'Week 4+', task: 'Active application support' },
                  ].map(({ week, task }) => (
                    <div key={week} className="flex items-center gap-3">
                      <span className="font-mono text-xs w-16 flex-shrink-0" style={{ color: ACCENT }}>{week}</span>
                      <span className="text-sm text-text-secondary font-light">{task}</span>
                    </div>
                  ))}
                </div>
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
              Structured Support,<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Measurable Progress.
              </span>
            </h2>
          </motion.div>
          <div className="max-w-xl">
            {process.map((step, i) => (
              <motion.div key={step.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}>
                <ProcessStep number={i + 1} title={step.title} description={step.description} accent={ACCENT} isLast={i === process.length - 1} />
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
              For Professionals Ready<br />to Take Career Control.
            </h2>
            <p className="text-text-secondary font-light max-w-xl mx-auto mb-10">
              Whether you're actively searching or strategically preparing for a transition,
              this service is for professionals who want a system — not just a document.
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
        <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse at center, ${ACCENT}08 0%, transparent 70%)` }} />
        <div className="container-custom text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="w-16 h-16 rounded-sm mx-auto flex items-center justify-center mb-8" style={{ background: `${ACCENT}12`, border: `1px solid ${ACCENT}30` }}>
              <TrendingUp size={28} style={{ color: ACCENT }} />
            </div>
            <h2 className="font-heading font-extrabold leading-tight mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              Transform Your<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff 0%, ${ACCENT} 50%, #00e5ff 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Career Trajectory.
              </span>
            </h2>
            <p className="text-text-secondary text-lg font-light max-w-xl mx-auto mb-10">
              Let's build a professional profile that doesn't just get noticed — it gets
              the right opportunities moving toward you.
            </p>
            <button
              onClick={handleContact}
              className="inline-flex items-center gap-2 px-10 py-5 text-sm font-heading font-semibold tracking-wider uppercase transition-all duration-300"
              style={{ background: `linear-gradient(135deg, ${ACCENT}, #4f46e5)`, color: '#ffffff', border: `1px solid ${ACCENT}50` }}
            >
              Start Consulting <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>
      </section>

    </ServicePageLayout>
  )
}
