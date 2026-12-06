import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Menu, X } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ activeSection, onNavigate, ready = true }) {
  const prefersReducedMotion = useReducedMotion()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  const handleLinkClick = (id) => {
    setMobileOpen(false)
    onNavigate(id)
  }

  return (
    <motion.header
      initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
      animate={ready || prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -10 }}
      transition={{ duration: 0.55, delay: 0, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed inset-x-0 top-0 z-50 transition-[padding] duration-400 ${
        scrolled ? 'py-3.5 sm:py-4' : 'py-5 sm:py-7'
      }`}
    >
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-5 sm:px-10 lg:px-14">
        {/* Left: Horizontal Krushna Glass Oval Pill matching header style */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault()
            handleLinkClick('home')
          }}
          aria-label="Krushna Bhadane — Home"
          className="glass-pill-border group relative inline-flex min-h-[48px] items-center rounded-full px-5 py-2 shadow-[0_10px_35px_rgba(0,0,0,0.75),0_0_20px_rgba(56,189,248,0.08),0_0_20px_rgba(245,176,65,0.08)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_10px_35px_rgba(0,0,0,0.8),0_0_26px_rgba(56,189,248,0.18),0_0_26px_rgba(245,176,65,0.18)] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60 sm:px-6 sm:py-2.5"
        >
          <span className="font-serif text-lg font-semibold italic tracking-[0.06em] text-metallic sm:text-[21px]">
            Krushna
          </span>
        </a>

        {/* Center: Floating glassmorphism navigation pill */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center rounded-full border border-white/[0.15] bg-black/55 px-2.5 py-1.5 backdrop-blur-xl shadow-[0_10px_35px_rgba(0,0,0,0.75),inset_0_1px_0_rgba(255,255,255,0.08)]"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  handleLinkClick(item.id)
                }}
                className={`relative inline-flex min-h-[48px] items-center rounded-full px-5 py-2 text-[13.5px] font-medium tracking-wide transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-300/60 ${
                  isActive ? 'text-white' : 'text-zinc-300/75 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navActivePill"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 -z-10 rounded-full border border-white/10"
                    style={{
                      background:
                        'radial-gradient(ellipse at 50% 88%, rgba(245, 176, 65, 0.28) 0%, rgba(255, 255, 255, 0.06) 58%, rgba(0, 0, 0, 0) 100%)',
                    }}
                  />
                )}
                {item.label}
              </a>
            )
          })}
        </nav>

        {/* Right: Let's Talk CTA (desktop) & clean circular Hamburger toggle (mobile) */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              handleLinkClick('contact')
            }}
            className="glass-pill-border group hidden sm:inline-flex min-h-[48px] items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-medium text-white/95 shadow-[0_0_24px_rgba(56,189,248,0.12),0_0_24px_rgba(245,176,65,0.12)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_28px_rgba(56,189,248,0.22),0_0_28px_rgba(245,176,65,0.24)] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60"
          >
            <span>Let&apos;s Talk</span>
            <ArrowRight
              className="h-3.5 w-3.5 text-amber-200/90 transition-transform duration-300 group-hover:translate-x-0.5"
              strokeWidth={1.8}
            />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="glass-pill-border inline-flex h-12 w-12 items-center justify-center rounded-full text-white md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60"
          >
            {mobileOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="mx-5 mt-3 rounded-2xl border border-white/15 bg-black/85 p-4 backdrop-blur-2xl shadow-[0_20px_60px_rgba(0,0,0,0.85)] md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault()
                      handleLinkClick(item.id)
                    }}
                    className={`flex min-h-[48px] items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-white/[0.08] text-white border border-white/10'
                        : 'text-zinc-300/80 hover:bg-white/[0.04] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span className="h-1.5 w-1.5 rounded-full bg-amber-300 shadow-[0_0_8px_rgba(251,191,36,0.9)]" />
                    )}
                  </a>
                )
              })}
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  handleLinkClick('contact')
                }}
                className="glass-pill-border mt-2 flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-medium text-white sm:hidden"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight className="h-4 w-4 text-amber-200" />
              </a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  )
}
