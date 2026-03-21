// import { motion } from 'framer-motion'
// import { ArrowUpRight, Bot, Globe, BarChart3, ShieldCheck, GraduationCap } from 'lucide-react'

// const projects = [
//   {
//     id: '01',
//     icon: Bot,
//     category: 'AI Automation',
//     title: 'AI Customer Support Assistant',
//     problem: 'A growing e-commerce brand was drowning in repetitive support tickets, delaying response times and reducing customer satisfaction.',
//     solution: 'Built an intelligent AI chatbot integrated with their CRM that handles 80% of inquiries autonomously.',
//     outcome: '4× faster response time, 60% reduction in support workload.',
//     tags: ['OpenAI', 'Node.js', 'MongoDB'],
//     accent: '#00e5ff',
//   },
//   {
//     id: '02',
//     icon: Globe,
//     category: 'Web Development',
//     title: 'Professional Portfolio Platform',
//     problem: 'A senior consultant had exceptional expertise but lacked a digital presence that reflected their caliber.',
//     solution: 'Designed a premium personal brand website with case studies, speaking engagements, and lead capture.',
//     outcome: '3× increase in inbound inquiries within the first month.',
//     tags: ['Next.js', 'Tailwind', 'Framer Motion'],
//     accent: '#7c3aed',
//   },
//   {
//     id: '03',
//     icon: BarChart3,
//     category: 'Data & Automation',
//     title: 'Business Operations Dashboard',
//     problem: 'A mid-size logistics company had data scattered across 5 different tools, making reporting manual and error-prone.',
//     solution: 'Built a unified real-time dashboard aggregating sales, operations, and inventory into one system.',
//     outcome: '70% reduction in reporting time, enabling faster strategic decisions.',
//     tags: ['React', 'Express', 'MongoDB'],
//     accent: '#4f46e5',
//   },
//   {
//     id: '04',
//     icon: ShieldCheck,
//     category: 'Career Consulting',
//     title: 'Executive Career Repositioning',
//     problem: 'A C-level executive transitioning industries needed their profile to speak to an entirely new audience.',
//     solution: 'Redesigned LinkedIn, resume, and professional narrative using ATS optimization and industry-specific positioning.',
//     outcome: 'Secured 3 executive interviews within 6 weeks of relaunch.',
//     tags: ['ATS Strategy', 'Personal Brand', 'LinkedIn'],
//     accent: '#00e5ff',
//   },
//   {
//     id: '05',
//     icon: GraduationCap,
//     category: 'AI Training',
//     title: 'Team AI Upskilling Program',
//     problem: 'A marketing agency wanted to adopt AI tools but lacked internal knowledge to deploy them effectively.',
//     solution: 'Delivered a structured 4-week AI enablement program with custom workflows and tooling setup.',
//     outcome: '40% productivity gain across 12-person team within 30 days.',
//     tags: ['GPT-4', 'Zapier', 'Custom Agents'],
//     accent: '#7c3aed',
//   },
// ]

// export default function ProjectsSection() {
//   return (
//     <section id="projects" className="py-32 relative overflow-hidden">
//       <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-cyan/5 rounded-full blur-[100px] pointer-events-none" />

//       <div className="container-custom">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           whileInView={{ opacity: 1, y: 0 }}
//           viewport={{ once: true }}
//           className="mb-20"
//         >
//           <div className="section-label mb-6">Featured Work</div>
//           <h2
//             className="font-heading font-extrabold leading-tight mb-6"
//             style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
//           >
//             Systems That<br />
//             <span className="gradient-text">Deliver Results.</span>
//           </h2>
//           <p className="text-text-secondary text-lg max-w-xl font-light leading-relaxed">
//             Each project is a case study in strategic technology application — built to solve real problems
//             and generate measurable outcomes.
//           </p>
//         </motion.div>

//         {/* Project Grid */}
//         <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
//           {projects.map((project, i) => {
//             const Icon = project.icon
//             return (
//               <motion.div
//                 key={project.id}
//                 initial={{ opacity: 0, y: 30 }}
//                 whileInView={{ opacity: 1, y: 0 }}
//                 viewport={{ once: true }}
//                 transition={{ delay: i * 0.1, duration: 0.6 }}
//                 className={`group glass-card-hover rounded-sm p-7 flex flex-col ${
//                   i === 0 ? 'md:col-span-2 lg:col-span-1' : ''
//                 }`}
//               >
//                 {/* Top row */}
//                 <div className="flex items-start justify-between mb-6">
//                   <div className="flex items-center gap-3">
//                     <div
//                       className="w-10 h-10 rounded-sm flex items-center justify-center flex-shrink-0"
//                       style={{ background: `${project.accent}15`, border: `1px solid ${project.accent}25` }}
//                     >
//                       <Icon size={18} style={{ color: project.accent }} />
//                     </div>
//                     <span className="text-xs font-mono tracking-wider text-text-muted">
//                       {project.category}
//                     </span>
//                   </div>
//                   <span className="font-mono text-xs text-text-muted">{project.id}</span>
//                 </div>

