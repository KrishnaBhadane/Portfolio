import { motion, useReducedMotion, useTransform } from 'framer-motion'
import portraitAvif from '../assets/portrait.avif'
import portraitWebp from '../assets/portrait.webp'

export default function Portrait({ pointerX, pointerY, ready = true }) {
  const prefersReducedMotion = useReducedMotion()

  const shiftX = useTransform(pointerX, [-1, 1], [7, -7])
  const shiftY = useTransform(pointerY, [-1, 1], [4, -4])

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      animate={ready || prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
      transition={{ duration: 0.75, delay: 0.56, ease: [0.22, 1, 0.36, 1] }}
      style={prefersReducedMotion ? undefined : { x: shiftX, y: shiftY }}
      className="pointer-events-none absolute bottom-0 left-1/2 z-20 flex -translate-x-1/2 items-end justify-center select-none"
    >
      <div className="relative flex items-end justify-center">
        {/* Blur-free dual-tone rim aura hugging the portrait silhouette */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[8%] left-[2%] h-[76%] w-[56%] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(56, 189, 248, 0.2) 0%, rgba(56, 189, 248, 0.05) 45%, rgba(0, 0, 0, 0) 72%)',
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-[12%] right-[2%] h-[74%] w-[56%] rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(251, 191, 36, 0.2) 0%, rgba(245, 158, 11, 0.05) 45%, rgba(0, 0, 0, 0) 72%)',
          }}
        />

        <picture>
          <source srcSet={portraitAvif} type="image/avif" />
          <img
            src={portraitWebp}
            alt="Krushna Bhadane — Software Engineer and Full Stack Developer"
            width={680}
            height={941}
            loading="eager"
            fetchPriority="high"
            decoding="async"
            draggable={false}
            className="relative h-[67vh] min-h-[450px] max-h-[590px] w-auto max-w-none object-contain object-bottom sm:h-[68vh] sm:max-h-[640px] sm:drop-shadow-[0_12px_36px_rgba(0,0,0,0.85)] md:h-[75vh] md:max-h-[740px] lg:h-[82vh] lg:max-h-[820px]"
          />
        </picture>

        {/* Soft bottom vignette so torso blends seamlessly into the pure black page */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black via-black/45 to-transparent"
        />
      </div>
    </motion.div>
  )
}
