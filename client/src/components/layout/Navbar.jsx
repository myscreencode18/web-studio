// import { useState, useEffect } from 'react'
// import { motion, AnimatePresence } from 'framer-motion'
// import { Menu, X, Zap } from 'lucide-react'

// const navLinks = [
//   { label: 'Services', href: '#services' },
//   { label: 'Work', href: '#projects' },
//   { label: 'Process', href: '#process' },
//   { label: 'Technology', href: '#technology' },
//   { label: 'About', href: '#about' },
// ]   

// export default function Navbar() {
//   const [scrolled, setScrolled] = useState(false)
//   const [menuOpen, setMenuOpen] = useState(false)

//   useEffect(() => {
//     const onScroll = () => setScrolled(window.scrollY > 40)
//     window.addEventListener('scroll', onScroll)
//     return () => window.removeEventListener('scroll', onScroll)
//   }, [])

//   const handleNavClick = (href) => {
//     setMenuOpen(false)
//     const el = document.querySelector(href)
//     if (el) el.scrollIntoView({ behavior: 'smooth' })
//   }

//   return (
//     <>
//       <motion.nav
//         initial={{ y: -80, opacity: 0 }}
//         animate={{ y: 0, opacity: 1 }}
//         transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
//         className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
//           scrolled
//             ? 'py-3 bg-obsidian/90 backdrop-blur-xl border-b border-border/50'
//             : 'py-6'
//         }`}
//       >
//         <div className="container-custom flex items-center justify-between">
//           {/* Logo */}
//           <a
//             href="#"
//             className="flex items-center gap-3 group"
//             onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
//           >
//             <div className="relative w-9 h-9 flex items-center justify-center">
//               <div className="absolute inset-0 bg-gradient-to-br from-accent-indigo to-accent-violet rounded-sm opacity-80 group-hover:opacity-100 transition-opacity" />
//               <div className="absolute inset-0 bg-gradient-to-br from-accent-indigo to-accent-violet rounded-sm blur-md opacity-40 group-hover:opacity-70 transition-opacity" />
//               <Zap className="relative z-10 w-5 h-5 text-white" strokeWidth={2.5} />
//             </div>
//             <div>
//               <span className="font-heading font-bold text-lg text-text-primary tracking-tight">
//                 NEXUS
//               </span>
//               <span className="font-heading font-light text-lg text-accent-cyan ml-1 tracking-tight">
//                 STUDIO
//               </span>
//             </div>
//           </a>

//           {/* Desktop Nav */}
//           <div className="hidden lg:flex items-center gap-10">
//             {navLinks.map((link) => (
//               <button
//                 key={link.label}
//                 onClick={() => handleNavClick(link.href)}
//                 className="text-text-secondary hover:text-text-primary font-body text-sm tracking-wide transition-colors duration-200 relative group"
//               >
//                 {link.label}
//                 <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent-cyan group-hover:w-full transition-all duration-300" />
//               </button>
//             ))}
//           </div>

//           {/* CTA */}
//           <div className="hidden lg:flex items-center gap-4">
//             <button
//               onClick={() => handleNavClick('#contact')}
//               className="btn-primary"
//             >
//               <span>Start a Project</span>
//             </button>
//           </div>

//           {/* Mobile Menu Toggle */}
//           <button
//             className="lg:hidden p-2 text-text-secondary hover:text-text-primary transition-colors"
//             onClick={() => setMenuOpen(!menuOpen)}
//           >
//             {menuOpen ? <X size={22} /> : <Menu size={22} />}
//           </button>
//         </div>
//       </motion.nav>

//       {/* Mobile Menu */}
//       <AnimatePresence>
//         {menuOpen && (
//           <motion.div
//             initial={{ opacity: 0, y: -20 }}
//             animate={{ opacity: 1, y: 0 }}
//             exit={{ opacity: 0, y: -20 }}
//             transition={{ duration: 0.3 }}
//             className="fixed inset-0 z-40 bg-obsidian/98 backdrop-blur-2xl flex flex-col items-center justify-center gap-8"
//           >
//             {navLinks.map((link, i) => (
//               <motion.button
//                 key={link.label}
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: i * 0.07 }}
//                 onClick={() => handleNavClick(link.href)}
//                 className="font-heading text-3xl font-semibold text-text-primary hover:text-accent-cyan transition-colors"
//               >
//                 {link.label}
//               </motion.button>
//             ))}
//             <motion.button
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ delay: 0.4 }}
//               onClick={() => handleNavClick('#contact')}
//               className="btn-primary mt-4"
//             >
//               <span>Start a Project</span>
//             </motion.button>
//           </motion.div>
//         )}
//       </AnimatePresence>
//     </>
//   )
// }

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Zap, Globe, Briefcase, Bot, ChevronDown, Cat, Squirrel, Orbit } from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'

// ── Services dropdown items ────────────────────────────────────────
const serviceLinks = [
  { 
    icon: Globe,
    label: 'Web Development',
    desc: 'Websites, portfolios & web apps',
    href: '/services/web-development',
    accent: '#00e5ff',
  },
  {
    icon: Briefcase,
    label: 'Career Consulting',
    desc: 'Resumes, LinkedIn & job strategy',
    href: '/services/career-consulting',
    accent: '#7c3aed',
  },
  {
    icon: Bot,
    label: 'AI Automation',
    desc: 'Agents, workflows & chatbots',
    href: '/services/ai-automation',
    accent: '#4f46e5',
  },
]

