import { motion, useReducedMotion } from 'framer-motion'
import { Building2, CheckCircle2, Clock, GraduationCap, Percent } from 'lucide-react'

const STATUS_CONFIG = {
  completed: {
    label: 'Completed',
    badgeClass:
      'border-sky-300/35 bg-sky-400/10 text-sky-200 shadow-[0_0_12px_rgba(56,189,248,0.16)]',
    dotClass: 'bg-sky-300 shadow-[0_0_7px_rgba(125,211,252,0.95)]',
  },
  'in-progress': {
    label: 'In Progress',
    badgeClass:
      'border-amber-300/45 bg-amber-400/12 text-amber-200 shadow-[0_0_14px_rgba(245,176,65,0.22)]',
    dotClass: 'bg-amber-300 shadow-[0_0_8px_rgba(251,191,36,0.98)]',
  },
  upcoming: {
    label: 'Upcoming',
    badgeClass: 'border-white/12 bg-white/[0.04] text-zinc-400',
    dotClass: 'bg-zinc-500',
  },
}

export default function EducationCard({ item, isActive = false }) {
  const prefersReducedMotion = useReducedMotion()
  const config = STATUS_CONFIG[item.status] || STATUS_CONFIG.completed
  const isInProgress = item.status === 'in-progress'
  const isUpcoming = item.status === 'upcoming'
  const hasSemesters = Array.isArray(item.semesters) && item.semesters.length > 0

  return (
    <motion.article
      data-active={isActive ? 'true' : 'false'}
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      style={{
        '--card-border-opacity': isActive ? 0.96 : isUpcoming ? 0.35 : 0.65,
      }}
      className={`glass-editorial-card group relative w-full overflow-hidden rounded-[18px] p-3.5 shadow-[0_16px_46px_rgba(0,0,0,0.85)] transition-transform duration-300 sm:rounded-[24px] sm:p-5.5 ${
        isUpcoming ? 'opacity-75' : ''
      }`}
    >
      {/* Subtle blue-left & gold-right opposite-edge illumination */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -top-14 -left-14 h-44 w-44 rounded-full transition-opacity duration-500 ${
          isActive ? 'opacity-100' : 'opacity-60 group-hover:opacity-95'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.2) 0%, rgba(56, 189, 248, 0.04) 45%, rgba(0, 0, 0, 0) 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -right-14 -bottom-14 h-44 w-44 rounded-full transition-opacity duration-500 ${
          isActive ? 'opacity-100' : 'opacity-60 group-hover:opacity-95'
        }`}
        style={{
          background:
            'radial-gradient(circle, rgba(251, 191, 36, 0.18) 0%, rgba(245, 158, 11, 0.04) 45%, rgba(0, 0, 0, 0) 72%)',
        }}
      />

      <div className="relative z-10">
        {/* Single Minimal Top Row: Title + Compact Status Pill */}
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-serif text-[16px] leading-snug font-semibold italic tracking-tight text-metallic sm:text-[20px]">
            {item.title}
          </h3>

          <span
            className={`inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[9px] font-medium tracking-[0.14em] uppercase sm:px-3 sm:py-1 sm:text-[10px] ${config.badgeClass}`}
          >
            <span
              className={`h-1.5 w-1.5 rounded-full ${config.dotClass} ${
                isInProgress && !prefersReducedMotion ? 'animate-pulse' : ''
              }`}
            />
            <span>{config.label}</span>
          </span>
        </div>

        {/* Minimal Meta Rows (compact on mobile, full on sm+) */}
        <div className="mt-2 space-y-1.5 text-[11.5px] text-zinc-300/90 sm:mt-3 sm:space-y-2 sm:text-[13px]">
          {item.degree ? (
            <div className="hidden items-center gap-2 text-zinc-300/85 sm:flex">
              <GraduationCap className="h-3.5 w-3.5 shrink-0 text-sky-300/75" aria-hidden="true" />
              <span>{item.degree}</span>
            </div>
          ) : null}

          <div className="flex items-center gap-2 text-zinc-300/90">
            <Building2 className="h-3.5 w-3.5 shrink-0 text-sky-300/75" aria-hidden="true" />
            <span className="truncate sm:hidden">{item.shortInstitution || item.institution}</span>
            <span className="hidden sm:inline">{item.institution}</span>
          </div>

          {hasSemesters ? (
            <div className="flex flex-wrap items-center gap-1.5 pt-0.5 sm:gap-2 sm:pt-1">
              {item.semesters.map((sem) => {
                const SemIcon = sem.done ? CheckCircle2 : Clock
                return (
                  <span
                    key={sem.label}
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10.5px] font-medium sm:px-3 sm:py-1 sm:text-[11.5px] ${
                      sem.done
                        ? 'border-sky-300/20 bg-white/[0.04] text-zinc-200'
                        : 'border-amber-300/30 bg-amber-400/[0.08] text-amber-200'
                    }`}
                  >
                    <SemIcon
                      className={`h-3 w-3 ${sem.done ? 'text-sky-300/85' : 'text-amber-300/90'}`}
                      aria-hidden="true"
                    />
                    <span>{sem.label}</span>
                  </span>
                )
              })}
              {item.marks && item.status === 'completed' ? (
                <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 text-[10.5px] font-medium text-amber-200/90 sm:px-3 sm:py-1 sm:text-[11.5px]">
                  <span>{item.marks}</span>
                </span>
              ) : null}
            </div>
          ) : item.marks ? (
            <div className="flex items-center gap-2 font-medium text-zinc-200">
              <Percent className="h-3.5 w-3.5 shrink-0 text-amber-300/85" aria-hidden="true" />
              <span>{item.marks}</span>
            </div>
          ) : null}
        </div>
      </div>
    </motion.article>
  )
}
