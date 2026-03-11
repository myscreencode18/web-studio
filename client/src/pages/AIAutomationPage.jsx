/**
 * AIAutomationPage.jsx
 * ─────────────────────────────────────────────────────────────────
 * Service page: AI Enablement & Automation
 * Drop into: client/src/pages/services/AIAutomationPage.jsx
 *
 * Route: /services/ai-automation
 * ─────────────────────────────────────────────────────────────────
 */

import { motion } from 'framer-motion'
import {
  Bot, Workflow, Brain, MessageSquare, Users, BarChart3,
  AlertTriangle, Lightbulb, ArrowRight, Zap, Cpu,
  Network, RefreshCw, Timer, TrendingUp,
} from 'lucide-react'
import ServicePageLayout, {
  SectionLabel, GlassCard, DeliverableItem, ProcessStep, IdealTag,
} from '@/components/service/ServicePageLayout'

// ── Data ──────────────────────────────────────────────────────────

const ACCENT = '#4f46e5'
const ACCENT2 = '#00e5ff'

const subServices = [
  {
    icon: Workflow,
    title: 'Personal AI Productivity Workflows',
    desc: 'Custom AI-assisted systems that eliminate repetitive tasks from your daily workflow, giving back hours every week.',
  },
  {
    icon: RefreshCw,
    title: 'Business Process Automation',
    desc: 'End-to-end automation of manual business operations — data entry, reporting, communications, and approvals.',
  },
  {
    icon: Brain,
    title: 'AI Agents & Intelligent Assistants',
    desc: 'Autonomous AI agents that monitor, decide, and act on your behalf across tools and platforms.',
  },
  {
    icon: MessageSquare,
    title: 'AI Chatbots for Customer Interaction',
    desc: 'Intelligent conversational systems that handle inquiries, qualify leads, and support customers 24/7.',
  },
  {
    icon: Users,
    title: 'Team AI Training & Implementation',
    desc: 'Structured upskilling programs that equip your team to adopt, use, and scale AI tools effectively.',
  },
  {
    icon: BarChart3,
    title: 'Data Dashboards & Operational Insights',
    desc: 'Custom dashboards that aggregate data from multiple tools into unified, real-time operational intelligence.',
  },
]

const problems = [
  'Valuable hours lost to repetitive, manual tasks that could be automated.',
  'Data scattered across 5–10 different tools with no unified view.',
  'Slow customer response times due to insufficient support capacity.',
  'Teams adopting AI tools without strategy — getting minimal results.',
  'No visibility into how business operations actually perform day-to-day.',
]

const deliverables = [
  'Workflow audit & automation opportunity mapping',
  'Custom AI agent or chatbot (fully tested)',
  'Process automation setup across your existing tool stack',
  'Integration with CRM, email, databases, and APIs',
  'Data dashboard or operational reporting system',
  'Team training materials and implementation guide',
  'Documentation for every automation built',
  '60-day monitoring and optimisation period',
]

const process = [
  { title: 'Operations Audit', description: 'We map your current workflows, identify time-draining manual processes, and rank automation opportunities by ROI and complexity.' },
  { title: 'Solution Architecture', description: 'Design the right AI or automation system for the problem — whether thats an agent, a chatbot, a workflow integration, or a full pipeline.' },
  { title: 'Build & Integrate', description: 'We build, test, and integrate the system into your existing environment. No rip-and-replace — we work with what you have.' },
  { title: 'Team Enablement', description: 'Your team receives training, documentation, and support to operate the system confidently from day one.' },
  { title: 'Monitor & Optimise', description: 'We track performance for 60 days post-launch. Systems are adjusted based on real operational data — not assumptions.' },
]

const idealFor = [
  'Small businesses', 'Startups', 'Marketing agencies',
  'Operations teams', 'Solopreneurs', 'E-commerce brands',
  'Professional service firms', 'HR & recruitment',
]

const stats = [
  { value: '40%', label: 'Avg. productivity gain' },
  { value: '80%', label: 'Of repetitive tasks eliminated' },
  { value: '24/7', label: 'Automated customer response' },
  { value: '60d', label: 'Post-launch monitoring' },
]

const aiStack = [
  'OpenAI GPT-4', 'LangChain', 'LlamaIndex', 'Zapier', 'Make.com',
  'Hugging Face', 'Pinecone', 'Anthropic Claude', 'Python', 'Node.js',
]

// ── Floating circuit particle ──────────────────────────────────────
const Particle = ({ x, y, delay }) => (
  <motion.div
    className="absolute w-0.5 h-0.5 rounded-full pointer-events-none"
    style={{ left: `${x}%`, top: `${y}%`, background: ACCENT }}
    animate={{ opacity: [0, 1, 0], scale: [0, 1.5, 0] }}
    transition={{ duration: 4, delay, repeat: Infinity, ease: 'easeInOut' }}
  />
)

const particles = [
  { x: 10, y: 20, delay: 0 }, { x: 88, y: 15, delay: 0.9 },
  { x: 75, y: 80, delay: 1.8 }, { x: 20, y: 75, delay: 2.7 },
  { x: 55, y: 10, delay: 0.5 }, { x: 92, y: 60, delay: 3.2 },
]

