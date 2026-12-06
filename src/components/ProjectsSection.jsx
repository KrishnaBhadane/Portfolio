import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight, X } from 'lucide-react'
import { PROJECTS } from '../data/projects'
import { useSectionScrollFade } from '../hooks/useScrollFade'
import CollapsingCards from './ui/cue-collapsing-cards-accordion'

export default function ProjectsSection() {
  const prefersReducedMotion = useReducedMotion()
  const [selectedProject, setSelectedProject] = useState(null)
  const [shouldLoadImages, setShouldLoadImages] = useState(false)
  const { ref: sectionRef, headingStyle, contentStyle } = useSectionScrollFade()

  useEffect(() => {
    const el = sectionRef.current
    if (!el || shouldLoadImages) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadImages(true)
          observer.disconnect()
        }
      },
      { rootMargin: '-1px 0px' }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [sectionRef, shouldLoadImages])

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <section
      ref={sectionRef}
      aria-labelledby="projects-heading"
      className="relative overflow-hidden bg-black py-5 sm:py-28 lg:py-32"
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
          className="mb-4 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent sm:mb-18"
        />

        <motion.div style={headingStyle} className="relative">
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
            <span className="text-chrome-editorial block">Curated</span>{' '}
            <span className="text-chrome-editorial block pl-2 sm:pl-4">Projects</span>
          </h2>

          <div
            aria-hidden="true"
            className="mt-5 h-[1.5px] w-32 rounded-full bg-gradient-to-r from-sky-400/80 via-white/35 to-amber-300/80 shadow-[0_0_16px_rgba(56,189,248,0.4)]"
          />
        </motion.div>

        <motion.div style={contentStyle} className="mt-5 sm:mt-12">
          <CollapsingCards
            items={PROJECTS}
            onViewItem={setSelectedProject}
            shouldLoadImages={shouldLoadImages}
          />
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
                    className="-mr-2 -mt-2 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-zinc-300 transition-colors hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-400/60"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.04] hover:bg-white/10">
                      <X className="h-4 w-4" aria-hidden="true" />
                    </span>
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
                        className="glass-pill-border inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-medium tracking-wide whitespace-nowrap text-white shadow-[0_0_20px_rgba(56,189,248,0.14),0_0_20px_rgba(245,176,65,0.14)] transition-transform duration-300 hover:-translate-y-0.5 sm:flex-initial sm:px-5"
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
                        className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-5 py-2.5 text-xs font-medium tracking-wide whitespace-nowrap text-zinc-200 transition-colors hover:border-white/30 hover:bg-white/[0.1] hover:text-white sm:flex-initial sm:px-5"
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