//                 {/* Title */}
//                 <h3 className="font-heading font-bold text-xl text-text-primary mb-4 group-hover:text-white transition-colors">
//                   {project.title}
//                 </h3>

//                 {/* Problem → Solution → Outcome */}
//                 <div className="space-y-3 mb-6 flex-1">
//                   <div>
//                     <span className="text-xs font-mono text-text-muted block mb-1">PROBLEM</span>
//                     <p className="text-sm text-text-secondary leading-relaxed">{project.problem}</p>
//                   </div>
//                   <div>
//                     <span className="text-xs font-mono text-text-muted block mb-1">SOLUTION</span>
//                     <p className="text-sm text-text-secondary leading-relaxed">{project.solution}</p>
//                   </div>
//                   <div
//                     className="p-3 rounded-sm"
//                     style={{ background: `${project.accent}08`, border: `1px solid ${project.accent}20` }}
//                   >
//                     <span className="text-xs font-mono block mb-1" style={{ color: project.accent }}>OUTCOME</span>
//                     <p className="text-sm font-medium text-text-primary">{project.outcome}</p>
//                   </div>
//                 </div>

//                 {/* Tags */}
//                 <div className="flex flex-wrap gap-2">
//                   {project.tags.map((tag) => (
//                     <span
//                       key={tag}
//                       className="px-2 py-1 text-xs font-mono text-text-muted border border-border rounded-sm"
//                     >
//                       {tag}
//                     </span>
//                   ))}
//                 </div>
//               </motion.div>
//             )
//           })}
//         </div>
//       </div>
//     </section>
//   )
// }
/**
 * ProjectsSection.jsx — UPGRADED VERSION
 * ─────────────────────────────────────────────────────────────────
 * Drop-in replacement for:
 * client/src/components/sections/ProjectsSection.jsx
 *
 * Design: Large numbered featured layout for the first 2 projects,
 * compact metric cards for the remaining 3. Full dark studio aesthetic.
 * ─────────────────────────────────────────────────────────────────
 */

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Bot, Globe, BarChart3, Settings, ShieldCheck, GraduationCap,
  ArrowRight, ArrowUpRight, ChevronRight,
} from 'lucide-react'
import { useReveal } from '@/hooks/useReveal'

