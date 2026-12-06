import { useMemo, useRef } from 'react'
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { Award, BookOpen, Code2, GraduationCap, School } from 'lucide-react'
import { educationTimeline } from '../data/educationTimeline'
import { useSectionScrollFade } from '../hooks/useScrollFade'
import EducationCard from './EducationCard'

const MILESTONE_ICONS = {
  'graduation-cap': GraduationCap,
  school: School,
  'book-open': BookOpen,
  award: Award,
  code: Code2,
}

const SVG_WIDTH = 180
const ROW_HEIGHT = 172
const CENTER_X = SVG_WIDTH / 2
const WAVE_AMP = 42
const ENTRY_Y = 16

function getNodePosition(index) {
  const isLeftBend = index % 2 === 0
  const x = CENTER_X + (isLeftBend ? -WAVE_AMP : WAVE_AMP)
  const y = (index + 0.5) * ROW_HEIGHT
  return { x, y, isLeftBend }
}

function buildSnakePath(count) {
  if (count <= 0) return { d: '', totalHeight: ROW_HEIGHT, nodes: [] }

  const totalHeight = count * ROW_HEIGHT
  const nodes = Array.from({ length: count }, (_, i) => getNodePosition(i))

  const first = nodes[0]
  const firstSpan = first.y - ENTRY_Y
  let d = `M ${CENTER_X} ${ENTRY_Y} C ${CENTER_X} ${ENTRY_Y + firstSpan * 0.42}, ${first.x} ${
    ENTRY_Y + firstSpan * 0.52
  }, ${first.x} ${first.y}`

  for (let i = 0; i < nodes.length - 1; i++) {
    const curr = nodes[i]
    const next = nodes[i + 1]
    const cpOffset = ROW_HEIGHT * 0.48
    d += ` C ${curr.x} ${curr.y + cpOffset}, ${next.x} ${next.y - cpOffset}, ${next.x} ${next.y}`
  }

  const last = nodes[nodes.length - 1]
  const endY = totalHeight - 16
  d += ` C ${last.x} ${last.y + ROW_HEIGHT * 0.48}, ${CENTER_X} ${
    endY - ROW_HEIGHT * 0.36
  }, ${CENTER_X} ${endY}`

  return { d, totalHeight, nodes }
}

function MilestoneNode({ item, alignLeftOnDesktop, isActive }) {
  const prefersReducedMotion = useReducedMotion()
  const Icon = MILESTONE_ICONS[item.icon] || MILESTONE_ICONS['graduation-cap']
  const isInProgress = item.status === 'in-progress'
  const isUpcoming = item.status === 'upcoming'

  return (
    <motion.div
      animate={
        prefersReducedMotion
          ? undefined
          : {
              scale: isActive ? 1.06 : 0.92,
              opacity: isActive ? (isUpcoming ? 0.78 : 1) : 0.48,
            }
      }
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="relative flex items-center justify-center"
    >
      {/* Connector line: right on mobile; alternates left/right on desktop */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 -z-10 h-px -translate-y-1/2 transition-opacity duration-400 ${
          isActive ? 'opacity-100' : 'opacity-35'
        } ${
          alignLeftOnDesktop
            ? 'left-1/2 w-7 bg-gradient-to-r from-sky-300/75 via-amber-200/60 to-transparent sm:w-10 lg:left-auto lg:right-1/2 lg:w-20 lg:bg-gradient-to-l'
            : 'left-1/2 w-7 bg-gradient-to-r from-sky-300/75 via-amber-200/60 to-transparent sm:w-10 lg:w-20'
        }`}
      />

      {/* Glowing star dot along connector */}
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 -z-10 h-1.5 w-1.5 -translate-y-1/2 rounded-full transition-all duration-400 ${
          isActive ? 'scale-100 opacity-100' : 'scale-75 opacity-35'
        } ${
          isInProgress
            ? 'bg-amber-200 shadow-[0_0_10px_rgba(251,191,36,0.95)]'
            : 'bg-sky-200 shadow-[0_0_9px_rgba(125,211,252,0.9)]'
        } ${
          alignLeftOnDesktop
            ? 'left-[calc(50%+18px)] sm:left-[calc(50%+24px)] lg:left-auto lg:right-[calc(50%+44px)]'
            : 'left-[calc(50%+18px)] sm:left-[calc(50%+24px)] lg:left-[calc(50%+44px)]'
        }`}
      />

      {/* Circular Glass Milestone Node (lightweight surface without nested blur filter stall) */}
      <div
        className={`relative flex h-10 w-10 items-center justify-center rounded-full border transition-colors duration-400 sm:h-14 sm:w-14 ${
          isActive
            ? isInProgress
              ? 'border-amber-300/80 bg-[#14100a] shadow-[0_0_28px_rgba(245,176,65,0.45),inset_0_1px_1px_rgba(255,255,255,0.3)]'
              : isUpcoming
                ? 'border-white/25 bg-[#080a0f]'
                : 'border-sky-300/65 bg-[#0a101b] shadow-[0_0_24px_rgba(56,189,248,0.4),inset_0_1px_1px_rgba(255,255,255,0.28)]'
            : 'border-white/15 bg-[#07090e]'
        }`}
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-full"
          style={{
            background:
              'linear-gradient(135deg, rgba(125, 211, 252, 0.24) 0%, transparent 45%, rgba(251, 191, 36, 0.24) 100%)',
          }}
        />
        <Icon
          className={`relative z-10 h-4 w-4 transition-colors duration-300 sm:h-5.5 sm:w-5.5 ${
            !isActive
              ? 'text-zinc-400'
              : isInProgress
                ? 'text-amber-200'
                : isUpcoming
                  ? 'text-zinc-300'
                  : 'text-white'
          }`}
          strokeWidth={1.7}
        />
      </div>
    </motion.div>
  )
}

