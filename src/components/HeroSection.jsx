import { useEffect, useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import BackgroundTypography from './BackgroundTypography'
import LightingEffects from './LightingEffects'
import Portrait from './Portrait'

export default function HeroSection({ onExplore, ready = true }) {
  const prefersReducedMotion = useReducedMotion()

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const pointerX = useSpring(rawX, { stiffness: 75, damping: 24, mass: 0.7 })
  const pointerY = useSpring(rawY, { stiffness: 75, damping: 24, mass: 0.7 })
  const viewportRef = useRef({ w: 1440, h: 900 })

  useEffect(() => {
    if (prefersReducedMotion) return
    const finePointer = window.matchMedia('(pointer: fine) and (hover: hover)')
    if (!finePointer.matches) return

    const updateViewport = () => {
      viewportRef.current = {
        w: Math.max(1, window.innerWidth),
        h: Math.max(1, window.innerHeight),
      }
    }
    updateViewport()

    const handleMouseMove = (e) => {
      const { w, h } = viewportRef.current
      const nx = (e.clientX / w) * 2 - 1
      const ny = (e.clientY / h) * 2 - 1
      rawX.set(nx)
      rawY.set(ny)
    }

    const handleMouseLeave = () => {
      rawX.set(0)
      rawY.set(0)
    }

    window.addEventListener('resize', updateViewport, { passive: true })
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)
    return () => {
      window.removeEventListener('resize', updateViewport)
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
      <LightingEffects ready={ready} />

      {/* Large metallic editorial serif "Krushna" + "BHADANE" behind portrait */}
      <BackgroundTypography pointerX={pointerX} pointerY={pointerY} ready={ready} />

      {/* Centered supplied portrait overlapping the typography */}
      <Portrait pointerX={pointerX} pointerY={pointerY} ready={ready} />

      {/* Step 6: Explore My Work CTA appears last */}
      <div className="relative z-30 mx-auto w-full max-w-[1440px] px-6 pb-5 sm:px-10 sm:pb-12 lg:px-14 lg:pb-16">
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={ready || prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
          transition={{ duration: 0.65, delay: 0.98, ease: [0.22, 1, 0.36, 1] }}
          className="flex justify-center sm:justify-start"
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault()
              onExplore()
            }}
            className="glass-pill-border group inline-flex min-h-[48px] items-center gap-3 rounded-full px-6 py-3 text-sm font-medium tracking-wide text-white shadow-[0_0_28px_rgba(56,189,248,0.18),0_0_28px_rgba(245,176,65,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_34px_rgba(56,189,248,0.3),0_0_34px_rgba(245,176,65,0.3)] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/70 sm:px-7 sm:py-3.5"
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