// ── Project data ──────────────────────────────────────────────────
const projects = [
  {
    id: '01',
    icon: Bot,
    category: 'AI Automation',
    title: 'AI Customer Support Assistant',
    problem: 'A growing e-commerce brand was drowning in repetitive support tickets, delaying response times and reducing customer satisfaction.',
    solution: 'Built an intelligent AI chatbot integrated with their CRM that handles 80% of inquiries autonomously.',
    outcome: '4× faster response time, 60% reduction in support workload.',
    metric: { value: '4×', label: 'Faster response' },
    tags: ['OpenAI', 'Node.js', 'MongoDB'],
    accent: '#00e5ff',
  },
  {
    id: '02',
    icon: Globe,
    category: 'Web Development',
    title: 'Professional Portfolio Platform',
    problem: 'A senior consultant had exceptional expertise but lacked a digital presence that reflected their caliber.',
    solution: 'Designed a premium personal brand website with case studies, speaking engagements, and lead capture.',
    outcome: '3× increase in inbound inquiries within the first month.',
    metric: { value: '3×', label: 'More inquiries' },
    tags: ['Next.js', 'Tailwind', 'Framer Motion'],
    accent: '#7c3aed',
  },
  {
    id: '03',
    icon: BarChart3,
    category: 'Data & Automation',
    title: 'Business Operations Dashboard',
    problem: 'A mid-size logistics company had data scattered across 5 different tools, making reporting manual and error-prone.',
    solution: 'Built a unified real-time dashboard aggregating sales, operations, and inventory into one system.',
    outcome: '70% reduction in reporting time, enabling faster strategic decisions.',
    metric: { value: '70%', label: 'Less manual work' },
    tags: ['React', 'Express', 'MongoDB'],
    accent: '#4f46e5',
  },
  // {
  //   id: '04',
  //   icon: ShieldCheck,
  //   category: 'Career Consulting',
  //   title: 'Executive Career Repositioning',
  //   problem: 'A C-level executive transitioning industries needed their profile to speak to an entirely new audience.',
  //   solution: 'Redesigned LinkedIn, resume, and professional narrative using ATS optimization and industry-specific positioning.',
  //   outcome: 'Secured 3 executive interviews within 6 weeks of relaunch.',
  //   metric: { value: '6wks', label: 'To first interview' },
  //   tags: ['ATS Strategy', 'Personal Brand', 'LinkedIn'],
  //   accent: '#00e5ff',
  // },
  {
  id: '04',
  icon: Settings, // import karna padega
  category: 'Business Systems',
  title: 'Lead Management & Operations System',
  problem: 'A service-based business was losing potential clients due to scattered lead tracking, manual follow-ups, and lack of visibility into their sales pipeline.',
  solution: 'Developed a centralized system with lead tracking, automated follow-ups via WhatsApp, and a custom admin dashboard for full pipeline visibility.',
  outcome: '2× increase in lead conversion and 50% reduction in manual coordination.',
  metric: { value: '2×', label: 'Higher conversions' },
  tags: ['React', 'Node.js', 'Automation', 'Dashboard'],
  accent: '#00e5ff',
},
  {
    id: '05',
    icon: GraduationCap,
    category: 'AI Training',
    title: 'Team AI Upskilling Program',
    problem: 'A marketing agency wanted to adopt AI tools but lacked internal knowledge to deploy them effectively.',
    solution: 'Delivered a structured 4-week AI enablement program with custom workflows and tooling setup.',
    outcome: '40% productivity gain across 12-person team within 30 days.',
    metric: { value: '40%', label: 'Productivity gain' },
    tags: ['GPT-4', 'Zapier', 'Custom Agents'],
    accent: '#7c3aed',
  },
]

// ── Featured card (large, first 2 projects) ───────────────────────
const FeaturedCard = ({ project, index }) => {
  const Icon = project.icon
  const isEven = index % 2 === 1

  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.16, 1, 0.3, 1] }}
      className="group relative grid lg:grid-cols-2 gap-0 overflow-hidden rounded-sm"
      style={{ border: '1px solid rgba(30,30,50,0.8)' }}
    >
      {/* Animated top border on hover */}
      <div
        className="absolute top-0 left-0 right-0 h-px transition-all duration-700 opacity-0 group-hover:opacity-100"
        style={{ background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)` }}
      />

      {/* Left — content */}
      <div
        className={`relative flex flex-col justify-between p-10 lg:p-12 transition-all duration-500 ${isEven ? 'lg:order-2' : ''}`}
        style={{ background: 'rgba(13,13,20,0.7)' }}
      >
        {/* Top row */}
        <div>
          <div className="flex items-start justify-between mb-8">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-sm flex items-center justify-center flex-shrink-0"
                style={{ background: `${project.accent}12`, border: `1px solid ${project.accent}28` }}
              >
                <Icon size={18} style={{ color: project.accent }} />
              </div>
              <div>
                <p className="font-mono text-xs tracking-widest text-text-muted">{project.category}</p>
              </div>
            </div>
            <span
              className="font-display text-5xl leading-none select-none"
              style={{ color: `${project.accent}15` }}
            >
              {project.id}
            </span>
          </div>

          <h3
            className="font-heading font-extrabold text-text-primary mb-6 leading-tight"
            style={{ fontSize: 'clamp(1.5rem, 3vw, 2.2rem)' }}
          >
            {project.title}
          </h3>

          {/* Problem → Solution */}
          <div className="space-y-4 mb-8">
            <div>
              <p className="font-mono text-xs tracking-widest text-text-muted mb-1.5">CHALLENGE</p>
              <p className="text-text-secondary text-sm leading-relaxed font-light">{project.problem}</p>
            </div>
            <div>
              <p className="font-mono text-xs tracking-widest text-text-muted mb-1.5">SOLUTION</p>
              <p className="text-text-secondary text-sm leading-relaxed font-light">{project.solution}</p>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-1 text-xs font-mono rounded-sm"
                style={{ background: 'rgba(30,30,50,0.6)', border: '1px solid rgba(30,30,50,0.9)', color: '#5a5a7a' }}
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Right — outcome panel */}
      <div
        className={`relative flex flex-col items-center justify-center p-10 lg:p-12 min-h-[280px] lg:min-h-0 transition-all duration-500 group-hover:brightness-110 ${isEven ? 'lg:order-1' : ''}`}
        style={{ background: `linear-gradient(135deg, ${project.accent}08 0%, ${project.accent}04 100%)`, borderLeft: isEven ? 'none' : `1px solid ${project.accent}12`, borderRight: isEven ? `1px solid ${project.accent}12` : 'none' }}
      >
        {/* Big metric */}
        <div className="text-center mb-8">
          <div
            className="font-display leading-none mb-2"
            style={{
              fontSize: 'clamp(4rem, 8vw, 6rem)',
              background: `linear-gradient(135deg, ${project.accent}, ${project.accent}80)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              filter: `drop-shadow(0 0 30px ${project.accent}30)`,
            }}
          >
            {project.metric.value}
          </div>
          <p className="font-mono text-xs tracking-[0.25em] text-text-muted uppercase">
            {project.metric.label}
          </p>
        </div>

        {/* Outcome quote */}
        <div
          className="w-full p-5 rounded-sm"
          style={{ background: `${project.accent}08`, border: `1px solid ${project.accent}18` }}
        >
          <p className="font-mono text-xs tracking-widest mb-2" style={{ color: project.accent }}>OUTCOME</p>
          <p className="text-sm text-text-primary font-light leading-relaxed">{project.outcome}</p>
        </div>

        {/* Decorative corner accent */}
        <div
          className="absolute top-5 right-5 w-12 h-12 opacity-20 group-hover:opacity-40 transition-opacity"
          style={{
            borderTop: `1px solid ${project.accent}`,
            borderRight: `1px solid ${project.accent}`,
          }}
        />
        <div
          className="absolute bottom-5 left-5 w-12 h-12 opacity-20 group-hover:opacity-40 transition-opacity"
          style={{
            borderBottom: `1px solid ${project.accent}`,
            borderLeft: `1px solid ${project.accent}`,
          }}
        />
      </div>
    </motion.div>
  )
}

