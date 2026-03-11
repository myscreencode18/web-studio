import { motion } from 'framer-motion'
import { Zap } from 'lucide-react'

const values = [
  {
    label: 'Strategic First',
    desc: 'Every system we build is rooted in a clear business objective. We solve problems, not create complexity.',
  },
  {
    label: 'Built to Scale',
    desc: 'Architecture decisions are made with growth in mind. What we build today should perform tomorrow.',
  },
  {
    label: 'Outcomes Over Output',
    desc: 'We measure success by the results our clients achieve — not the volume of work delivered.',
  },
]

export default function AboutSection() {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-border to-transparent" />

      <div className="container-custom">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="section-label mb-6">Philosophy</div>
            <h2
              className="font-heading font-extrabold leading-tight mb-8"
              style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}
            >
              Technology Should<br />
              <span className="gradient-text">Empower, Not Complicate.</span>
            </h2>
            <div className="space-y-5 text-text-secondary text-base font-light leading-relaxed">
              <p>
                Technology should not just exist — it should empower people and businesses
                to work smarter, grow faster, and communicate their value clearly.
              </p>
              <p>
                Our focus is on building systems that combine design, strategy, and intelligent
                automation to create lasting impact. We operate at the intersection of three
                powerful domains because we believe the most transformative outcomes live there.
              </p>
              <p>
                We are not a vendor. We are a strategic partner in your digital evolution.
              </p>
            </div>

            {/* Intersection statement */}
            <div className="mt-10 p-6 glass-card rounded-sm">
              <div className="flex items-center gap-3 mb-2">
                <Zap size={16} className="text-accent-cyan" />
                <span className="font-mono text-xs tracking-widest text-accent-cyan">INTERSECTION</span>
              </div>
              <p className="font-heading text-lg text-text-primary">
                Technology • Professional Growth • Intelligent Automation
              </p>
            </div>
          </motion.div>

          {/* Right: Values */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-4"
          >
            {values.map((v, i) => (
              <motion.div
                key={v.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 + i * 0.1 }}
                className="glass-card-hover rounded-sm p-6 group"
              >
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-sm flex items-center justify-center flex-shrink-0 bg-accent-cyan/10 border border-accent-cyan/20 mt-0.5">
                    <span className="font-mono text-xs text-accent-cyan">0{i + 1}</span>
                  </div>
                  <div>
                    <h4 className="font-heading font-semibold text-lg text-text-primary mb-2">
                      {v.label}
                    </h4>
                    <p className="text-text-secondary text-sm leading-relaxed font-light">
                      {v.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
