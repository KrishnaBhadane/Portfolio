import { motion, useReducedMotion, useTransform } from 'framer-motion'
import portraitImg from '../assets/portrait.png'

export default function Portrait({ pointerX, pointerY }) {
  const prefersReducedMotion = useReducedMotion()

  const shiftX = useTransform(pointerX, [-1, 1], [7, -7])
  const shiftY = useTransform(pointerY, [-1, 1], [4, -4])

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.95, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
      style={prefersReducedMotion ? undefined : { x: shiftX, y: shiftY }}
      className="pointer-events-none absolute bottom-0 left-1/2 z-20 flex -translate-x-1/2 items-end justify-center select-none"
    >
      <div className="relative flex items-end justify-center">
        {/* Subtle dual-tone rim aura hugging the portrait silhouette */}
        <div
          aria-hidden="true"
          className="absolute bottom-[10%] left-[8%] h-[68%] w-[45%] rounded-full bg-sky-500/18 blur-[64px]"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-[14%] right-[8%] h-[66%] w-[45%] rounded-full bg-amber-400/18 blur-[64px]"
        />

        <img
          src={portraitImg}
          alt="Krushna Bhadane portrait"
          draggable={false}
          className="relative h-[67vh] min-h-[450px] max-h-[590px] w-auto max-w-none object-contain object-bottom drop-shadow-[0_12px_45px_rgba(0,0,0,0.9)] sm:h-[68vh] sm:max-h-[640px] md:h-[75vh] md:max-h-[740px] lg:h-[82vh] lg:max-h-[820px]"
        />

        {/* Soft bottom vignette so torso blends seamlessly into the pure black page */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black via-black/45 to-transparent"
        />
      </div>
    </motion.div>
  )
}