function MilestoneRow({ item, index, node }) {
  const prefersReducedMotion = useReducedMotion()
  const rowRef = useRef(null)

  const isInView = useInView(rowRef, { amount: 0.34 })

  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start 98%', 'end 2%'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  })

  const rawOpacity = useTransform(smoothProgress, [0, 0.14, 0.86, 1], [0.25, 1, 1, 0.25])
  const rawScale = useTransform(smoothProgress, [0, 0.14, 0.86, 1], [0.96, 1, 1, 0.96])
  const rawY = useTransform(smoothProgress, [0, 0.14, 0.86, 1], [16, 0, 0, -14])

  const cardMotionStyle = prefersReducedMotion
    ? undefined
    : {
        opacity: rawOpacity,
        scale: rawScale,
        y: rawY,
      }

  const isLeftCard = index % 2 === 0
  const leftPct = `${(node.x / SVG_WIDTH) * 100}%`

  return (
    <div
      ref={rowRef}
      className="relative grid min-h-[120px] grid-cols-[54px_1fr] items-center gap-x-2 py-2.5 sm:min-h-[172px] sm:grid-cols-[96px_1fr] sm:gap-x-4 sm:py-3 lg:grid-cols-[1fr_180px_1fr] lg:gap-x-0"
    >
      {/* Single Card Instance — swaps Left (order-1) / Right (order-3) cleanly via CSS grid order */}
      <div
        className={`order-2 flex w-full min-w-0 ${
          isLeftCard ? 'lg:order-1 lg:justify-end lg:pr-5' : 'lg:order-3 lg:justify-start lg:pl-5'
        }`}
      >
        <motion.div style={cardMotionStyle} className="w-full">
          <EducationCard item={item} isActive={isInView} />
        </motion.div>
      </div>

      {/* Snake Track & Circular Glass Milestone Node */}
      <div className="relative order-1 flex h-full w-full items-center justify-center lg:order-2">
        <div
          className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
          style={{ left: leftPct }}
        >
          <MilestoneNode
            item={item}
            alignLeftOnDesktop={isLeftCard}
            isActive={prefersReducedMotion ? true : isInView}
          />
        </div>
      </div>

      {/* Opposite Desktop Balance Slot — Editorial Step Cue preventing blank dark void */}
      <div
        aria-hidden="true"
        className={`hidden lg:flex lg:items-center ${
          isLeftCard
            ? 'lg:order-3 lg:justify-start lg:pl-10'
            : 'lg:order-1 lg:justify-end lg:pr-10'
        }`}
      >
        <motion.div
          style={cardMotionStyle}
          className={`flex flex-col ${isLeftCard ? 'items-start text-left' : 'items-end text-right'}`}
        >
          <span className="font-serif text-[46px] leading-none font-bold italic tracking-tight text-white/[0.12] select-none xl:text-[54px]">
            {item.step}
          </span>
          <span className="mt-1.5 text-[11px] font-medium tracking-[0.22em] text-sky-300/70 uppercase">
            {item.stage}
          </span>
          <span className="mt-1 text-xs font-medium text-amber-200/75">{item.marks}</span>
        </motion.div>
      </div>
    </div>
  )
}

