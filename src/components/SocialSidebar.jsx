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
        className="group relative flex h-12 w-12 items-center justify-center rounded-full focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/70"
      >
        <span className="relative flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.04] text-zinc-200 transition-colors duration-300 group-hover:border-white/35 group-hover:text-white sm:h-9.5 sm:w-9.5 lg:h-10 lg:w-10">
          {/* Subtle platform ambient glow on hover */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-1 rounded-full opacity-0 blur-md transition-opacity duration-300 group-hover:opacity-100"
            style={{ background: item.hoverGlow }}
          />

          <svg
            viewBox={item.viewBox}
            className="relative z-10 h-3.5 w-3.5 fill-current sm:h-4 sm:w-4 lg:h-[17px] lg:w-[17px]"
            aria-hidden="true"
          >
            <path d={item.path} />
          </svg>
        </span>
      </motion.a>
    </div>
  )
}

export default function SocialSidebar({ ready = true }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.aside
      aria-label="Social Links"
      initial={prefersReducedMotion ? false : { opacity: 0, x: 12 }}
      animate={ready || prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: 12 }}
      transition={{ duration: 0.6, delay: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className="fixed right-1.5 top-1/2 z-40 -translate-y-1/2 sm:right-3.5 lg:right-5 xl:right-7"
    >
      <div className="glass-pill-border relative flex flex-col items-center gap-0.5 rounded-full p-0.5 shadow-[0_14px_40px_rgba(0,0,0,0.85)] sm:gap-1 sm:p-1">
        {/* Top-left blue / bottom-right gold subtle rim reflection (blur-free radial gradients) */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -top-3 -left-3 h-12 w-12 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(56,189,248,0.22) 0%, rgba(0,0,0,0) 72%)',
          }}
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -right-3 -bottom-3 h-12 w-12 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(251,191,36,0.22) 0%, rgba(0,0,0,0) 72%)',
          }}
        />

        {SOCIAL_LINKS.map((item) => (
          <SocialIconButton key={item.id} item={item} />
        ))}
      </div>
    </motion.aside>
  )
}