// ── Top-level nav links (no Services — it's a dropdown now) ─────────
const navLinks = [
  { label: 'Work', href: '#projects' },
  { label: 'Process', href: '#process' },
  { label: 'Technology', href: '#technology' },
  { label: 'About', href: '#about' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(false)
  const dropdownRef = useRef(null)
  const navigate = useNavigate()
  const location = useLocation()
  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close dropdown on outside click
  useEffect(() => {
    const handler = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setServicesOpen(false)
      }
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  const handleNavClick = (href) => {
    setMenuOpen(false)
    if (href.startsWith('#')) {
      if (!isHome) {
        navigate('/')
        setTimeout(() => {
          document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
        }, 300)
      } else {
        document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  const handleServiceClick = (href) => {
    setServicesOpen(false)
    setMenuOpen(false)
    navigate(href)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'py-3 bg-obsidian/90 backdrop-blur-xl border-b border-border/50'
            : 'py-6'
        }`}
      >
        <div className="container-custom flex items-center justify-between">
          {/* Logo */}
          <button
            className="flex items-center gap-3 group"
            onClick={() => { navigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }) }}
          >
            <div className="relative w-9 h-9 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-accent-indigo to-accent-violet rounded-sm opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 bg-gradient-to-br from-accent-indigo to-accent-violet rounded-sm blur-md opacity-40 group-hover:opacity-70 transition-opacity" />
              <Orbit className="relative z-10 w-5 h-5 text-white" strokeWidth={2.5} />
            </div>
            <div>
              <span className="font-heading font-bold text-lg text-text-primary tracking-tight">ROVYAN</span>
              <span className="font-heading font-light text-lg text-accent-cyan ml-1 tracking-tight">STUDIO</span>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-10">
            {/* Services dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                className="flex items-center gap-1.5 text-text-secondary hover:text-text-primary font-body text-sm tracking-wide transition-colors duration-200 relative group"
                onClick={() => setServicesOpen(!servicesOpen)}
                onMouseEnter={() => setServicesOpen(true)}
              >
                Services
                <ChevronDown
                  size={14}
                  className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`}
                />
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent-cyan group-hover:w-full transition-all duration-300" />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-8 left-1/2 -translate-x-1/2 w-72 rounded-sm shadow-2xl overflow-hidden"
                    style={{
                      background: 'rgba(13, 13, 25, 0.97)',
                      backdropFilter: 'blur(24px)',
                      border: '1px solid rgba(30, 30, 50, 0.9)',
                    }}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    <div className="p-2">
                      {serviceLinks.map((link) => {
                        const Icon = link.icon
                        return (
                          <button
                            key={link.href}
                            onClick={() => handleServiceClick(link.href)}
                            className="w-full flex items-center gap-3 px-3 py-3 rounded-sm text-left transition-all duration-200 group/item"
                            style={{ background: 'transparent' }}
                            onMouseEnter={e => e.currentTarget.style.background = `${link.accent}08`}
                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}
                          >
                            <div
                              className="w-8 h-8 rounded-sm flex items-center justify-center flex-shrink-0"
                              style={{ background: `${link.accent}15`, border: `1px solid ${link.accent}25` }}
                            >
                              <Icon size={15} style={{ color: link.accent }} />
                            </div>
                            <div>
                              <p className="text-sm font-heading font-semibold text-text-primary">{link.label}</p>
                              <p className="text-xs text-text-muted font-light">{link.desc}</p>
                            </div>
                          </button>
                        )
                      })}
                    </div>
                    <div className="px-4 py-3" style={{ borderTop: '1px solid rgba(30,30,50,0.7)', background: 'rgba(9,9,15,0.5)' }}>
                      <button
                        onClick={() => { handleNavClick('#services'); setServicesOpen(false) }}
                        className="text-xs font-mono tracking-widest text-text-muted hover:text-accent-cyan transition-colors"
                      >
                        VIEW ALL SERVICES →
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Other nav links */}
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => handleNavClick(link.href)}
                className="text-text-secondary hover:text-text-primary font-body text-sm tracking-wide transition-colors duration-200 relative group"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent-cyan group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => handleNavClick('#contact')}
              className="btn-primary"
            >
              <span>Start a Project</span>
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="lg:hidden p-2 text-text-secondary hover:text-text-primary transition-colors"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-obsidian/98 backdrop-blur-2xl flex flex-col items-center justify-center gap-6"
          >
            {/* Services */}
            <div className="flex flex-col items-center gap-3">
              <span className="font-mono text-xs tracking-[0.3em] text-text-muted uppercase">Services</span>
              {serviceLinks.map((link) => (
                <button
                  key={link.href}
                  onClick={() => handleServiceClick(link.href)}
                  className="font-heading text-2xl font-semibold text-text-primary hover:text-accent-cyan transition-colors"
                >
                  {link.label}
                </button>
              ))}
            </div>

            <div className="w-24 h-px bg-border my-2" />

            {navLinks.map((link, i) => (
              <motion.button
                key={link.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.07 }}
                onClick={() => handleNavClick(link.href)}
                className="font-heading text-2xl font-semibold text-text-primary hover:text-accent-cyan transition-colors"
              >
                {link.label}
              </motion.button>
            ))}
            <button onClick={() => handleNavClick('#contact')} className="btn-primary mt-4">
              <span>Start a Project</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
