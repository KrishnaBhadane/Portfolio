import { motion, useReducedMotion } from 'framer-motion'

export default function TechIconCard({ tech, index }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.45,
        delay: prefersReducedMotion ? 0 : index * 0.04,
        ease: [0.22, 1, 0.36, 1],
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -3 }}
      className="glass-tech-tile group relative flex flex-col items-center justify-center gap-2.5 overflow-hidden rounded-2xl px-2.5 py-4 transition-shadow duration-300 hover:shadow-[0_10px_28px_rgba(0,0,0,0.65)] sm:py-4.5"
    >
      {/* Subtle brand hover glow behind icon */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
        style={{
          background: `radial-gradient(circle at 50% 42%, ${tech.glow} 0%, rgba(0, 0, 0, 0) 72%)`,
        }}
      />

      <div className="relative z-10 flex h-9 w-9 items-center justify-center transition-transform duration-300 group-hover:scale-105">
        <svg
          viewBox={tech.viewBox}
          className="h-7 w-7 sm:h-8 sm:w-8"
          fill={tech.color}
          aria-hidden="true"
        >
          {tech.paths.map((pathProps, idx) => (
            <path key={idx} {...pathProps} />
          ))}
        </svg>
      </div>

      <span className="relative z-10 text-center text-[11px] font-medium tracking-wide text-zinc-300/85 transition-colors duration-300 group-hover:text-white sm:text-xs">
        {tech.name}
      </span>
    </motion.div>
  )
}
