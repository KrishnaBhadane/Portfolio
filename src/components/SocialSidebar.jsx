import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { SOCIAL_LINKS } from '../data/socialLinks'

function SocialIconButton({ item }) {
  const prefersReducedMotion = useReducedMotion()
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className="relative flex items-center justify-center"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Floating Tooltip (left of right-anchored sidebar) */}
      <AnimatePresence>
        {hovered && (
          <motion.span
            role="tooltip"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, x: 6 }}
            animate={{ opacity: 1, x: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: 6 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
            className="pointer-events-none absolute right-full mr-2.5 hidden whitespace-nowrap rounded-full border border-white/15 bg-black/85 px-3 py-1 text-[11px] font-medium tracking-wider text-white backdrop-blur-xl shadow-[0_8px_24px_rgba(0,0,0,0.8)] sm:block"
          >
            {item.name}
          </motion.span>
        )}
      </AnimatePresence>

      <motion.a
        href={item.href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={item.name}
        whileHover={prefersReducedMotion ? undefined : { scale: 1.12 }}
        whileTap={prefersReducedMotion ? undefined : { scale: 0.95 }}
        transition={{ duration: 0.2, ease: 'easeOut' }}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        className="group relative flex h-7 w-7 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-zinc-200 transition-colors duration-300 hover:border-white/35 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70 sm:h-9 sm:w-9 md:h-10 md:w-10 lg:h-10.5 lg:w-10.5"
      >
        {/* Subtle platform ambient glow on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-1 rounded-full opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: item.hoverGlow }}
        />

        <svg
          viewBox={item.viewBox}
          className="relative z-10 h-3 w-3 fill-current sm:h-4 sm:w-4 lg:h-[17px] lg:w-[17px]"
          aria-hidden="true"
        >
          <path d={item.path} />
        </svg>
      </motion.a>
    </div>
  )
}

export default function SocialSidebar() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.aside
      aria-label="Social Links"
      initial={prefersReducedMotion ? false : { opacity: 0, x: 16 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.7, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
      className="fixed right-1.5 top-1/2 z-40 -translate-y-1/2 sm:right-3.5 lg:right-5 xl:right-7"
    >
      <div className="glass-pill-border relative flex flex-col items-center gap-1.5 rounded-full p-1 shadow-[0_18px_55px_rgba(0,0,0,0.85),0_0_24px_rgba(56,189,248,0.1),0_0_24px_rgba(245,176,65,0.1)] sm:gap-2.5 sm:p-2 md:gap-3">
        {/* Top-left blue / bottom-right gold subtle rim reflection */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-2 -left-2 h-9 w-9 rounded-full bg-sky-400/18 blur-xl"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-2 -bottom-2 h-9 w-9 rounded-full bg-amber-400/18 blur-xl"
        />

        {SOCIAL_LINKS.map((item) => (
          <SocialIconButton key={item.id} item={item} />
        ))}
      </div>
    </motion.aside>
  )
}
