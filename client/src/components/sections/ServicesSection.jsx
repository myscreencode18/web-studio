import { motion } from 'framer-motion'
import { Globe, Briefcase, Bot,Rocket, ArrowUpRight } from 'lucide-react'
import { useReveal } from '@/hooks/useReveal'
import { Link } from 'react-router-dom';
const services = [
  {
    icon: Globe,
    number: '01',
    title: 'Digital Presence &\nWeb Development',
    description:
      'Build high-performance websites and web platforms that establish authority and create meaningful engagement online.',
    items: [
      'Professional Portfolio Websites',
      'Business Websites',
      'Personal Branding Platforms',
      'Custom Web Applications',
      'Performance Optimization & UI',
    ],
    accent: '#00e5ff',
    gradient: 'from-cyan-500/10 to-transparent',
    link: '/services/web-development'
  },
  // {
  //   icon: Briefcase,
  //   number: '02',
  //   title: 'Career & Education\nConsulting',
  //   description:
  //     'Strategic guidance to help professionals navigate modern career paths and present their expertise effectively.',
  //   items: [
  //     'Strategic Career Roadmaps',
  //     'ATS-Optimized Resumes',
  //     'Professional Profile Optimization',
  //     'Job Portal & Application Strategy',
  //   ],
  //   accent: '#7c3aed',
  //   gradient: 'from-violet-500/10 to-transparent',
  // },

  {
  icon: Rocket, // make sure import kiya ho
  number: '02',
  title: 'Business Systems\n& Operations',
  description:
    'Build structured systems that streamline operations, improve efficiency, and give businesses complete control over their workflows.',
  items: [
    'Lead Management Systems',
    'Booking & Scheduling Platforms',
    'Internal Dashboards & Admin Panels',
    'Workflow & Process Automation Systems',
    'Business Analytics & Reporting',
  ],
  accent: '#7c3aed',
  gradient: 'from-violet-500/10 to-transparent',
  link: '/services/growth-system'
},
  {
    icon: Bot,
    number: '03',
    title: 'AI Enablement\n& Automation',
    description:
      'Practical AI systems that streamline workflows and increase productivity for individuals and businesses.',
    items: [
      'Personal AI Productivity Workflows',
      'Business Process Automation',
      'AI Agents & Intelligent Assistants',
      'AI Chatbots for Customer Interaction',
      'Team AI Training & Implementation',
    ],
    accent: '#4f46e5',
    gradient: 'from-indigo-500/10 to-transparent',
     link: '/services/ai-automation'
  },
]

export default function ServicesSection() {
  const { ref, inView } = useReveal()

  return (
    <section id="services" className="py-32 relative">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-accent-violet/5 blur-[120px] pointer-events-none" />

      <div className="container-custom">
        {/* Header */}
        <div ref={ref} className="mb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="section-label mb-6"
          >
            Core Services
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-heading font-extrabold leading-tight mb-6"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
          >
            Three Disciplines.<br />
            <span className="gradient-text">One Studio.</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.3 }}
            className="text-text-secondary text-lg max-w-xl font-light leading-relaxed"
          >
            Every engagement draws from our complete capability set — delivering
            outcomes that compound across digital, professional, and operational dimensions.
          </motion.p>
        </div>

        {/* Service Cards */}
        <div className="grid lg:grid-cols-3 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <Link to={service.link} key={service.number} className="group">
              <motion.div
                key={service.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] }}
                className="service-card-glow group relative flex flex-col p-8 glass-card rounded-sm overflow-hidden cursor-default"
              >
                {/* Top gradient */}
                <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r ${service.gradient} opacity-60 group-hover:opacity-100 transition-opacity`} style={{ background: `linear-gradient(90deg, transparent, ${service.accent}, transparent)` }} />

                {/* Background accent on hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                <div className="relative z-10 flex flex-col h-full">
                  {/* Number + Icon */}
                  <div className="flex items-start justify-between mb-8">
                    <span className="font-mono text-xs tracking-widest" style={{ color: service.accent }}>
                      {service.number}
                    </span>
                    <div
                      className="w-12 h-12 rounded-sm flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                      style={{ background: `${service.accent}15`, border: `1px solid ${service.accent}30` }}
                    >
                      <Icon size={22} style={{ color: service.accent }} />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-heading font-bold text-2xl text-text-primary mb-4 leading-tight whitespace-pre-line">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-text-secondary text-sm leading-relaxed mb-8 font-light">
                    {service.description}
                  </p>

                  {/* Service list */}
                  <ul className="flex-1 space-y-3 mb-8">
                    {service.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-text-secondary">
                        <span className="w-1 h-1 rounded-full mt-2 flex-shrink-0" style={{ background: service.accent }} />
                        {item}
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <button
                    onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="flex items-center gap-2 text-sm font-heading font-semibold tracking-wider uppercase transition-all group/btn"
                    style={{ color: service.accent }}
                  >
                    Explore Service
                    <ArrowUpRight size={16} className="transition-transform group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1" />
                  </button>
                </div>
              </motion.div>
              </Link>
            )
          })}
        </div>
      </div>
    </section>
  )
}
