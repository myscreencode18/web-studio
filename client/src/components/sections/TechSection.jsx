import { motion } from 'framer-motion'

const techCategories = [
  {
    label: 'Frontend',
    color: '#00e5ff',
    techs: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Three.js'],
  },
  {
    label: 'Backend',
    color: '#7c3aed',
    techs: ['Node.js', 'Express.js', 'Python', 'FastAPI', 'GraphQL', 'REST APIs'],
  },
  {
    label: 'Database',
    color: '#4f46e5',
    techs: ['MongoDB', 'PostgreSQL', 'Redis', 'Firebase', 'Supabase', 'Mongoose'],
  },
  {
    label: 'AI & Automation',
    color: '#00e5ff',
    techs: ['OpenAI GPT-4', 'LangChain', 'LlamaIndex', 'Zapier', 'Make.com', 'Hugging Face'],
  },
  {
    label: 'Infrastructure',
    color: '#7c3aed',
    techs: ['AWS', 'Vercel', 'Docker', 'GitHub Actions', 'Nginx', 'Cloudflare'],
  },
  {
    label: 'Analytics',
    color: '#4f46e5',
    techs: ['Recharts', 'D3.js', 'Metabase', 'Google Analytics', 'Mixpanel', 'PostHog'],
  },
]

export default function TechSection() {
  return (
    <section id="technology" className="py-32 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[600px] h-[400px] bg-accent-cyan/5 blur-[100px] pointer-events-none" />

      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="section-label mb-6">Technology Stack</div>
          <h2
            className="font-heading font-extrabold leading-tight mb-6"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
          >
            Built With<br />
            <span className="gradient-text">Modern Infrastructure.</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-xl font-light leading-relaxed">
            Our stack is curated for performance, scalability, and developer experience —
            ensuring every system we build can grow with your ambitions.
          </p>
        </motion.div>

        {/* Tech Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {techCategories.map((cat, i) => (
            <motion.div
              key={cat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="glass-card rounded-sm p-6 group hover:border-opacity-60 transition-all duration-400"
              style={{ '--hover-border': cat.color }}
            >
              {/* Category label */}
              <div className="flex items-center gap-3 mb-5">
                <div className="w-2 h-2 rounded-full" style={{ background: cat.color }} />
                <span className="font-mono text-xs tracking-widest text-text-muted uppercase">
                  {cat.label}
                </span>
              </div>

              {/* Tech pills */}
              <div className="flex flex-wrap gap-2">
                {cat.techs.map((tech) => (
                  <span
                    key={tech}
                    className="px-3 py-1.5 text-xs font-mono text-text-secondary rounded-sm transition-all duration-300 cursor-default hover:text-text-primary"
                    style={{
                      background: `${cat.color}08`,
                      border: `1px solid ${cat.color}20`,
                    }}
                    onMouseEnter={(e) => {
                      e.target.style.background = `${cat.color}15`
                      e.target.style.color = cat.color
                    }}
                    onMouseLeave={(e) => {
                      e.target.style.background = `${cat.color}08`
                      e.target.style.color = ''
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom statement */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="mt-16 p-8 glass-card rounded-sm text-center"
        >
          <p className="font-mono text-xs tracking-[0.3em] text-text-muted uppercase mb-3">
            Technology Philosophy
          </p>
          <p className="text-text-secondary text-lg max-w-2xl mx-auto font-light leading-relaxed">
            We choose tools based on the problem, not the trend. Every technology in our stack
            has earned its place through reliability, performance, and long-term viability.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