// ── Compact card (remaining projects) ─────────────────────────────
const CompactCard = ({ project, index }) => {
  const [hovered, setHovered] = useState(false)
  const Icon = project.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="relative flex flex-col p-7 rounded-sm overflow-hidden cursor-default transition-all duration-400"
      style={{
        background: hovered ? 'rgba(19,19,31,0.9)' : 'rgba(13,13,20,0.6)',
        border: hovered ? `1px solid ${project.accent}22` : '1px solid rgba(30,30,50,0.7)',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hovered ? `0 20px 60px rgba(0,0,0,0.3), 0 0 0 1px ${project.accent}15` : 'none',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Hover top gradient */}
      <div
        className="absolute top-0 left-0 right-0 h-px transition-opacity duration-500"
        style={{
          background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)`,
          opacity: hovered ? 0.7 : 0,
        }}
      />

      {/* Top */}
      <div className="flex items-start justify-between mb-5">
        <div className="flex items-center gap-3">
          <div
            className="w-9 h-9 rounded-sm flex items-center justify-center flex-shrink-0 transition-transform duration-300"
            style={{
              background: `${project.accent}12`,
              border: `1px solid ${project.accent}25`,
              transform: hovered ? 'scale(1.1)' : 'scale(1)',
            }}
          >
            <Icon size={16} style={{ color: project.accent }} />
          </div>
          <p className="font-mono text-xs tracking-widest text-text-muted">{project.category}</p>
        </div>
        <span
          className="font-mono text-xs"
          style={{ color: `${project.accent}60` }}
        >
          {project.id}
        </span>
      </div>

      <h3 className="font-heading font-bold text-lg text-text-primary mb-3 leading-tight">
        {project.title}
      </h3>

      <p className="text-text-secondary text-sm leading-relaxed font-light mb-5 flex-1">
        {project.solution}
      </p>

      {/* Metric + outcome */}
      <div
        className="flex items-center gap-4 p-4 rounded-sm mb-5"
        style={{ background: `${project.accent}06`, border: `1px solid ${project.accent}14` }}
      >
        <div className="text-center flex-shrink-0">
          <div
            className="font-display text-3xl leading-none"
            style={{
              background: `linear-gradient(135deg, ${project.accent}, ${project.accent}70)`,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
            }}
          >
            {project.metric.value}
          </div>
          <div className="font-mono text-xs text-text-muted mt-0.5">{project.metric.label}</div>
        </div>
        <div className="h-8 w-px flex-shrink-0" style={{ background: `${project.accent}20` }} />
        <p className="text-xs text-text-secondary font-light leading-relaxed">{project.outcome}</p>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 text-xs font-mono rounded-sm"
            style={{ background: 'rgba(30,30,50,0.5)', border: '1px solid rgba(30,30,50,0.8)', color: '#5a5a7a' }}
          >
            {tag}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

// ── Active filter pill ────────────────────────────────────────────
const categories = ['All', 'AI Automation', 'Web Development', 'Data & Automation', 'Career Consulting', 'AI Training']

// ── Main section ──────────────────────────────────────────────────
export default function ProjectsSection() {
  const { ref, inView } = useReveal()
  const [activeFilter, setActiveFilter] = useState('All')

  const filtered = activeFilter === 'All'
    ? projects
    : projects.filter(p => p.category === activeFilter)

  const featured = filtered.slice(0, 2)
  const compact = filtered.slice(2)

  const handleContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      {/* Background glow */}
      <div
        className="absolute top-1/4 right-0 w-[600px] h-[600px] rounded-full blur-[140px] pointer-events-none"
        style={{ background: 'rgba(0,229,255,0.04)' }}
      />
      <div
        className="absolute bottom-1/4 left-0 w-[500px] h-[500px] rounded-full blur-[120px] pointer-events-none"
        style={{ background: 'rgba(124,58,237,0.04)' }}
      />

      <div className="container-custom">
        {/* ── Header ── */}
        <div ref={ref} className="mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="section-label mb-6"
          >
            Case Studies
          </motion.div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.1 }}
            >
              <h2
                className="font-heading font-extrabold leading-tight"
                style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
              >
                Work That<br />
                <span className="gradient-text">Speaks for Itself.</span>
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0 }}
              animate={inView ? { opacity: 1 } : {}}
              transition={{ delay: 0.3 }}
              className="text-text-secondary font-light leading-relaxed max-w-xs lg:max-w-sm text-right hidden lg:block"
            >
              Every engagement is measured by one thing — the outcome it produces for the client.
            </motion.p>
          </div>

          {/* ── Filter pills ── */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.35 }}
            className="flex flex-wrap gap-2"
          >
            {categories.map((cat) => {
              const isActive = activeFilter === cat
              return (
                <button
                  key={cat}
                  onClick={() => setActiveFilter(cat)}
                  className="px-4 py-2 text-xs font-mono tracking-wider rounded-sm transition-all duration-300"
                  style={{
                    background: isActive ? 'rgba(0,229,255,0.1)' : 'rgba(19,19,31,0.5)',
                    border: isActive ? '1px solid rgba(0,229,255,0.35)' : '1px solid rgba(30,30,50,0.7)',
                    color: isActive ? '#00e5ff' : '#5a5a7a',
                  }}
                >
                  {cat}
                </button>
              )
            })}
          </motion.div>
        </div>

        {/* ── Featured cards (large, first 2) ── */}
        <AnimatePresence mode="wait">
          {featured.length > 0 && (
            <motion.div
              key={activeFilter + '-featured'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="space-y-5 mb-5"
            >
              {featured.map((project, i) => (
                <FeaturedCard key={project.id} project={project} index={i} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* ── Compact cards (remaining) ── */}
        <AnimatePresence mode="wait">
          {compact.length > 0 && (
            <motion.div
              key={activeFilter + '-compact'}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-2 lg:grid-cols-3 gap-5"
            >
              {compact.map((project, i) => (
                <CompactCard key={project.id} project={project} index={i} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Empty state */}
        {filtered.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <p className="text-text-muted font-mono text-sm tracking-wider">
              No projects in this category yet.
            </p>
          </motion.div>
        )}

        {/* ── Bottom CTA row ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-16 flex flex-col sm:flex-row items-center justify-between gap-6 pt-10"
          style={{ borderTop: '1px solid rgba(30,30,50,0.5)' }}
        >
          <div>
            <p className="font-heading font-semibold text-lg text-text-primary mb-1">
              Ready to be the next case study?
            </p>
            <p className="text-text-muted text-sm font-light font-mono tracking-wide">
              Every project starts with a conversation.
            </p>
          </div>
          <button
            onClick={handleContact}
            className="flex items-center gap-2 px-8 py-4 text-sm font-heading font-semibold tracking-wider uppercase transition-all duration-300 flex-shrink-0"
            style={{
              background: 'linear-gradient(135deg, #4f46e5, #00b8d4)',
              color: '#ffffff',
              border: '1px solid rgba(0,229,255,0.25)',
            }}
          >
            Start a Project <ArrowRight size={15} />
          </button>
        </motion.div>
      </div>
    </section>
  )
}
