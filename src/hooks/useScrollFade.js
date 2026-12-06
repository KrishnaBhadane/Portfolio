import { useRef } from 'react'
import { useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'

/**
 * Scroll-linked fade-in & fade-out with spring latency (GPU opacity/transform only).
 * Supports standard mid-page sections and bottom-anchored sections (Contact / Footer).
 */
export function useSectionScrollFade({
  bottomAnchored = false,
  offset = bottomAnchored ? ['start 98%', 'start 44%'] : ['start 96%', 'end 4%'],
} = {}) {
  const prefersReducedMotion = useReducedMotion()
  const ref = useRef(null)

  const { scrollYProgress } = useScroll({
    target: ref,
    offset,
  })

  // Dual springs give heading -> content a subtle physical stagger/latency while scrolling
  const leadSpring = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
    restDelta: 0.001,
  })

  const trailSpring = useSpring(scrollYProgress, {
    stiffness: 92,
    damping: 24,
    mass: 0.55,
    restDelta: 0.001,
  })

  const inputRange = bottomAnchored ? [0, 0.72, 1] : [0, 0.2, 0.8, 1]
  const opacityRange = bottomAnchored ? [0.16, 1, 1] : [0.16, 1, 1, 0.16]
  const leadYRange = bottomAnchored ? [18, 0, 0] : [18, 0, 0, -14]
  const trailYRange = bottomAnchored ? [24, 0, 0] : [24, 0, 0, -18]
  const scaleRange = bottomAnchored ? [0.975, 1, 1] : [0.97, 1, 1, 0.975]

  const leadOpacity = useTransform(leadSpring, inputRange, opacityRange)
  const leadY = useTransform(leadSpring, inputRange, leadYRange)

  const trailOpacity = useTransform(trailSpring, inputRange, opacityRange)
  const trailY = useTransform(trailSpring, inputRange, trailYRange)
  const trailScale = useTransform(trailSpring, inputRange, scaleRange)

  if (prefersReducedMotion) {
    return { ref, headingStyle: undefined, contentStyle: undefined }
  }

  return {
    ref,
    headingStyle: { opacity: leadOpacity, y: leadY },
    contentStyle: { opacity: trailOpacity, y: trailY, scale: trailScale },
  }
}
