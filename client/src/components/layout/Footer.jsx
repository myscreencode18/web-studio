import { motion } from 'framer-motion'
import { Zap, Github, Linkedin, Mail, Twitter,Infinity, ArrowUpRight, Orbit } from 'lucide-react'
import { useNavigate } from 'react-router-dom';
const footerLinks = {
  Services: [
    { label: 'Web Development', link: '/services/web-development' },
    { label: 'Business Systems', link: '/services/growth-system' },
    { label: 'AI Automation', link: '/services/ai-automation' },
    { label: 'AI Chatbots', link: '/services/ai-automation' },
  ],
  Company: [
    { label: 'About', href: '#about' },
    { label: 'Process', href: '#process' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ],
}

const socials = [
  { icon: Linkedin, href: 'https://www.linkedin.com/in/rahul-gupta-65759b276/', label: 'LinkedIn' },
  { icon: Github, href: 'https://github.com/myscreencode18', label: 'GitHub' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  { icon: Mail, href: 'mailto:hello@chitrapulse.com', label: 'Email' },
]

export default function Footer() {

  const navigate = useNavigate()

//   const handleNavClick = (link) => {
//   if (link.startsWith('/#')) {
//     // Hash link on same page
//     const id = link.split('#')[1];
//     document.querySelector(`#${id}`)?.scrollIntoView({ behavior: 'smooth' });
//     navigate('/'); // navigate to home page first if needed
//   } else {
//     // Route link
//     navigate(link);
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   }
// };
 const handleNavClick = (link, href) => {
    if (link) {
      // Route navigation
      navigate(link)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    } else if (href && href.startsWith('#')) {
      // Scroll to section on home page
      const id = href.substring(1)
      const el = document.getElementById(id)
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' })
      } else {
        // If not on home page, navigate home first
        navigate('/')
        // Wait a tick for DOM to render, then scroll
        setTimeout(() => {
          const el2 = document.getElementById(id)
          if (el2) el2.scrollIntoView({ behavior: 'smooth' })
        }, 50)
      }
    }
  }
  return (
    <footer className="relative border-t border-border/50 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-accent-cyan/30 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[300px] h-[100px] bg-accent-cyan/5 blur-[60px] pointer-events-none" />

      <div className="container-custom py-20">
        <div className="grid lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-6">
              <div className="relative w-9 h-9 flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-br from-accent-indigo to-accent-violet rounded-sm opacity-80" />
                <Infinity className="relative z-10 w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <span className="font-heading font-bold text-lg text-text-primary tracking-tight">CHITRAPULSE</span>
                <span className="font-heading font-light text-lg text-accent-cyan ml-1 tracking-tight">STUDIO</span>
              </div>
            </div>
            <p className="text-text-secondary text-sm font-light leading-relaxed max-w-sm mb-8">
              Building intelligent digital systems for modern professionals and businesses.
              Technology. Strategy. Impact.
            </p>
            {/* Socials */}
            <div className="flex items-center gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 rounded-sm glass-card flex items-center justify-center text-text-muted hover:text-accent-cyan hover:border-accent-cyan/30 transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <p className="font-mono text-xs tracking-[0.25em] text-text-muted uppercase mb-6">
                {category}
              </p>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <button
                      onClick={() => handleNavClick(link.link, link.href)}
                      className="text-sm text-text-secondary hover:text-text-primary transition-colors flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-border/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs font-mono text-text-muted">
            © {new Date().getFullYear()} ChitraPulse Studio. All rights reserved.
          </p>
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
            <span className="text-xs font-mono text-text-muted">Systems operational</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
