

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Menu, X, Zap, Globe, Briefcase, Infinity, Bot, BarChart3,
  Settings, Rocket, User, TrendingUp, ChevronDown,
} from 'lucide-react'
import { useNavigate, useLocation } from 'react-router-dom'

const serviceLinks = [
  // Featured — Growth System at top with special treatment
  {
    icon: TrendingUp,
    label: 'Growth System',
    desc: 'Website + Leads + WhatsApp + Dashboard',
    href: '/services/growth-system',
    accent: '#f97316',
    featured: true,
  },
  // Core services
  {
    icon: Globe,
    label: 'Web Development',
    desc: 'Websites, portfolios & web apps',
    href: '/services/web-development',
    accent: '#00e5ff',
  },
  // {
  //   icon: Briefcase,
  //   label: 'Career Consulting',
  //   desc: 'Resumes, LinkedIn & job strategy',
  //   href: '/services/career-consulting',
  //   accent: '#7c3aed',
  // },
  {
    icon: Bot,
    label: 'AI Automation',
    desc: 'Agents, workflows & chatbots',
    href: '/services/ai-automation',
    accent: '#4f46e5',
  },
  {
    icon: BarChart3,
    label: 'Data Dashboards',
    desc: 'Business intelligence & analytics',
    href: '/services/data-dashboards',
    accent: '#06b6d4',
  },
  {
    icon: Settings,
    label: 'Internal Tools',
    desc: 'CRMs, portals & custom systems',
    href: '/services/internal-tools',
    accent: '#f59e0b',
  },
  {
    icon: Rocket,
    label: 'Startup MVP',
    desc: 'MVP builds for founders',
    href: '/services/startup-mvp',
    accent: '#10b981',
  },
  {
    icon: User,
    label: 'Personal Digital Assets',
    desc: 'Brand sites & creator platforms',
    href: '/services/personal-digital-assets',
    accent: '#e879f9',
  },
]