// ── Component ─────────────────────────────────────────────────────

export default function AIAutomationPage() {
  const handleContact = () => { window.location.href = '/#contact' }

  return (
    <ServicePageLayout accentColor={ACCENT} backLabel="Back to Services">

      {/* ── HERO ─────────────────────────────────────── */}
      <section className="relative py-20 overflow-hidden">
        {particles.map((p, i) => <Particle key={i} {...p} />)}
        <motion.div
          className="absolute -top-20 left-[-200px] w-[700px] h-[700px] rounded-full blur-[150px] pointer-events-none"
          style={{ background: 'rgba(79,70,229,0.07)' }}
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-0 -right-40 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none"
          style={{ background: 'rgba(0,229,255,0.05)' }}
          animate={{ scale: [1.1, 1, 1.1] }}
          transition={{ duration: 8, repeat: Infinity }}
        />

        <div className="container-custom relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8 text-xs font-mono tracking-widest"
              style={{ borderColor: `${ACCENT}40`, background: `${ACCENT}12`, color: ACCENT2 }}
            >
              <Bot size={12} style={{ color: ACCENT2 }} />
              AI Enablement & Automation
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 36 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="font-heading font-extrabold leading-[0.95] mb-8"
              style={{ fontSize: 'clamp(3rem, 7vw, 6.5rem)' }}
            >
              <span className="block text-text-primary">Stop Doing</span>
              <span
                className="block"
                style={{
                  background: `linear-gradient(135deg, #f0f0ff 0%, ${ACCENT2} 40%, ${ACCENT} 100%)`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                }}
              >
                What AI Can
              </span>
              <span className="block text-text-primary">Do For You.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.7 }}
              className="text-text-secondary text-lg lg:text-xl font-light leading-relaxed max-w-2xl mb-10"
            >
              Practical AI implementation that solves real operational problems. We build
              intelligent systems that eliminate manual work, accelerate decisions, and
              scale your capacity without scaling your headcount.
            </motion.p>

            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleContact}
                className="flex items-center justify-center gap-2 px-8 py-4 text-sm font-heading font-semibold tracking-wider uppercase transition-all duration-300"
                style={{ background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT2}80)`, color: '#ffffff', border: `1px solid ${ACCENT2}30` }}
              >
                Start Automating <ArrowRight size={15} />
              </button>
              <button
                onClick={() => document.getElementById('sub-services')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center justify-center gap-2 px-8 py-4 text-sm font-heading font-semibold tracking-wider uppercase transition-all duration-300"
                style={{ color: ACCENT2, border: `1px solid ${ACCENT2}35`, background: 'transparent' }}
                onMouseEnter={e => e.currentTarget.style.background = `${ACCENT2}08`}
                onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
              >
                Explore Solutions
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── STATS ─────────────────────────────────────── */}
      <section className="py-12 border-y" style={{ borderColor: 'rgba(30,30,50,0.6)' }}>
        <div className="container-custom grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div key={s.label} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
              <div
                className="font-heading font-extrabold text-3xl mb-1"
                style={{
                  background: `linear-gradient(135deg, ${ACCENT2}, ${ACCENT})`,
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  backgroundClip: 'text',
                  filter: `drop-shadow(0 0 16px ${ACCENT}50)`,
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
            <SectionLabel>AI Solutions</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3.2rem)' }}>
              Six Capabilities.<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT2})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Infinite Applications.
              </span>
            </h2>
            <p className="text-text-secondary font-light max-w-xl mb-14">
              Every solution is purpose-built for your specific workflow and technology environment.
              We don't sell templates — we build systems.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {subServices.map((s, i) => {
              const Icon = s.icon
              return (
                <motion.div key={s.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1, duration: 0.6 }}>
                  <GlassCard accentColor={ACCENT} className="h-full group cursor-default">
                    <div
                      className="w-11 h-11 rounded-sm flex items-center justify-center mb-5 transition-all duration-300 group-hover:scale-110"
                      style={{ background: `${ACCENT}12`, border: `1px solid ${ACCENT}28` }}
                    >
                      <Icon size={20} style={{ color: ACCENT2 }} />
                    </div>
                    <h3 className="font-heading font-bold text-lg text-text-primary mb-3">{s.title}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed font-light">{s.desc}</p>
                    <div className="mt-5 h-px w-0 group-hover:w-full transition-all duration-700" style={{ background: `linear-gradient(90deg, ${ACCENT2}, transparent)` }} />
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
              <SectionLabel>The Problem</SectionLabel>
              <h2 className="font-heading font-extrabold leading-tight mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
                Experimentation<br />
                <span style={{ color: '#ff6b6b' }}>Isn't a Strategy.</span>
              </h2>
              <p className="text-text-secondary font-light leading-relaxed mb-8">
                Most businesses are aware of AI's potential. Few have moved beyond
                experimenting with ChatGPT prompts to deploying systems that produce
                measurable operational improvements. The gap isn't capability — it's implementation.
              </p>
              <ul className="space-y-3">
                {problems.map((p, i) => (
                  <motion.li key={i} initial={{ opacity: 0, x: -16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="flex items-start gap-3">
                    <AlertTriangle size={15} className="mt-0.5 flex-shrink-0" style={{ color: '#ff6b6b' }} />
                    <span className="text-sm text-text-secondary font-light">{p}</span>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: 0.2 }} className="space-y-5">
              <GlassCard accentColor={ACCENT}>
                <div className="flex items-center gap-3 mb-5">
                  <Cpu size={18} style={{ color: ACCENT2 }} />
                  <span className="font-mono text-xs tracking-widest" style={{ color: ACCENT2 }}>HOW WE'RE DIFFERENT</span>
                </div>
                <p className="text-text-secondary text-sm leading-relaxed font-light">
                  We focus exclusively on practical implementation — not theory, not experimentation.
                  Every engagement starts with your operational reality and ends with a running system
                  that produces measurable results. We integrate with what you already use, so adoption
                  is seamless and disruption is minimal.
                </p>
              </GlassCard>

              <GlassCard accentColor={ACCENT}>
                <div className="flex items-center gap-3 mb-4">
                  <Network size={16} style={{ color: ACCENT2 }} />
                  <span className="font-mono text-xs tracking-widest text-text-muted uppercase">Case Study</span>
                </div>
                <p className="text-text-secondary text-sm leading-relaxed font-light">
                  A 12-person marketing agency wanted AI tools but lacked internal knowledge to
                  deploy them. After a 4-week implementation program with custom workflows:{' '}
                  <span className="text-text-primary font-medium">
                    40% productivity gain measured across the full team
                  </span>
                  , and three new service offerings enabled by the AI systems we deployed.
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
                From Audit to<br />
                <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT2})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  Operational AI.
                </span>
              </h2>
              <p className="text-text-secondary font-light leading-relaxed mb-8">
                Every engagement is scoped to your specific use case. Below is what a
                full-service AI enablement engagement includes.
              </p>
              <ul className="space-y-4">
                {deliverables.map((d) => (
                  <DeliverableItem key={d} text={d} accent={ACCENT2} />
                ))}
              </ul>
            </motion.div>

            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
              <GlassCard accentColor={ACCENT} className="mb-5">
                <p className="font-mono text-xs tracking-[0.25em] text-text-muted uppercase mb-5">AI Technology Stack</p>
                <div className="flex flex-wrap gap-2">
                  {aiStack.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1.5 text-xs font-mono rounded-sm"
                      style={{ background: `${ACCENT}12`, border: `1px solid ${ACCENT}28`, color: ACCENT2 }}
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </GlassCard>

              <GlassCard accentColor={ACCENT}>
                <p className="font-mono text-xs tracking-[0.25em] text-text-muted uppercase mb-4">What AI Can Automate for You</p>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    'Customer support', 'Lead qualification',
                    'Data entry & extraction', 'Report generation',
                    'Email responses', 'Content drafting',
                    'Invoice processing', 'Meeting summaries',
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-2">
                      <Zap size={11} style={{ color: ACCENT2 }} />
                      <span className="text-xs text-text-secondary">{item}</span>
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
            <SectionLabel>Implementation Process</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              From Manual Ops<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT2})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                to Intelligent Systems.
              </span>
            </h2>
          </motion.div>
          <div className="max-w-xl">
            {process.map((step, i) => (
              <motion.div key={step.title} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.12 }}>
                <ProcessStep number={i + 1} title={step.title} description={step.description} accent={ACCENT2} isLast={i === process.length - 1} />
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
              For Teams Ready to<br />Move Beyond Manual Processes.
            </h2>
            <p className="text-text-secondary font-light max-w-xl mx-auto mb-10">
              Whether you're a solopreneur or leading an operations team, if manual work is
              costing you time and money, AI is the answer — properly implemented.
            </p>
            <div className="flex flex-wrap gap-3 justify-center">
              {idealFor.map((label) => (
                <IdealTag key={label} label={label} accent={ACCENT2} />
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
            <div className="w-16 h-16 rounded-sm mx-auto flex items-center justify-center mb-8" style={{ background: `${ACCENT}12`, border: `1px solid ${ACCENT2}30` }}>
              <Bot size={28} style={{ color: ACCENT2 }} />
            </div>
            <h2 className="font-heading font-extrabold leading-tight mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              Integrate AI Into<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff 0%, ${ACCENT2} 40%, ${ACCENT} 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                Your Operations.
              </span>
            </h2>
            <p className="text-text-secondary text-lg font-light max-w-xl mx-auto mb-10">
              Let's explore where AI can produce the highest ROI in your workflow —
              and build systems that deliver it.
            </p>
            <button
              onClick={handleContact}
              className="inline-flex items-center gap-2 px-10 py-5 text-sm font-heading font-semibold tracking-wider uppercase transition-all duration-300"
              style={{ background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT2}90)`, color: '#ffffff', border: `1px solid ${ACCENT2}40` }}
            >
              Start Automating <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>
      </section>

    </ServicePageLayout>
  )
}
