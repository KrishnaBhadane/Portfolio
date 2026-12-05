import { motion, useReducedMotion } from 'framer-motion'
import { TECH_STACK } from '../data/techStack'
import TechIconCard from './TechIconCard'

export default function TechStackSection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.75, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="glass-panel-bento relative flex h-full flex-col justify-between overflow-hidden rounded-[26px] p-7 shadow-[0_24px_80px_rgba(0,0,0,0.85)] sm:rounded-[30px] sm:p-10 lg:p-11"
    >
      {/* Soft edge illumination inside Tech Stack card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(56, 189, 248, 0.14) 0%, rgba(56, 189, 248, 0.03) 45%, rgba(0, 0, 0, 0) 72%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -right-16 h-72 w-72 rounded-full"
        style={{
          background:
            'radial-gradient(circle, rgba(251, 191, 36, 0.18) 0%, rgba(245, 158, 11, 0.04) 45%, rgba(0, 0, 0, 0) 72%)',
        }}
      />

      {/* Subtle diagonal glass light streak */}
      <svg
        aria-hidden="true"
        viewBox="0 0 600 500"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
      >
        <defs>
          <linearGradient id="techCardWave" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(96, 178, 255, 0.14)" />
            <stop offset="55%" stopColor="rgba(255, 255, 255, 0.05)" />
            <stop offset="100%" stopColor="rgba(245, 176, 65, 0.26)" />
          </linearGradient>
        </defs>
        <path
          d="M 120 -20 C 260 110, 430 95, 620 40"
          fill="none"
          stroke="url(#techCardWave)"
          strokeWidth="1.2"
        />
        <path
          d="M 210 510 C 370 430, 500 320, 610 180"
          fill="none"
          stroke="url(#techCardWave)"
          strokeWidth="1"
          opacity="0.7"
        />
      </svg>

      <div className="relative z-10">
        <h2
          id="tech-stack-heading"
          className="font-serif text-[38px] leading-[1.04] font-bold italic tracking-tight whitespace-nowrap sm:text-[50px] lg:text-[54px]"
        >
          <span className="text-chrome-editorial">Tech Stack</span>
        </h2>
      </div>

      <div
        aria-labelledby="tech-stack-heading"
        className="relative z-10 mt-8 grid grid-cols-2 gap-3 min-[380px]:grid-cols-3 sm:mt-10 sm:grid-cols-5 sm:gap-3.5 lg:grid-cols-4 xl:grid-cols-5"
      >
        {TECH_STACK.map((tech, index) => (
          <TechIconCard key={tech.id} tech={tech} index={index} />
        ))}
      </div>
    </motion.div>
  )
}
