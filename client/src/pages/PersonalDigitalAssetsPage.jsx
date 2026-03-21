/**
 * PersonalDigitalAssetsPage.jsx
 * ─────────────────────────────────────────────────────────────────
 * Service page: Personal Digital Assets
 * Drop into: client/src/pages/services/PersonalDigitalAssetsPage.jsx
 * Route: /services/personal-digital-assets
 * ─────────────────────────────────────────────────────────────────
 */

import { motion } from 'framer-motion'
import {
  User, Sparkles, Image, BarChart2, Globe, Star,
  ArrowRight, AlertTriangle, Heart, Layers, Rss,
  Link, PenLine, Video, TrendingUp, Crown,
} from 'lucide-react'
import ServicePageLayout, {
  SectionLabel, GlassCard, DeliverableItem, ProcessStep, IdealTag,
} from '@/components/service/ServicePageLayout'

const ACCENT = '#e879f9'   // fuchsia — creative, personal, expressive
const ACCENT2 = '#f472b6'  // pink

const subServices = [
  {
    icon: Globe,
    title: 'Personal Brand Websites',
    desc: 'A premium digital home that communicates who you are, what you do, and why you\'re the best at it — designed to attract exactly the right people.',
  },
  {
    icon: Sparkles,
    title: 'Creator Platforms',
    desc: 'Custom-built platforms for content creators — newsletter sites, link-in-bio systems, content hubs, and monetisation-ready creator homes.',
  },
  {
    icon: Image,
    title: 'Digital Portfolios',
    desc: 'Visually stunning portfolio sites for designers, photographers, videographers, and other creatives where the work is the hero.',
  },
  {
    icon: BarChart2,
    title: 'Audience Dashboards',
    desc: 'Personal analytics dashboards that aggregate your growth metrics from YouTube, Instagram, LinkedIn, Substack and more into one unified view.',
  },
]

const problems = [
  'A generic link-in-bio that undersells everything you\'ve built.',
  'Followers on social platforms you don\'t own — one algorithm change and your reach vanishes.',
  'No central destination to point every audience toward.',
  'Portfolio work buried in a PDF or a template that doesn\'t represent your quality.',
  'No way for brands and clients to understand your full value from a single visit.',
]

const deliverables = [
  'Custom personal brand website design',
  'Mobile-first, responsive layout',
  'Personal narrative and about section copywriting framework',
  'Work/content showcase system',
  'Email capture and newsletter integration',
  'Social proof and media/press section',
  'Link-in-bio or hub page',
  'SEO optimisation for your name and niche',
  'Analytics integration to track visitors and conversions',
  '30-day post-launch support',
]

const process = [
  { title: 'Brand Identity Discovery', description: 'We explore your story, aesthetic, niche, audience, and the impression you want every visitor to walk away with. Your site should feel unmistakably you.' },
  { title: 'Visual Direction', description: 'We develop a visual concept — typography, colour palette, layout style, and tone — that elevates your personal brand rather than mimicking someone else\'s.' },
  { title: 'Design & Content Structure', description: 'Every section is designed with intent: what a first-time visitor sees, what converts them to a follower, what turns a follower into a client or collaborator.' },
  { title: 'Development', description: 'Built with modern tech for speed, scalability, and ease of self-management. You can update your content without touching the code.' },
  { title: 'Launch & Growth Setup', description: 'Analytics, email integrations, social connects, and SEO all configured at launch. Your site works for you from day one.' },
]

const idealFor = [
  'Content creators', 'Coaches & consultants', 'Freelancers',
  'Photographers & videographers', 'Designers', 'Writers & journalists',
  'Speakers & educators', 'Influencers & thought leaders',
]

const stats = [
  { value: 'Yours', label: 'Platform you own forever' },
  { value: '1 link', label: 'Your entire world, one destination' },
  { value: '100%', label: 'Custom — not a template' },
  { value: 'Grows', label: 'With you as you scale' },
]

const creatorFeatures = [
  { icon: Rss, label: 'Newsletter integration', desc: 'ConvertKit, Mailchimp, Beehiiv, Substack' },
  { icon: Link, label: 'Link hub page', desc: 'Your own premium link-in-bio destination' },
  { icon: PenLine, label: 'Blog / thought leadership', desc: 'SEO-optimised writing platform built in' },
  { icon: Video, label: 'Media embeds', desc: 'YouTube, podcast, Vimeo — all beautifully integrated' },
  { icon: Star, label: 'Testimonials & press', desc: 'Social proof displayed to build instant trust' },
  { icon: BarChart2, label: 'Audience analytics', desc: 'See where your audience comes from and what converts' },
]