const navLinks = [
  { label: 'Work', href: '#projects' },
  { label: 'Process', href: '#process' },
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
        setTimeout(() => { document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' }) }, 300)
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

  const featured = serviceLinks.find(s => s.featured)
  const regular = serviceLinks.filter(s => !s.featured)

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled ? 'py-3 bg-obsidian/90 backdrop-blur-xl border-b border-border/50' : 'py-6'
        }`}
      >
        <div className="container-custom flex items-center justify-between">
          {/* Logo */}
          <button className="flex items-center gap-3 group"
            onClick={() => { navigate('/'); window.scrollTo({ top: 0, behavior: 'smooth' }) }}>
            <div className="relative w-9 h-9 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-br from-accent-indigo to-accent-violet rounded-sm opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 bg-gradient-to-br from-accent-indigo to-accent-violet rounded-sm blur-md opacity-40 group-hover:opacity-70 transition-opacity" />
              <Infinity className="relative z-10 w-5 h-5 text-white" strokeWidth={2.5} />
              {/* <img src="/logo2.png" alt="Logo" className="relative z-10 w-lg h-52 object-contain" /> */}
            </div>
            <div>
              <span className="font-heading font-bold text-lg text-text-primary tracking-tight">CHITRA</span>
              <span className="font-heading font-light text-lg text-accent-cyan ml-1 tracking-tight">PULSE</span>
            </div>
          </button>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-10">
            {/* Services dropdown */}
            <div ref={dropdownRef} className="relative">
              <button
                className="flex items-center gap-1.5 text-text-secondary hover:text-text-primary font-body text-sm tracking-wide transition-colors duration-200 relative group"
                onClick={() => setServicesOpen(!servicesOpen)}
                onMouseEnter={() => setServicesOpen(true)}
              >
                Services
                <ChevronDown size={14} className={`transition-transform duration-200 ${servicesOpen ? 'rotate-180' : ''}`} />
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent-cyan group-hover:w-full transition-all duration-300" />
              </button>

              <AnimatePresence>
                {servicesOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.2 }}
                    className="absolute top-8 left-1/2 -translate-x-1/2 w-88 rounded-sm shadow-2xl overflow-hidden"
                    style={{
                      background: 'rgba(13, 13, 25, 0.97)',
                      backdropFilter: 'blur(24px)',
                      border: '1px solid rgba(30, 30, 50, 0.9)',
                      width: '340px',
                    }}
                    onMouseLeave={() => setServicesOpen(false)}
                  >
                    {/* Featured: Growth System */}
                    {featured && (() => {
                      const Icon = featured.icon
                      return (
                        <div className="p-2 pb-0">
                          <button onClick={() => handleServiceClick(featured.href)}
                            className="w-full flex items-center gap-3 px-3 py-3 rounded-sm text-left transition-all duration-200 mb-1"
                            style={{ background: `${featured.accent}10`, border: `1px solid ${featured.accent}22` }}
                            onMouseEnter={e => {
                              e.currentTarget.style.background = `${featured.accent}16`
                              e.currentTarget.style.borderColor = `${featured.accent}35`
                            }}
                            onMouseLeave={e => {
                              e.currentTarget.style.background = `${featured.accent}10`
                              e.currentTarget.style.borderColor = `${featured.accent}22`
                            }}>
                            <div className="w-8 h-8 rounded-sm flex items-center justify-center flex-shrink-0"
                              style={{ background: `${featured.accent}20` }}>
                              <Icon size={15} style={{ color: featured.accent }} />
                            </div>
                            <div className="flex-1">
                              <div className="flex items-center gap-2">
                                <p className="text-sm font-heading font-bold text-text-primary">{featured.label}</p>
                                <span className="text-xs font-mono px-1.5 py-0.5 rounded-full"
                                  style={{ background: `${featured.accent}20`, color: featured.accent }}>
                                  Popular
                                </span>
                              </div>
                              <p className="text-xs font-light" style={{ color: `${featured.accent}90` }}>{featured.desc}</p>
                            </div>
                          </button>
                        </div>
                      )
                    })()}

                    {/* Divider */}
                    <div className="mx-5 my-2 h-px" style={{ background: 'rgba(30,30,50,0.7)' }} />

                    {/* Regular services */}
                    <div className="p-2 pt-0">
                      {regular.map((link) => {
                        const Icon = link.icon
                        return (
                          <button key={link.href} onClick={() => handleServiceClick(link.href)}
                            className="w-full flex items-center gap-3 px-3 py-2 rounded-sm text-left transition-all duration-200"
                            style={{ background: 'transparent' }}
                            onMouseEnter={e => e.currentTarget.style.background = `${link.accent}08`}
                            onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                            <div className="w-6 h-6 rounded-sm flex items-center justify-center flex-shrink-0"
                              style={{ background: `${link.accent}15`, border: `1px solid ${link.accent}25` }}>
                              <Icon size={12} style={{ color: link.accent }} />
                            </div>
                            <div>
                              <p className="text-sm font-heading font-semibold text-text-primary leading-tight">{link.label}</p>
                              <p className="text-xs text-text-muted font-light">{link.desc}</p>
                            </div>
                          </button>
                        )
                      })}
                    </div>

                    <div className="px-4 py-3" style={{ borderTop: '1px solid rgba(30,30,50,0.7)', background: 'rgba(9,9,15,0.5)' }}>
                      <button onClick={() => { handleNavClick('#services'); setServicesOpen(false) }}
                        className="text-xs font-mono tracking-widest text-text-muted hover:text-accent-cyan transition-colors">
                        VIEW ALL SERVICES →
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {navLinks.map((link) => (
              <button key={link.label} onClick={() => handleNavClick(link.href)}
                className="text-text-secondary hover:text-text-primary font-body text-sm tracking-wide transition-colors duration-200 relative group">
                {link.label}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-accent-cyan group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </div>

          <div className="hidden lg:flex">
            <button onClick={() => handleNavClick('#contact')} className="btn-primary">
              <span>Start a Project</span>
            </button>
          </div>

          <button className="lg:hidden p-2 text-text-secondary hover:text-text-primary"
            onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-obsidian/98 backdrop-blur-2xl flex flex-col overflow-y-auto py-28 px-6 gap-2">
            <p className="font-mono text-xs tracking-[0.3em] text-text-muted uppercase text-center mb-3">Services</p>

            {/* Featured */}
            {featured && (() => {
              const Icon = featured.icon
              return (
                <button onClick={() => handleServiceClick(featured.href)}
                  className="flex items-center gap-3 p-4 rounded-sm mb-2"
                  style={{ background: `${featured.accent}10`, border: `1px solid ${featured.accent}25` }}>
                  <div className="w-10 h-10 rounded-sm flex items-center justify-center flex-shrink-0"
                    style={{ background: `${featured.accent}20` }}>
                    <Icon size={18} style={{ color: featured.accent }} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <p className="font-heading font-bold text-text-primary">{featured.label}</p>
                      <span className="text-xs font-mono px-1.5 py-0.5 rounded-full"
                        style={{ background: `${featured.accent}20`, color: featured.accent }}>Popular</span>
                    </div>
                    <p className="text-xs font-light" style={{ color: `${featured.accent}80` }}>{featured.desc}</p>
                  </div>
                </button>
              )
            })()}

            {regular.map((link) => {
              const Icon = link.icon
              return (
                <button key={link.href} onClick={() => handleServiceClick(link.href)}
                  className="flex items-center gap-3 p-3 rounded-sm"
                  style={{ background: `${link.accent}06`, border: `1px solid ${link.accent}15` }}>
                  <div className="w-8 h-8 rounded-sm flex items-center justify-center flex-shrink-0"
                    style={{ background: `${link.accent}15` }}>
                    <Icon size={14} style={{ color: link.accent }} />
                  </div>
                  <div>
                    <p className="font-heading font-semibold text-text-primary text-sm">{link.label}</p>
                    <p className="text-xs text-text-muted font-light">{link.desc}</p>
                  </div>
                </button>
              )
            })}

            <div className="h-px bg-border my-2" />
            {navLinks.map((link, i) => (
              <motion.button key={link.label}
                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
                onClick={() => handleNavClick(link.href)}
                className="font-heading text-xl font-semibold text-text-primary hover:text-accent-cyan transition-colors text-center py-2">
                {link.label}
              </motion.button>
            ))}
            <button onClick={() => handleNavClick('#contact')} className="btn-primary mt-3 justify-center">
              <span>Start a Project</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
