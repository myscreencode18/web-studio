import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import { TypeAnimation } from 'react-type-animation'
import { ArrowRight, ChevronDown } from 'lucide-react'

const FloatingOrb = ({ className, delay = 0 }) => (
  <motion.div
    className={`absolute rounded-full blur-3xl pointer-events-none ${className}`}
    animate={{
      scale: [1, 1.2, 1],
      opacity: [0.15, 0.3, 0.15],
    }}
    transition={{
      duration: 6,
      delay,
      repeat: Infinity,
      ease: 'easeInOut',
    }}
  />
)

const GridNode = ({ x, y, delay }) => (
  <motion.div
    className="absolute w-1 h-1 bg-accent-cyan rounded-full"
    style={{ left: `${x}%`, top: `${y}%` }}
    animate={{ opacity: [0, 0.8, 0], scale: [0, 1, 0] }}
    transition={{ duration: 3, delay, repeat: Infinity, ease: 'easeInOut' }}
  />
)

const nodes = [
  { x: 15, y: 25, delay: 0 }, { x: 85, y: 20, delay: 0.8 },
  { x: 70, y: 70, delay: 1.6 }, { x: 25, y: 75, delay: 2.4 },
  { x: 50, y: 15, delay: 1.2 }, { x: 90, y: 55, delay: 2 },
  { x: 10, y: 55, delay: 0.4 }, { x: 60, y: 85, delay: 1.8 },
]

export default function HeroSection() {
  const scrollToServices = () => {
    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })
  }

  const scrollToContact = () => {
    document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grid-bg">
      {/* Background orbs */}
      <FloatingOrb className="w-[600px] h-[600px] bg-accent-violet -left-48 -top-24" delay={0} />
      <FloatingOrb className="w-[500px] h-[500px] bg-accent-indigo right-[-100px] top-24" delay={2} />
      <FloatingOrb className="w-[400px] h-[400px] bg-accent-cyan bottom-0 left-1/3" delay={1} />

      {/* Animated grid nodes */}
      {nodes.map((n, i) => <GridNode key={i} {...n} />)}

      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-radial-glow from-transparent via-obsidian/40 to-obsidian/90" />

      {/* Content */}
      <div className="relative z-10 container-custom text-center pt-32 pb-20">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 mb-10 px-4 py-2 rounded-full border border-border bg-surface/50 backdrop-blur-sm"
        >
          <span className="w-2 h-2 rounded-full bg-accent-cyan animate-pulse" />
          <span className="text-xs font-mono text-text-secondary tracking-widest">
            AVAILABLE FOR NEW PROJECTS
          </span>
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-heading font-extrabold leading-[0.95] mb-8"
          style={{ fontSize: 'clamp(3rem, 8vw, 7rem)' }}
        >
          <span className="block text-text-primary">Building</span>
          <span className="block gradient-text">Intelligent Digital</span>
          <span className="block text-text-primary">Systems.</span>
        </motion.h1>

        {/* Typewriter subtitle */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mb-4 h-8"
        >
          <span className="font-mono text-accent-cyan text-sm tracking-widest">
            {'>'}&nbsp;
            <TypeAnimation
              sequence={[
                'Modern Web Development',
                2000,
                'AI-Powered Automation',
                2000,
                'Career Positioning Systems',
                2000,
                'Scalable Digital Platforms',
                2000,
              ]}
              repeat={Infinity}
              className="terminal-cursor"
            />
          </span>
        </motion.div>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="text-text-secondary text-lg lg:text-xl max-w-2xl mx-auto mb-12 leading-relaxed font-light"
        >
          We design high-performance websites, career positioning systems, and AI-powered
          automation that help individuals and organizations grow faster.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.75, duration: 0.7 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-20"
        >
          <button onClick={scrollToServices} className="btn-primary w-full sm:w-auto">
            <span className="flex items-center gap-2">
              Explore Services <ArrowRight size={16} />
            </span>
          </button>
          <button onClick={scrollToContact} className="btn-outline w-full sm:w-auto">
            Start a Project
          </button>
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="flex items-center justify-center gap-12 pt-8 border-t border-border/30"
        >
          {[
            { value: '40+', label: 'Projects Delivered' },
            { value: '3', label: 'Core Disciplines' },
            { value: '98%', label: 'Client Satisfaction' },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="font-heading text-3xl font-bold stat-number">{stat.value}</div>
              <div className="text-text-muted text-xs font-mono tracking-wider mt-1">{stat.label}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        onClick={scrollToServices}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-text-muted hover:text-accent-cyan transition-colors"
      >
        <span className="text-xs font-mono tracking-[0.3em]">SCROLL</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={18} />
        </motion.div>
      </motion.button>
    </section>
  )
}
