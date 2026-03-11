import { motion } from 'framer-motion'

const techStack = [
  'React', 'Next.js', 'Node.js', 'MongoDB', 'Express',
  'OpenAI', 'LangChain', 'Tailwind CSS', 'TypeScript',
  'Framer Motion', 'AWS', 'Vercel', 'Python', 'Zapier',
  'PostgreSQL', 'GraphQL', 'Docker', 'Redis',
]

const stats = [
  { value: 'MERN Stack', label: 'Core Tech' },
  { value: 'AI-First', label: 'Approach' },
  { value: 'Full-Stack', label: 'Capability' },
  { value: 'Scalable', label: 'Architecture' },
]

export default function TrustStrip() {
  const doubled = [...techStack, ...techStack]

  return (
    <section className="relative py-16 border-y border-border/50 overflow-hidden">
      {/* Gradient fades on sides */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-obsidian to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-obsidian to-transparent z-10 pointer-events-none" />

      {/* Positioning statement */}
      <div className="container-custom text-center mb-12">
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="text-text-secondary font-body text-lg"
        >
          Modern solutions at the intersection of{' '}
          <span className="text-accent-cyan font-medium">Technology</span>
          {' • '}
          <span className="text-accent-violet font-medium">Career Growth</span>
          {' • '}
          <span className="text-text-primary font-medium">Intelligent Automation</span>
        </motion.p>
      </div>

      {/* Stats row */}
      <div className="container-custom grid grid-cols-2 md:grid-cols-4 gap-6 mb-14">
        {stats.map((s, i) => (
          <motion.div
            key={s.label}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex flex-col items-center gap-1 p-5 glass-card rounded-sm"
          >
            <span className="font-heading font-bold text-lg text-text-primary">{s.value}</span>
            <span className="text-xs font-mono text-text-muted tracking-wider">{s.label}</span>
          </motion.div>
        ))}
      </div>

      {/* Scrolling tech marquee */}
      <div className="overflow-hidden">
        <div className="marquee-track">
          {doubled.map((tech, i) => (
            <div
              key={i}
              className="flex items-center gap-2 mx-6 whitespace-nowrap"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan opacity-60" />
              <span className="font-mono text-sm text-text-muted hover:text-text-primary transition-colors">
                {tech}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
