import HeroSection from '@/components/sections/HeroSection'
import TrustStrip from '@/components/sections/TrustStrip'
import ServicesSection from '@/components/sections/ServicesSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import ProcessSection from '@/components/sections/ProcessSection'
import TechSection from '@/components/sections/TechSection'
import AboutSection from '@/components/sections/AboutSection'
import ContactSection from '@/components/sections/ContactSection'
import { useEffect } from 'react'

export default function HomePage() {
   useEffect(() => {
    if (window.location.hash === '#contact') {
      const contactSection = document.getElementById('contact')
      if (contactSection) {
        // Timeout ensures the section is rendered before scrolling
        setTimeout(() => {
          contactSection.scrollIntoView({ behavior: 'smooth' })
        }, 100)
      }
    }
  }, [])
  return (
    <main>
      <HeroSection />
      <TrustStrip />
      <ServicesSection />
      <ProjectsSection />
      <ProcessSection />
      <TechSection />
      <AboutSection />
      <ContactSection />
    </main>
  )
}
