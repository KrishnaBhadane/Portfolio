import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import TechStackSection from './TechStackSection'

export default function AboutSection({ onContact }) {
  const prefersReducedMotion = useReducedMotion()

  const handleContactClick = (e) => {
    e.preventDefault()
    if (onContact) {
      onContact()
    } else {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative overflow-hidden bg-black py-20 sm:py-28 lg:py-32"
    >
      {/* Background Orbital Light Trails & Ambient Glows (zero heavy blur filter layers) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 select-none">
        {/* Left Electric Blue Ambient Light */}
        <div
          className="absolute -left-24 top-1/4 h-[520px] w-[520px] rounded-full opacity-85 sm:h-[680px] sm:w-[680px]"
          style={{
            background:
              'radial-gradient(circle, rgba(37, 99, 235, 0.22) 0%, rgba(56, 189, 248, 0.08) 42%, rgba(0, 0, 0, 0) 72%)',
          }}
        />

        {/* Right Warm Golden Ambient Light */}
        <div
          className="absolute -right-24 bottom-1/5 h-[520px] w-[520px] rounded-full opacity-85 sm:h-[680px] sm:w-[680px]"
          style={{
            background:
              'radial-gradient(circle, rgba(245, 158, 11, 0.2) 0%, rgba(251, 191, 36, 0.08) 42%, rgba(0, 0, 0, 0) 72%)',
          }}
        />

        {/* Thin Curved Orbital Light Trails */}
        <svg
          viewBox="0 0 1440 760"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-90"
        >
          <defs>
            <linearGradient id="aboutBlueOrbit" x1="0%" y1="90%" x2="80%" y2="0%">
              <stop offset="0%" stopColor="rgba(56, 189, 248, 0)" />
              <stop offset="40%" stopColor="rgba(56, 189, 248, 0.52)" />
              <stop offset="70%" stopColor="rgba(186, 230, 253, 0.85)" />
              <stop offset="100%" stopColor="rgba(56, 189, 248, 0)" />
            </linearGradient>
            <linearGradient id="aboutGoldOrbit" x1="0%" y1="50%" x2="100%" y2="10%">
              <stop offset="0%" stopColor="rgba(245, 158, 11, 0)" />
              <stop offset="45%" stopColor="rgba(245, 158, 11, 0.48)" />
              <stop offset="85%" stopColor="rgba(253, 224, 71, 0.86)" />
              <stop offset="100%" stopColor="rgba(245, 158, 11, 0.1)" />
            </linearGradient>
          </defs>

          {/* Left sweeping blue arc */}
          <path
            d="M -40 700 C 80 560, 120 260, 320 -20"
            fill="none"
            stroke="url(#aboutBlueOrbit)"
            strokeWidth="1.25"
          />

          {/* Wide subtle elliptical arc spanning behind both cards */}
          <path
            d="M 180 680 C 440 740, 1020 710, 1470 540"
            fill="none"
            stroke="url(#aboutGoldOrbit)"
            strokeWidth="1.5"
          />
          <path
            d="M -30 210 C 320 40, 1080 60, 1460 270"
            fill="none"
            stroke="rgba(148, 163, 184, 0.12)"
            strokeWidth="0.9"
          />
        </svg>
      </div>

      {/* Main Content Container */}
      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-10 lg:px-14">
        {/* Subtle top hairline separating Hero from About & Tech Stack */}
        <div
          aria-hidden="true"
          className="mb-14 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent sm:mb-18"
        />

        <div className="relative grid grid-cols-1 items-stretch gap-7 lg:grid-cols-2 lg:gap-9">
          {/* Subtle Center 4-point Star Glint Between Cards (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 z-20 hidden -translate-x-1/2 -translate-y-1/2 items-center justify-center lg:flex"
          >
            <div className="relative h-6 w-6">
              <span className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-amber-200/80 to-transparent" />
              <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-gradient-to-r from-transparent via-amber-200/80 to-transparent" />
              <span className="absolute left-1/2 top-1/2 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-amber-100 shadow-[0_0_12px_rgba(251,191,36,0.9)]" />
            </div>
          </div>

          {/* Left Glass Panel: About Me */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="glass-panel-bento relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] p-7 shadow-[0_24px_80px_rgba(0,0,0,0.85)] sm:rounded-[30px] sm:p-10 lg:p-11"
          >
            {/* Soft blue-left and gold-bottom-right internal reflections */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 top-6 h-72 w-72 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(56, 189, 248, 0.18) 0%, rgba(56, 189, 248, 0.04) 45%, rgba(0, 0, 0, 0) 72%)',
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -right-16 h-72 w-72 rounded-full"
              style={{
                background:
                  'radial-gradient(circle, rgba(251, 191, 36, 0.18) 0%, rgba(245, 158, 11, 0.04) 45%, rgba(0, 0, 0, 0) 72%)',
              }}
            />

            {/* Subtle orbital ellipse accent inside About Me card */}
            <svg
              aria-hidden="true"
              viewBox="0 0 600 460"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full opacity-50"
            >
              <defs>
                <linearGradient id="aboutInnerOrbit" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(125, 211, 252, 0.16)" />
                  <stop offset="55%" stopColor="rgba(253, 224, 71, 0.34)" />
                  <stop offset="100%" stopColor="rgba(245, 158, 11, 0.08)" />
                </linearGradient>
              </defs>
              <line
                x1="36"
                y1="52"
                x2="36"
                y2="240"
                stroke="rgba(255, 255, 255, 0.12)"
                strokeWidth="1"
              />
              <ellipse
                cx="260"
                cy="165"
                rx="185"
                ry="62"
                transform="rotate(-12 260 165)"
                fill="none"
                stroke="url(#aboutInnerOrbit)"
                strokeWidth="0.9"
              />
            </svg>

            <div className="relative z-10">
              <h2
                id="about-heading"
                className="font-serif text-[38px] leading-[1.04] font-bold italic tracking-tight whitespace-nowrap sm:text-[50px] lg:text-[54px]"
              >
                <span className="text-chrome-editorial">About Me</span>
              </h2>

              <p className="mt-7 max-w-[54ch] text-[15px] leading-[1.75] text-zinc-300/90 sm:mt-8 sm:text-[15.5px]">
                I&apos;m Krushna Bhadane, a B.Tech Information Technology student passionate about
                technology and software development. I enjoy learning new technologies, building
                practical projects, and turning ideas into useful digital experiences. I&apos;m
                continuously working on improving my development skills and growing as a developer.
              </p>
            </div>

            <div className="relative z-10 mt-8 sm:mt-10">
              <div
                aria-hidden="true"
                className="mb-6 h-px w-full bg-gradient-to-r from-white/25 via-white/10 to-transparent"
              />

              <a
                href="#contact"
                onClick={handleContactClick}
                className="glass-pill-border group inline-flex items-center gap-2.5 rounded-full px-6 py-2.5 text-sm font-medium text-white/95 shadow-[0_0_24px_rgba(56,189,248,0.14),0_0_24px_rgba(245,176,65,0.14)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_0_30px_rgba(56,189,248,0.24),0_0_30px_rgba(245,176,65,0.26)] focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60"
              >
                <span>Let&apos;s Talk</span>
                <ArrowRight
                  className="h-4 w-4 text-amber-200/90 transition-transform duration-300 group-hover:translate-x-0.5"
                  strokeWidth={1.8}
                />
              </a>
            </div>
          </motion.div>

          {/* Right Glass Panel: Tech Stack */}
          <TechStackSection />
        </div>
      </div>
    </section>
  )
}
