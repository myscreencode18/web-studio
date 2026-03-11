import HeroSection from '@/components/sections/HeroSection'
import TrustStrip from '@/components/sections/TrustStrip'
import ServicesSection from '@/components/sections/ServicesSection'
import ProjectsSection from '@/components/sections/ProjectsSection'
import ProcessSection from '@/components/sections/ProcessSection'
import TechSection from '@/components/sections/TechSection'
import AboutSection from '@/components/sections/AboutSection'
import ContactSection from '@/components/sections/ContactSection'

export default function HomePage() {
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
