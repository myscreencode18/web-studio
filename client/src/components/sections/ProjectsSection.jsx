import { motion } from 'framer-motion'
import { ArrowUpRight, Bot, Globe, BarChart3, ShieldCheck, GraduationCap } from 'lucide-react'

const projects = [
  {
    id: '01',
    icon: Bot,
    category: 'AI Automation',
    title: 'AI Customer Support Assistant',
    problem: 'A growing e-commerce brand was drowning in repetitive support tickets, delaying response times and reducing customer satisfaction.',
    solution: 'Built an intelligent AI chatbot integrated with their CRM that handles 80% of inquiries autonomously.',
    outcome: '4× faster response time, 60% reduction in support workload.',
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
    tags: ['React', 'Express', 'MongoDB'],
    accent: '#4f46e5',
  },
  {
    id: '04',
    icon: ShieldCheck,
    category: 'Career Consulting',
    title: 'Executive Career Repositioning',
    problem: 'A C-level executive transitioning industries needed their profile to speak to an entirely new audience.',
    solution: 'Redesigned LinkedIn, resume, and professional narrative using ATS optimization and industry-specific positioning.',
    outcome: 'Secured 3 executive interviews within 6 weeks of relaunch.',
    tags: ['ATS Strategy', 'Personal Brand', 'LinkedIn'],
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
    tags: ['GPT-4', 'Zapier', 'Custom Agents'],
    accent: '#7c3aed',
  },
]

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-32 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-accent-cyan/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="container-custom">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <div className="section-label mb-6">Featured Work</div>
          <h2
            className="font-heading font-extrabold leading-tight mb-6"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
          >
            Systems That<br />
            <span className="gradient-text">Deliver Results.</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-xl font-light leading-relaxed">
            Each project is a case study in strategic technology application — built to solve real problems
            and generate measurable outcomes.
          </p>
        </motion.div>

        {/* Project Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {projects.map((project, i) => {
            const Icon = project.icon
            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
                className={`group glass-card-hover rounded-sm p-7 flex flex-col ${
                  i === 0 ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
              >
                {/* Top row */}
                <div className="flex items-start justify-between mb-6">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-sm flex items-center justify-center flex-shrink-0"
                      style={{ background: `${project.accent}15`, border: `1px solid ${project.accent}25` }}
                    >
                      <Icon size={18} style={{ color: project.accent }} />
                    </div>
                    <span className="text-xs font-mono tracking-wider text-text-muted">
                      {project.category}
                    </span>
                  </div>
                  <span className="font-mono text-xs text-text-muted">{project.id}</span>
                </div>

                {/* Title */}
                <h3 className="font-heading font-bold text-xl text-text-primary mb-4 group-hover:text-white transition-colors">
                  {project.title}
                </h3>

                {/* Problem → Solution → Outcome */}
                <div className="space-y-3 mb-6 flex-1">
                  <div>
                    <span className="text-xs font-mono text-text-muted block mb-1">PROBLEM</span>
                    <p className="text-sm text-text-secondary leading-relaxed">{project.problem}</p>
                  </div>
                  <div>
                    <span className="text-xs font-mono text-text-muted block mb-1">SOLUTION</span>
                    <p className="text-sm text-text-secondary leading-relaxed">{project.solution}</p>
                  </div>
                  <div
                    className="p-3 rounded-sm"
                    style={{ background: `${project.accent}08`, border: `1px solid ${project.accent}20` }}
                  >
                    <span className="text-xs font-mono block mb-1" style={{ color: project.accent }}>OUTCOME</span>
                    <p className="text-sm font-medium text-text-primary">{project.outcome}</p>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs font-mono text-text-muted border border-border rounded-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