export default function EducationSection() {
  const prefersReducedMotion = useReducedMotion()
  const timelineRef = useRef(null)
  const { ref: headingRef, headingStyle } = useSectionScrollFade({
    offset: ['start 96%', 'end 6%'],
  })

  const { d, totalHeight, nodes } = useMemo(
    () => buildSnakePath(educationTimeline.length),
    []
  )

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 88%', 'end 64%'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  })

  // Clamp strictly [0, 1] and reveal via SVG mask height (eliminates pathLength + non-scaling-stroke start/gap bugs)
  const clampedProgress = useTransform(smoothProgress, (v) => Math.min(1, Math.max(0, v)))
  const maskHeight = useTransform(clampedProgress, [0, 1], [0, totalHeight + 32])
  const resolvedMaskHeight = prefersReducedMotion ? totalHeight + 32 : maskHeight

  return (
    <section
      aria-labelledby="education-heading"
      className="relative overflow-hidden bg-black py-5 sm:py-22 lg:py-26"
    >
      {/* Faint Left Blue & Right Golden/Yellow Ambient Lightings across empty outer spaces */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 select-none">
        <div
          className="absolute -left-28 top-[8%] h-[480px] w-[480px] rounded-full opacity-90 sm:h-[640px] sm:w-[640px]"
          style={{
            background:
              'radial-gradient(circle, rgba(37, 99, 235, 0.22) 0%, rgba(56, 189, 248, 0.08) 42%, rgba(0, 0, 0, 0) 72%)',
          }}
        />
        <div
          className="absolute -left-20 bottom-[10%] h-[440px] w-[440px] rounded-full opacity-80 sm:h-[580px] sm:w-[580px]"
          style={{
            background:
              'radial-gradient(circle, rgba(56, 189, 248, 0.16) 0%, rgba(37, 99, 235, 0.05) 45%, rgba(0, 0, 0, 0) 72%)',
          }}
        />
        <div
          className="absolute -right-24 top-[14%] h-[460px] w-[460px] rounded-full opacity-80 sm:h-[600px] sm:w-[600px]"
          style={{
            background:
              'radial-gradient(circle, rgba(251, 191, 36, 0.16) 0%, rgba(245, 158, 11, 0.05) 45%, rgba(0, 0, 0, 0) 72%)',
          }}
        />
        <div
          className="absolute -right-28 bottom-[8%] h-[480px] w-[480px] rounded-full opacity-90 sm:h-[640px] sm:w-[640px]"
          style={{
            background:
              'radial-gradient(circle, rgba(245, 158, 11, 0.22) 0%, rgba(253, 224, 71, 0.08) 42%, rgba(0, 0, 0, 0) 72%)',
          }}
        />
        <svg
          viewBox="0 0 1440 800"
          preserveAspectRatio="xMidYMid slice"
          className="absolute inset-0 h-full w-full opacity-60"
        >
          <path
            d="M -40 520 C 210 220, 480 260, 560 440 C 610 550, 290 660, -20 680"
            fill="none"
            stroke="rgba(56, 189, 248, 0.2)"
            strokeWidth="1.2"
          />
          <path
            d="M 960 680 C 1180 610, 1340 510, 1480 390"
            fill="none"
            stroke="rgba(251, 191, 36, 0.22)"
            strokeWidth="1.3"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-[1320px] pl-4 pr-12 sm:px-10 md:pr-20 lg:px-14 lg:pr-20">
        <div
          aria-hidden="true"
          className="mb-4 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent sm:mb-12"
        />

        {/* Section Heading (smooth scroll fade-in/out matching timeline cadence) */}
        <motion.div
          ref={headingRef}
          style={headingStyle}
          className="mb-5 flex flex-col items-start sm:mb-10 lg:mb-14 lg:items-center lg:text-center"
        >
          <h2
            id="education-heading"
            className="font-serif text-[38px] leading-[1.04] font-bold italic tracking-tight sm:text-[52px] lg:text-[60px]"
          >
            <span className="text-chrome-editorial">Education &amp; Journey</span>
          </h2>
          <div
            aria-hidden="true"
            className="mt-4 h-[1.5px] w-28 rounded-full bg-gradient-to-r from-sky-400/80 via-white/35 to-amber-300/80 shadow-[0_0_14px_rgba(56,189,248,0.35)]"
          />
        </motion.div>

        {/* Scroll-Driven Glass Snake Timeline */}
        <div ref={timelineRef} className="relative mx-auto max-w-[1180px]">
          {/* Winding Translucent 3D Glass Snake SVG (blur-free layered strokes for 60fps scroll) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-0 w-[54px] sm:w-[96px] lg:left-1/2 lg:w-[180px] lg:-translate-x-1/2"
          >
            <svg
              viewBox={`0 0 ${SVG_WIDTH} ${totalHeight}`}
              preserveAspectRatio="none"
              className="h-full w-full overflow-visible"
            >
              <defs>
                <linearGradient id="snakeAmbientGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(56, 189, 248, 0.55)" />
                  <stop offset="50%" stopColor="rgba(255, 255, 255, 0.14)" />
                  <stop offset="100%" stopColor="rgba(251, 191, 36, 0.55)" />
                </linearGradient>

                <linearGradient id="snakeGlassBody" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(26, 42, 68, 0.68)" />
                  <stop offset="48%" stopColor="rgba(12, 16, 24, 0.78)" />
                  <stop offset="100%" stopColor="rgba(46, 34, 18, 0.66)" />
                </linearGradient>

                <linearGradient id="snakeBlueRim" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(125, 211, 252, 0.9)" />
                  <stop offset="40%" stopColor="rgba(56, 189, 248, 0.32)" />
                  <stop offset="100%" stopColor="rgba(56, 189, 248, 0)" />
                </linearGradient>

                <linearGradient id="snakeGoldRim" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="rgba(251, 191, 36, 0)" />
                  <stop offset="60%" stopColor="rgba(245, 158, 11, 0.32)" />
                  <stop offset="100%" stopColor="rgba(253, 224, 71, 0.9)" />
                </linearGradient>

                <linearGradient id="snakeSpecularCore" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="rgba(186, 230, 253, 0.58)" />
                  <stop offset="50%" stopColor="rgba(255, 255, 255, 0.65)" />
                  <stop offset="100%" stopColor="rgba(253, 230, 138, 0.58)" />
                </linearGradient>

                <linearGradient id="snakeMaskFeathered" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="white" stopOpacity="1" />
                  <stop offset="92%" stopColor="white" stopOpacity="1" />
                  <stop offset="100%" stopColor="white" stopOpacity="0" />
                </linearGradient>

                <mask id="snakeRevealMask" maskUnits="userSpaceOnUse" x="-80" y="-20" width={SVG_WIDTH + 160} height={totalHeight + 60}>
                  <motion.rect
                    x="-80"
                    y="-20"
                    width={SVG_WIDTH + 160}
                    fill="url(#snakeMaskFeathered)"
                    style={{ height: resolvedMaskHeight }}
                  />
                </mask>
              </defs>

              {/* Faint unrevealed track guide */}
              <path
                d={d}
                fill="none"
                stroke="rgba(255, 255, 255, 0.05)"
                strokeWidth="16"
                strokeLinecap="round"
                vectorEffect="non-scaling-stroke"
              />

              {/* Revealed Snake Group — clipped cleanly by animated mask height (zero dasharray bugs) */}
              <g mask="url(#snakeRevealMask)">
                {/* Layer 1: Wide Soft Outer Halo */}
                <path
                  d={d}
                  fill="none"
                  stroke="url(#snakeAmbientGrad)"
                  strokeWidth="34"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                  opacity="0.16"
                />

                {/* Layer 2: Electric Blue Left Rim */}
                <path
                  d={d}
                  fill="none"
                  stroke="url(#snakeBlueRim)"
                  strokeWidth="22"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />

                {/* Layer 3: Warm Golden Right Rim */}
                <path
                  d={d}
                  fill="none"
                  stroke="url(#snakeGoldRim)"
                  strokeWidth="22"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />

                {/* Layer 4: Smoked Translucent Glass Tube Body */}
                <path
                  d={d}
                  fill="none"
                  stroke="url(#snakeGlassBody)"
                  strokeWidth="18"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />

                {/* Layer 5: Crisp Specular Center Glass Highlight */}
                <path
                  d={d}
                  fill="none"
                  stroke="url(#snakeSpecularCore)"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  vectorEffect="non-scaling-stroke"
                />
              </g>
            </svg>
          </div>

          {/* Dynamic Milestone Rows */}
          <div className="relative z-10 flex flex-col">
            {educationTimeline.map((item, index) => (
              <MilestoneRow
                key={item.id}
                item={item}
                index={index}
                node={nodes[index]}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
