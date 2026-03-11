import { motion } from 'framer-motion'
import { Search, Lightbulb, Code2, Rocket } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: Search,
    title: 'Discovery',
    description:
      'Deep-dive into your goals, operational challenges, and competitive landscape. We align on objectives before a single line of code is written.',
    accent: '#00e5ff',
  },
  {
    number: '02',
    icon: Lightbulb,
    title: 'Strategy',
    description:
      'Design the optimal digital or AI solution architecture. Every decision is backed by industry data and aligned to your specific growth goals.',
    accent: '#7c3aed',
  },
  {
    number: '03',
    icon: Code2,
    title: 'Development',
    description:
      'Build scalable, high-performance systems using modern technology stacks. Iterative delivery keeps you informed at every milestone.',
    accent: '#4f46e5',
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Deployment',
    description:
      'Launch production-ready solutions with comprehensive documentation, handoff, and long-term support frameworks in place.',
    accent: '#00e5ff',
  },
]

export default function ProcessSection() {
  return (
    <section id="process" className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 grid-bg opacity-50" />
      <div className="absolute top-1/2 left-0 w-[600px] h-[400px] bg-accent-violet/5 blur-[120px] pointer-events-none" />

      <div className="container-custom relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20 text-center"
        >
          <div className="section-label mb-6 justify-center">How We Work</div>
          <h2
            className="font-heading font-extrabold leading-tight mb-6"
            style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}
          >
            A Structured Path<br />
            <span className="gradient-text">From Vision to Launch.</span>
          </h2>
          <p className="text-text-secondary text-lg max-w-xl mx-auto font-light leading-relaxed">
            Our process eliminates ambiguity. Every engagement follows a proven methodology
            that prioritizes outcomes over activity.
          </p>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="relative group"
              >
                {/* Connector line (not last) */}
                {i < steps.length - 1 && (
                  <div
                    className="hidden lg:block absolute top-8 left-[calc(100%_-_12px)] w-6 h-px z-10"
                    style={{ background: `linear-gradient(90deg, ${step.accent}, transparent)`, opacity: 0.4 }}
                  />
                )}

                <div className="glass-card rounded-sm p-7 h-full transition-all duration-500 group-hover:border-opacity-50"
                  style={{ '--tw-border-opacity': 0.8 }}>
                  {/* Step number */}
                  <div className="flex items-center justify-between mb-6">
                    <span className="font-mono text-xs tracking-widest text-text-muted">STEP {step.number}</span>
                    <div
                      className="w-10 h-10 rounded-sm flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                      style={{ background: `${step.accent}15`, border: `1px solid ${step.accent}30` }}
                    >
                      <Icon size={18} style={{ color: step.accent }} />
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-heading font-bold text-xl text-text-primary mb-3">
                    {step.title}
                  </h3>

                  {/* Description */}
                  <p className="text-text-secondary text-sm leading-relaxed font-light">
                    {step.description}
                  </p>

                  {/* Bottom accent */}
                  <div
                    className="mt-6 h-px w-0 group-hover:w-full transition-all duration-700"
                    style={{ background: `linear-gradient(90deg, ${step.accent}, transparent)` }}
                  />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
