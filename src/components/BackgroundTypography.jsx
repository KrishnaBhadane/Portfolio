import { motion, useReducedMotion, useTransform } from 'framer-motion'

export default function BackgroundTypography({ pointerX, pointerY }) {
  const prefersReducedMotion = useReducedMotion()

  const shiftX = useTransform(pointerX, [-1, 1], [-14, 14])
  const shiftY = useTransform(pointerY, [-1, 1], [-7, 7])

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.985 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
      style={prefersReducedMotion ? undefined : { x: shiftX, y: shiftY }}
      className="pointer-events-none absolute inset-x-0 top-[14%] z-10 flex flex-col items-center justify-center select-none sm:top-[28%] md:top-[25%] lg:top-[22%]"
    >
      {/* Accessible main display heading for semantics */}
      <h1 className="sr-only">Krushna Bhadane</h1>

      <div className="relative w-[96vw] max-w-[1380px] px-1 sm:px-2">
        <svg
          viewBox="0 0 1240 310"
          className="h-auto w-full overflow-visible"
          aria-hidden="true"
        >
          <defs>
            {/* Horizon-cut liquid chrome gradient: dark smoked steel top -> sharp bright warm-silver bottom */}
            <linearGradient id="krushnaHorizonChrome" x1="0%" y1="10%" x2="0%" y2="92%">
              <stop offset="0%" stopColor="#eef2f7" stopOpacity="0.96" />
              <stop offset="14%" stopColor="#8892a2" stopOpacity="0.94" />
              <stop offset="34%" stopColor="#2f3540" stopOpacity="0.97" />
              <stop offset="48%" stopColor="#12161d" stopOpacity="0.98" />
              <stop offset="53%" stopColor="#6f7684" stopOpacity="0.97" />
              <stop offset="61%" stopColor="#eee7d8" stopOpacity="0.99" />
              <stop offset="80%" stopColor="#c7baa2" stopOpacity="0.96" />
              <stop offset="93%" stopColor="#fff7e8" stopOpacity="0.99" />
              <stop offset="100%" stopColor="#8d826e" stopOpacity="0.95" />
            </linearGradient>

            {/* Horizontal cool-blue (left) to warm-champagne-gold (right) metallic reflection */}
            <linearGradient id="krushnaSideTint" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#7dd3fc" stopOpacity="0.36" />
              <stop offset="28%" stopColor="#93c5fd" stopOpacity="0.14" />
              <stop offset="52%" stopColor="#ffffff" stopOpacity="0.02" />
              <stop offset="76%" stopColor="#fde68a" stopOpacity="0.24" />
              <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.34" />
            </linearGradient>

            {/* Razor-sharp specular bevel stroke around every letter */}
            <linearGradient id="krushnaBevelStroke" x1="0%" y1="20%" x2="100%" y2="80%">
              <stop offset="0%" stopColor="#bae6fd" stopOpacity="0.95" />
              <stop offset="22%" stopColor="#ffffff" stopOpacity="0.9" />
              <stop offset="50%" stopColor="#94a3b8" stopOpacity="0.52" />
              <stop offset="76%" stopColor="#fef3c7" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#fcd34d" stopOpacity="0.94" />
            </linearGradient>

            {/* 3D depth shadow */}
            <filter id="chromeDepthShadow" x="-12%" y="-22%" width="124%" height="144%">
              <feDropShadow dx="0" dy="14" stdDeviation="14" floodColor="#000000" floodOpacity="0.95" />
            </filter>

            {/* Subtle inner bevel sheen */}
            <filter id="chromeInnerBevel" x="-8%" y="-12%" width="116%" height="124%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="1.3" result="blur" />
              <feOffset dx="-1" dy="-1.5" in="blur" result="offsetBlur" />
              <feComposite in="SourceGraphic" in2="offsetBlur" operator="over" />
            </filter>
          </defs>

          {/* Base Sculpted Smoked-Chrome Letters */}
          <text
            x="50%"
            y="224"
            textAnchor="middle"
            fill="url(#krushnaHorizonChrome)"
            stroke="url(#krushnaBevelStroke)"
            strokeWidth="1.35"
            strokeLinejoin="round"
            filter="url(#chromeDepthShadow)"
            style={{
              fontFamily: '"Bodoni Moda", "Playfair Display", Georgia, serif',
              fontStyle: 'italic',
              fontWeight: 700,
              fontSize: '238px',
              letterSpacing: '0.075em',
            }}
          >
            Krushna
          </text>

          {/* Directional Blue-to-Gold Metallic Reflection Wash */}
          <text
            x="50%"
            y="224"
            textAnchor="middle"
            fill="url(#krushnaSideTint)"
            filter="url(#chromeInnerBevel)"
            style={{
              fontFamily: '"Bodoni Moda", "Playfair Display", Georgia, serif',
              fontStyle: 'italic',
              fontWeight: 700,
              fontSize: '238px',
              letterSpacing: '0.075em',
              mixBlendMode: 'screen',
            }}
          >
            Krushna
          </text>
        </svg>

        {/* Widely spaced uppercase metallic surname directly under "shna" on desktop, centered on mobile */}
        <div className="mt-1 flex justify-center sm:-mt-2 sm:justify-end sm:pr-[8%] md:-mt-4 md:pr-[10%]">
          <div className="flex items-center gap-3.5 text-[13px] font-medium tracking-[0.5em] uppercase sm:text-sm md:text-[16px] md:tracking-[0.58em]">
            <span className="inline-block h-[1px] w-5 bg-gradient-to-r from-transparent via-zinc-400/70 to-zinc-200/90 sm:w-7" />
            <span className="text-metallic">Bhadane</span>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