// Brand preview mockup
const BrandMockup = () => (
  <div className="rounded-sm overflow-hidden" style={{ background: 'rgba(9,9,15,0.8)', border: '1px solid rgba(232,121,249,0.15)' }}>
    <div className="flex items-center gap-2 px-4 py-3" style={{ borderBottom: '1px solid rgba(232,121,249,0.1)' }}>
      <div className="w-2 h-2 rounded-full bg-red-500/60" />
      <div className="w-2 h-2 rounded-full bg-yellow-500/60" />
      <div className="w-2 h-2 rounded-full bg-green-500/60" />
      <span className="font-mono text-xs text-text-muted ml-2">yourname.com</span>
    </div>
    <div className="p-6">
      {/* Avatar */}
      <div className="flex items-center gap-4 mb-6">
        <div className="w-16 h-16 rounded-full" style={{ background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT2})`, opacity: 0.8 }} />
        <div>
          <div className="h-4 w-32 rounded-sm mb-2" style={{ background: `${ACCENT}25` }} />
          <div className="h-2.5 w-24 rounded-sm" style={{ background: 'rgba(30,30,50,0.8)' }} />
        </div>
      </div>
      {/* Tag line */}
      <div className="h-3 w-full rounded-sm mb-2" style={{ background: 'rgba(30,30,50,0.6)' }} />
      <div className="h-3 w-3/4 rounded-sm mb-6" style={{ background: 'rgba(30,30,50,0.4)' }} />
      {/* CTA strip */}
      <div className="flex gap-3 mb-6">
        <div className="h-9 flex-1 rounded-sm" style={{ background: `${ACCENT}20`, border: `1px solid ${ACCENT}30` }} />
        <div className="h-9 flex-1 rounded-sm" style={{ background: 'rgba(30,30,50,0.6)' }} />
      </div>
      {/* Stats row */}
      <div className="flex gap-4">
        {[['42K', 'Followers'], ['180', 'Clients'], ['8 yrs', 'Experience']].map(([v, l]) => (
          <div key={l} className="flex-1 text-center p-3 rounded-sm" style={{ background: `${ACCENT}08`, border: `1px solid ${ACCENT}15` }}>
            <div className="font-heading font-bold text-sm mb-1" style={{ color: ACCENT }}>{v}</div>
            <div className="font-mono text-xs text-text-muted">{l}</div>
          </div>
        ))}
      </div>
    </div>
  </div>
)

export default function PersonalDigitalAssetsPage() {
  const handleContact = () => { window.location.href = '/#contact' }

  return (
    <ServicePageLayout accentColor={ACCENT} backLabel="Back to Services">

      {/* HERO */}
      <section className="relative py-20 overflow-hidden">
        <motion.div className="absolute -top-40 -right-40 w-[700px] h-[700px] rounded-full blur-[150px] pointer-events-none"
          style={{ background: 'rgba(232,121,249,0.07)' }}
          animate={{ scale: [1, 1.12, 1] }} transition={{ duration: 10, repeat: Infinity }} />
        <motion.div className="absolute bottom-0 left-[-150px] w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none"
          style={{ background: 'rgba(244,114,182,0.05)' }}
          animate={{ scale: [1.1, 1, 1.1] }} transition={{ duration: 9, repeat: Infinity }} />

        <div className="container-custom relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-8 text-xs font-mono tracking-widest"
                style={{ borderColor: `${ACCENT}35`, background: `${ACCENT}10`, color: ACCENT }}>
                <Crown size={12} /> Personal Digital Assets
              </motion.div>

              <motion.h1 initial={{ opacity: 0, y: 36 }} animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="font-heading font-extrabold leading-[0.95] mb-8"
                style={{ fontSize: 'clamp(2.8rem, 6.5vw, 5.5rem)' }}>
                <span className="block text-text-primary">Own Your</span>
                <span className="block" style={{ background: `linear-gradient(135deg, #f0f0ff 0%, ${ACCENT} 60%, ${ACCENT2} 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                  Digital World.
                </span>
                <span className="block text-text-primary">On Your Terms.</span>
              </motion.h1>

              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                className="text-text-secondary text-lg font-light leading-relaxed max-w-lg mb-10">
                Your audience lives on platforms you don't own. Your work deserves a home that
                belongs to you — a premium personal digital presence that communicates your
                value, grows your audience, and converts visitors into opportunities.
              </motion.p>

              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="flex flex-col sm:flex-row gap-4">
                <button onClick={handleContact}
                  className="flex items-center justify-center gap-2 px-8 py-4 text-sm font-heading font-semibold tracking-wider uppercase"
                  style={{ background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT2})`, color: '#060608' }}>
                  Build My Brand Site <ArrowRight size={15} />
                </button>
                <button onClick={() => document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' })}
                  className="flex items-center justify-center gap-2 px-8 py-4 text-sm font-heading font-semibold tracking-wider uppercase transition-all"
                  style={{ color: ACCENT, border: `1px solid ${ACCENT}35`, background: 'transparent' }}
                  onMouseEnter={e => e.currentTarget.style.background = `${ACCENT}08`}
                  onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                  See Features
                </button>
              </motion.div>
            </div>

            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3, duration: 0.8 }}>
              <BrandMockup />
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
              Four Digital Assets.<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>One Powerful Presence.</span>
            </h2>
            <p className="text-text-secondary font-light max-w-xl mb-14">Each asset is built for a specific purpose — together, they become an owned platform that compounds over time.</p>
          </motion.div>
          <div className="grid md:grid-cols-2 gap-5">
            {subServices.map((s, i) => {
              const Icon = s.icon
              return (
                <motion.div key={s.title} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                  <GlassCard accentColor={ACCENT} className="h-full group cursor-default">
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

      {/* CREATOR FEATURES */}
      <section id="features" className="py-20" style={{ background: 'rgba(9,9,15,0.6)' }}>
        <div className="container-custom">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-14">
            <SectionLabel>Built-In Creator Features</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Everything a Creator<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Needs to Grow.</span>
            </h2>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
            {creatorFeatures.map((f, i) => {
              const Icon = f.icon
              return (
                <motion.div key={f.label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
                  <GlassCard accentColor={ACCENT} className="group cursor-default">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-sm flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110"
                        style={{ background: `${ACCENT}12`, border: `1px solid ${ACCENT}28` }}>
                        <Icon size={18} style={{ color: ACCENT }} />
                      </div>
                      <div>
                        <h4 className="font-heading font-semibold text-base text-text-primary mb-1">{f.label}</h4>
                        <p className="text-xs text-text-muted font-light">{f.desc}</p>
                      </div>
                    </div>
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
            <SectionLabel>Why You Need Your Own Platform</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight mb-6" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>
              Social Media<br /><span style={{ color: '#ff6b6b' }}>Is Borrowed Land.</span>
            </h2>
            <p className="text-text-secondary font-light leading-relaxed mb-8">
              Instagram, LinkedIn, YouTube, TikTok — you've built an audience on someone else's
              platform. An algorithm change, an account issue, or a policy shift can erase
              years of work overnight. Your personal platform is the one asset you truly own.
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
          <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }} className="space-y-5">
            <GlassCard accentColor={ACCENT}>
              <div className="flex items-center gap-3 mb-5">
                <Heart size={18} style={{ color: ACCENT }} />
                <span className="font-mono text-xs tracking-widest" style={{ color: ACCENT }}>YOUR OWNED PLATFORM</span>
              </div>
              <p className="text-text-secondary text-sm leading-relaxed font-light">
                A personal website is the only digital asset that grows more valuable as
                your reputation grows — without platform risk. It's where brands find you,
                clients book you, and followers become community. The earlier you build it,
                the more equity it accumulates.
              </p>
            </GlassCard>
            <GlassCard accentColor={ACCENT}>
              <p className="font-mono text-xs tracking-widest text-text-muted uppercase mb-4">Case Highlight</p>
              <p className="text-text-secondary text-sm leading-relaxed font-light">
                A marketing consultant with 18K LinkedIn followers had no personal website.
                After we built their branded platform with a newsletter hub and case study
                section,{' '}
                <span className="text-text-primary font-medium">they signed two retainer clients within 45 days</span>{' '}
                — both from organic Google searches, not LinkedIn.
              </p>
            </GlassCard>
          </motion.div>
        </div>
      </section>

      {/* DELIVERABLES + PROCESS */}
      <section className="py-20" style={{ background: 'rgba(9,9,15,0.6)' }}>
        <div className="container-custom grid lg:grid-cols-2 gap-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <SectionLabel>What's Included</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight mb-8" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}>
              A Complete<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Personal Platform.</span>
            </h2>
            <ul className="space-y-4">{deliverables.map(d => <DeliverableItem key={d} text={d} accent={ACCENT} />)}</ul>
          </motion.div>
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}>
            <SectionLabel>Our Process</SectionLabel>
            <h2 className="font-heading font-extrabold leading-tight mb-10" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)' }}>
              From Story<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff, ${ACCENT})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>To Site.</span>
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
            <h2 className="font-heading font-extrabold leading-tight mb-4" style={{ fontSize: 'clamp(2rem, 4vw, 3rem)' }}>For Creators Who Know Their Work Deserves Better.</h2>
            <p className="text-text-secondary font-light max-w-xl mx-auto mb-10">If you create, consult, coach, or build — your personal platform is the highest-return digital investment you can make.</p>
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
              <Sparkles size={28} style={{ color: ACCENT }} />
            </div>
            <h2 className="font-heading font-extrabold leading-tight mb-6" style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
              Build Your<br />
              <span style={{ background: `linear-gradient(135deg, #f0f0ff 0%, ${ACCENT} 50%, ${ACCENT2} 100%)`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Personal Brand Platform.</span>
            </h2>
            <p className="text-text-secondary text-lg font-light max-w-xl mx-auto mb-10">
              Your audience, your content, your work — brought together under a platform that
              belongs entirely to you. Let's build it.
            </p>
            <button onClick={handleContact}
              className="inline-flex items-center gap-2 px-10 py-5 text-sm font-heading font-semibold tracking-wider uppercase"
              style={{ background: `linear-gradient(135deg, ${ACCENT}, ${ACCENT2})`, color: '#060608' }}>
              Build My Brand Site <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>
      </section>
    </ServicePageLayout>
  )
}
