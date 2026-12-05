import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

const POINTER_QUERY = '(pointer: fine) and (hover: hover)'
const INTERACTIVE_SELECTOR =
  'a, button, input, textarea, [role="button"], [data-cursor="interactive"]'

function subscribePointer(callback) {
  const mq = window.matchMedia(POINTER_QUERY)
  mq.addEventListener('change', callback)
  return () => mq.removeEventListener('change', callback)
}

function getPointerSnapshot() {
  return window.matchMedia(POINTER_QUERY).matches
}

export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion()
  const hasFinePointer = useSyncExternalStore(subscribePointer, getPointerSnapshot, () => false)
  const enabled = hasFinePointer && !prefersReducedMotion
  const [visible, setVisible] = useState(false)
  const [isInteractive, setIsInteractive] = useState(false)
  const [isPressed, setIsPressed] = useState(false)

  const visibleRef = useRef(false)
  const interactiveRef = useRef(false)
  const lastTargetRef = useRef(null)

  const mouseX = useMotionValue(-200)
  const mouseY = useMotionValue(-200)

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.45 })
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.45 })

  const glowX = useSpring(mouseX, { stiffness: 90, damping: 26, mass: 0.9 })
  const glowY = useSpring(mouseY, { stiffness: 90, damping: 26, mass: 0.9 })

  useEffect(() => {
    if (!enabled) return

    const handleMove = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)

      if (!visibleRef.current) {
        visibleRef.current = true
        setVisible(true)
      }

      const target = e.target
      if (target !== lastTargetRef.current) {
        lastTargetRef.current = target
        const nextInteractive =
          target instanceof Element ? Boolean(target.closest(INTERACTIVE_SELECTOR)) : false
        if (nextInteractive !== interactiveRef.current) {
          interactiveRef.current = nextInteractive
          setIsInteractive(nextInteractive)
        }
      }
    }

    const handleLeave = () => {
      visibleRef.current = false
      setVisible(false)
    }
    const handleEnter = () => {
      visibleRef.current = true
      setVisible(true)
    }
    const handleDown = () => setIsPressed(true)
    const handleUp = () => setIsPressed(false)

    window.addEventListener('mousemove', handleMove, { passive: true })
    document.addEventListener('mouseleave', handleLeave)
    document.addEventListener('mouseenter', handleEnter)
    window.addEventListener('mousedown', handleDown)
    window.addEventListener('mouseup', handleUp)

    return () => {
      window.removeEventListener('mousemove', handleMove)
      document.removeEventListener('mouseleave', handleLeave)
      document.removeEventListener('mouseenter', handleEnter)
      window.removeEventListener('mousedown', handleDown)
      window.removeEventListener('mouseup', handleUp)
    }
  }, [enabled, mouseX, mouseY])

  if (!enabled || !visible) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
    >
      {/* Subtle ambient pointer-following radial glow */}
      <motion.div
        style={{
          x: glowX,
          y: glowY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        className="absolute h-[420px] w-[420px] rounded-full opacity-70"
      >
        <div
          className="h-full w-full rounded-full"
          style={{
            background:
              'radial-gradient(circle, rgba(96, 178, 255, 0.055) 0%, rgba(245, 176, 65, 0.035) 38%, rgba(0, 0, 0, 0) 70%)',
          }}
        />
      </motion.div>

      {/* Outer lagging ring (blur-free for crisp 120fps pointer tracking) */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isPressed ? 0.82 : isInteractive ? 1.55 : 1,
          borderColor: isInteractive
            ? 'rgba(251, 191, 36, 0.65)'
            : 'rgba(255, 255, 255, 0.34)',
          backgroundColor: isInteractive
            ? 'rgba(255, 255, 255, 0.04)'
            : 'rgba(255, 255, 255, 0)',
        }}
        transition={{ duration: 0.16, ease: 'easeOut' }}
        className="absolute h-8 w-8 rounded-full border"
      />

      {/* Crisp inner glowing dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isPressed ? 0.7 : isInteractive ? 0.5 : 1,
        }}
        transition={{ duration: 0.12 }}
        className="absolute h-1.5 w-1.5 rounded-full bg-white shadow-[0_0_10px_rgba(125,211,252,0.85),0_0_18px_rgba(251,191,36,0.45)]"
      />
    </div>
  )
}
