import { useEffect } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import BackgroundTypography from './BackgroundTypography'
import LightingEffects from './LightingEffects'
import Portrait from './Portrait'

export default function HeroSection({ onExplore }) {
  const prefersReducedMotion = useReducedMotion()

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const pointerX = useSpring(rawX, { stiffness: 75, damping: 24, mass: 0.7 })
  const pointerY = useSpring(rawY, { stiffness: 75, damping: 24, mass: 0.7 })

  useEffect(() => {
    if (prefersReducedMotion) return
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)')
    if (!finePointer.matches) return

    const handleMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth) * 2 - 1
      const ny = (e.clientY / window.innerHeight) * 2 - 1
      rawX.set(nx)
      rawY.set(ny)
    }

    const handleMouseLeave = () => {
      rawX.set(0)
      rawY.set(0)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [prefersReducedMotion, rawX, rawY])

  return (
    <section
      id="home"
      aria-label="Hero"
      className="relative flex h-[100svh] min-h-[640px] max-h-[1080px] w-full flex-col justify-end overflow-hidden bg-black"
    >
      {/* Ambient cinematic lighting, orbital trails & particles */}
      <LightingEffects />

      {/* Large metallic editorial serif "Krushna" + "BHADANE" behind portrait */}
      <BackgroundTypography pointerX={pointerX} pointerY={pointerY} />

      {/* Centered supplied portrait overlapping the typography */}
      <Portrait pointerX={pointerX} pointerY={pointerY} />

      {/* Lower-left CTA on desktop/tablet, cleanly positioned bottom CTA on mobile */}
      <div className="relative z-30 mx-auto w-full max-w-[1440px] px-6 pb-8 sm:px-10 sm:pb-12 lg:px-14 lg:pb-16">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center sm:justify-start"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault()
              onExplore()
            }}
            className="glass-pill-border group inline-flex items-center gap-3 rounded-full px-6 py-3 text-sm font-medium tracking-wide text-white shadow-[0_0_28px_rgba(56,189,248,0.18),0_0_28px_rgba(245,176,65,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_34px_rgba(56,189,248,0.3),0_0_34px_rgba(245,176,65,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/70 sm:px-7 sm:py-3.5"
          >
            <span>Explore My Work</span>
            <ArrowRight
              className="h-4 w-4 text-amber-200/90 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.8}
            />
          </a>
        </motion.div>
      </div>
    </section>
  )
}
