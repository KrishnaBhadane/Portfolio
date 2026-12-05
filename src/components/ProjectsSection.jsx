import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import campuswapHero from '../assets/projects/campuswap-hero.png'
import kreepycodeHero from '../assets/projects/kreepycode-hero.png'
import polarisHero from '../assets/projects/polaris-hero.png'
import CollapsingCards from './ui/cue-collapsing-cards-accordion'

const PROJECTS = [
  {
    id: 'campuswap',
    wordmark: 'Campuswap',
    year: '2026',
    role: 'Full-Stack Marketplace',
    title: 'Campuswap',
    subtitle: 'Campus-only student marketplace for verified college communities',
    summary:
      'Campus-only marketplace where verified students buy and sell essentials, notes, and electronics with Email OTP verification and WhatsApp handoff.',
    highlights: [
      'Multi-campus isolation with JWT HttpOnly cookies, Argon2 hashing, and 6-digit Email OTP verification',
      'Private college ID upload moderation, automated seller report protection, and full admin dashboard',
      'Image optimization pipeline built with Multer, Sharp, and Cloudinary plus one-tap WhatsApp contact',
    ],
    tags: ['Node.js', 'Express.js', 'MongoDB', 'JavaScript', 'Cloudinary', 'Argon2 / JWT'],
    liveUrl: 'https://campuswap-pi.vercel.app/',
    githubUrl: 'https://github.com/KrishnaBhadane/Campuswap',
    image: campuswapHero,
    accent: 'from-amber-400/20 via-transparent to-sky-400/15',
    backdrop:
      'radial-gradient(circle at 20% 25%, rgba(251, 191, 36, 0.22) 0%, rgba(15, 23, 42, 0.5) 45%, #05070b 100%)',
    orbitPath: 'M -40 360 C 120 180, 380 260, 640 80',
    orbitStroke: 'rgba(251, 191, 36, 0.48)',
    flareX: 160,
    flareY: 160,
    flareColor: '#fbbf24',
  },
  {
    id: 'kreepycode',
    wordmark: 'Kreepycode',
    year: '2026',
    role: 'Freelance Studio & Frontend',
    title: 'Kreepycode Studio',
    subtitle: 'Expressive web design & development studio with playful micro-interactions',
    summary:
      'Independent web design and development studio site pairing bold kinetic typography with custom illustrations and fluid scroll motion.',
    highlights: [
      'Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, and Motion',
      'Custom kinetic hero composition pairing expressive display type with fluid motion primitives',
      'Frontend-first architecture engineered for snappy performance across desktop and mobile viewports',
    ],
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    liveUrl: 'https://kreepycode.vercel.app/',
    githubUrl: null,
    image: kreepycodeHero,
    accent: 'from-sky-400/20 via-transparent to-amber-300/15',
    backdrop:
      'radial-gradient(circle at 78% 28%, rgba(56, 189, 248, 0.2) 0%, rgba(20, 26, 22, 0.55) 45%, #050609 100%)',
    orbitPath: 'M -20 120 C 180 280, 400 110, 640 340',
    orbitStroke: 'rgba(125, 211, 252, 0.48)',
    flareX: 430,
    flareY: 140,
    flareColor: '#38bdf8',
  },
  {
    id: 'polaris',
    wordmark: 'Polaris',
    year: '2026',
    role: 'SIH Full-Stack Platform',
    title: 'POLARIS',
    subtitle: "India's Polar Research Repository for Antarctica, Arctic & Himalaya",
    summary:
      "India's Polar Research Repository uniting Antarctica, Arctic & Himalaya expeditions, station data, and AI-assisted research discovery.",
    highlights: [
      'Full-stack React + TypeScript + Vite client backed by Express, MongoDB (Mongoose), and Cloudinary',
      'Bilingual English / हिंदी experience with interactive polar station cards, expedition timelines, and search',
      'Integrated Google Gemini AI (@google/genai) and Lucide/Recharts views for polar study exploration',
    ],
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Express', 'MongoDB', 'Gemini AI'],
    liveUrl: 'https://polaris-ten-dusky.vercel.app/',
    githubUrl: 'https://github.com/KrishnaBhadane/Polaris',
    image: polarisHero,
    accent: 'from-sky-300/20 via-transparent to-amber-400/15',
    backdrop:
      'radial-gradient(circle at 30% 70%, rgba(56, 189, 248, 0.24) 0%, rgba(15, 23, 42, 0.45) 55%, #040507 100%)',
    orbitPath: 'M 40 460 C 190 220, 390 220, 560 40',
    orbitStroke: 'rgba(147, 197, 253, 0.44)',
    flareX: 280,
    flareY: 230,
    flareColor: '#93c5fd',
  },
]

