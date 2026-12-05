import { useCallback, useEffect, useState } from 'react'
import { MotionConfig } from 'framer-motion'
import AboutSection from './components/AboutSection'
import ContactSection from './components/ContactSection'
import CustomCursor from './components/CustomCursor'
import EducationSection from './components/EducationSection'
import HeroSection from './components/HeroSection'
import Navbar from './components/Navbar'
import ProjectsSection from './components/ProjectsSection'
import SocialSidebar from './components/SocialSidebar'
import WildHuntFooter from './components/ui/wild-hunt-footer'

const SECTION_IDS = ['home', 'projects', 'about', 'contact']

export default function App() {
  const [activeSection, setActiveSection] = useState('home')

  const scrollToSection = useCallback((id) => {
    setActiveSection(id)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  useEffect(() => {
    const observers = []

    const observer = new IntersectionObserver(
      (entries) => {
        // Pick the visible section with highest intersection ratio
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-28% 0px -45% 0px',
        threshold: [0.15, 0.35, 0.6],
      }
    )

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) {
        observer.observe(el)
        observers.push(el)
      }
    })

    return () => {
      observers.forEach((el) => observer.unobserve(el))
      observer.disconnect()
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-black text-white selection:bg-sky-400/25 selection:text-white">
        <CustomCursor />
        <Navbar activeSection={activeSection} onNavigate={scrollToSection} />
        <SocialSidebar />

        <main>
          <HeroSection onExplore={() => scrollToSection('projects')} />
          <ProjectsSection />
          <AboutSection onContact={() => scrollToSection('contact')} />
          <EducationSection />
          <ContactSection />
        </main>

        <WildHuntFooter onNavigate={scrollToSection} />
      </div>
    </MotionConfig>
  )
}