export default function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion()
  const [selectedProject, setSelectedProject] = useState(null)

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="relative overflow-hidden bg-black py-20 sm:py-28 lg:py-32"
    >
      {/* Subtle Ambient Blue/Gold Lighting Behind Projects */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 select-none">
        <div
          className="absolute -left-24 top-1/4 h-[520px] w-[520px] rounded-full opacity-85 sm:h-[640px] sm:w-[640px]"
          style={{
            background:
              'radial-gradient(circle, rgba(37, 99, 235, 0.2) 0%, rgba(56, 189, 248, 0.07) 42%, rgba(0, 0, 0, 0) 72%)',
          }}
        />
        <div
          className="absolute -right-24 bottom-1/4 h-[520px] w-[520px] rounded-full opacity-85 sm:h-[640px] sm:w-[640px]"
          style={{
            background:
              'radial-gradient(circle, rgba(245, 158, 11, 0.18) 0%, rgba(251, 191, 36, 0.06) 42%, rgba(0, 0, 0, 0) 72%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-10 md:pr-20 lg:px-14 lg:pr-20">
        <div
          aria-hidden="true"
          className="mb-14 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent sm:mb-18"
        />

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="relative"
        >
          <svg
            aria-hidden="true"
            viewBox="0 0 420 220"
            className="pointer-events-none absolute -top-8 -left-6 h-44 w-72 opacity-55 sm:h-52 sm:w-96"
          >
            <defs>
              <linearGradient id="projectsHeadingOrbit" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="rgba(125, 211, 252, 0.15)" />
                <stop offset="52%" stopColor="rgba(253, 224, 71, 0.5)" />
                <stop offset="100%" stopColor="rgba(245, 158, 11, 0.08)" />
              </linearGradient>
            </defs>
            <ellipse
              cx="215"
              cy="115"
              rx="160"
              ry="50"
              transform="rotate(-12 215 115)"
              fill="none"
              stroke="url(#projectsHeadingOrbit)"
              strokeWidth="1"
            />
          </svg>

          <h2
            id="projects-heading"
            className="relative font-serif text-[46px] leading-[0.96] font-bold italic tracking-tight sm:text-[58px] lg:text-[66px]"
          >
            <span className="text-chrome-editorial block">Curated</span>
            <span className="text-chrome-editorial block pl-2 sm:pl-4">Projects</span>
          </h2>

          <div
            aria-hidden="true"
            className="mt-5 h-[1.5px] w-32 rounded-full bg-gradient-to-r from-sky-400/80 via-white/35 to-amber-300/80 shadow-[0_0_16px_rgba(56,189,248,0.4)]"
          />
        </motion.div>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12"
        >
          <CollapsingCards items={PROJECTS} onViewItem={setSelectedProject} />
        </motion.div>
      </div>

      {/* Case Study Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 p-4 backdrop-blur-md"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel-bento relative w-full max-w-lg overflow-hidden rounded-[24px] p-5.5 shadow-[0_24px_85px_rgba(0,0,0,0.92)] sm:rounded-[28px] sm:p-8"
            >
              {/* Subtle blue-left & golden-right glass reflections matching Contact Me panel */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-20 -top-12 h-64 w-64 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(56, 189, 248, 0.16) 0%, rgba(56, 189, 248, 0.04) 45%, rgba(0, 0, 0, 0) 72%)',
                }}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -bottom-16 h-64 w-64 rounded-full"
                style={{
                  background:
                    'radial-gradient(circle, rgba(251, 191, 36, 0.16) 0%, rgba(245, 158, 11, 0.04) 45%, rgba(0, 0, 0, 0) 72%)',
                }}
              />

              <div className="relative z-10">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-[10.5px] font-medium tracking-[0.22em] text-sky-300/80 uppercase">
                      {selectedProject.year} — {selectedProject.role}
                    </p>
                    <h3
                      id="modal-project-title"
                      className="mt-1.5 font-serif text-[28px] leading-tight font-bold italic tracking-tight sm:text-[34px]"
                    >
                      <span className="text-chrome-editorial">{selectedProject.title}</span>
                    </h3>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] text-zinc-300 transition-colors hover:bg-white/10 hover:text-white sm:h-9 sm:w-9"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <p className="mt-3.5 text-[13.5px] leading-relaxed text-zinc-300/90 sm:mt-4 sm:text-[14.5px]">
                  {selectedProject.summary}
                </p>

                <div className="mt-5 border-t border-white/10 pt-4">
                  <h4 className="text-[11px] font-medium tracking-[0.22em] text-zinc-400 uppercase">
                    Tech Stack
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-1.5 sm:gap-2">
                    {selectedProject.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-1 text-[11px] font-medium text-zinc-200 sm:px-3 sm:text-xs"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {(selectedProject.liveUrl || selectedProject.githubUrl) && (
                  <div className="mt-5 flex flex-nowrap items-center gap-2.5 border-t border-white/10 pt-4 sm:mt-6 sm:gap-3 sm:pt-5">
                    {selectedProject.liveUrl && (
                      <a
                        href={selectedProject.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="glass-pill-border inline-flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-xs font-medium tracking-wide whitespace-nowrap text-white shadow-[0_0_20px_rgba(56,189,248,0.14),0_0_20px_rgba(245,176,65,0.14)] transition-transform duration-300 hover:-translate-y-0.5 sm:flex-initial sm:px-5"
                      >
                        <span>Visit Site</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-amber-200" strokeWidth={2} />
                      </a>
                    )}
                    {selectedProject.githubUrl && (
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2.5 text-xs font-medium tracking-wide whitespace-nowrap text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/[0.1] hover:text-white sm:flex-initial sm:px-5"
                      >
                        <svg
                          viewBox="0 0 24 24"
                          fill="currentColor"
                          aria-hidden="true"
                          className="h-3.5 w-3.5 shrink-0"
                        >
                          <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-2.1c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.71 1.26 3.37.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.35.78 1.05.78 2.12v3.14c0 .31.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                        </svg>
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
