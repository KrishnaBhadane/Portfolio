import { motion, useReducedMotion } from 'framer-motion'

const PARTICLES = [
  { id: 1, x: '14%', y: '26%', size: 2, opacity: 0.35, duration: 15, color: 'rgba(125,211,252,0.85)' },
  { id: 2, x: '22%', y: '68%', size: 1.5, opacity: 0.25, duration: 18, color: 'rgba(147,197,253,0.7)' },
  { id: 3, x: '31%', y: '18%', size: 1.5, opacity: 0.22, duration: 20, color: 'rgba(255,255,255,0.65)' },
  { id: 4, x: '68%', y: '22%', size: 2, opacity: 0.3, duration: 17, color: 'rgba(253,230,138,0.8)' },
  { id: 5, x: '78%', y: '64%', size: 1.5, opacity: 0.32, duration: 16, color: 'rgba(251,191,36,0.8)' },
  { id: 6, x: '86%', y: '38%', size: 2, opacity: 0.26, duration: 21, color: 'rgba(253,224,71,0.65)' },
  { id: 7, x: '10%', y: '52%', size: 1.5, opacity: 0.28, duration: 19, color: 'rgba(96,165,250,0.8)' },
  { id: 8, x: '90%', y: '76%', size: 1.5, opacity: 0.24, duration: 14, color: 'rgba(245,158,11,0.75)' },
  { id: 9, x: '42%', y: '14%', size: 1.5, opacity: 0.18, duration: 22, color: 'rgba(255,255,255,0.55)' },
  { id: 10, x: '59%', y: '80%', size: 1.5, opacity: 0.2, duration: 18, color: 'rgba(251,191,36,0.6)' },
]

export default function LightingEffects({ ready = true }) {
  const prefersReducedMotion = useReducedMotion()

  return (
    <motion.div
      aria-hidden="true"
      initial={prefersReducedMotion ? false : { opacity: 0 }}
      animate={ready || prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
      transition={{ duration: 0.65, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Left Electric Blue Atmospheric Glow */}
      <div
        className="absolute -left-32 top-[18%] h-[620px] w-[620px] rounded-full opacity-85 sm:h-[780px] sm:w-[780px]"
        style={{
          background:
            'radial-gradient(circle, rgba(37, 99, 235, 0.24) 0%, rgba(56, 189, 248, 0.09) 40%, rgba(0, 0, 0, 0) 70%)',
        }}
      />

      {/* Right Warm Golden Atmospheric Glow */}
      <div
        className="absolute -right-28 top-[22%] h-[620px] w-[620px] rounded-full opacity-85 sm:h-[780px] sm:w-[780px]"
        style={{
          background:
            'radial-gradient(circle, rgba(245, 158, 11, 0.22) 0%, rgba(251, 191, 36, 0.08) 42%, rgba(0, 0, 0, 0) 70%)',
        }}
      />

      {/* Soft Central Backlight Behind Portrait (Blue Left / Gold Right) */}
      <div
        className="absolute left-1/2 top-[52%] h-[540px] w-[720px] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-75 sm:h-[680px] sm:w-[920px]"
        style={{
          background:
            'radial-gradient(ellipse at 36% 52%, rgba(56, 189, 248, 0.15) 0%, rgba(0, 0, 0, 0) 56%), radial-gradient(ellipse at 65% 52%, rgba(245, 158, 11, 0.15) 0%, rgba(0, 0, 0, 0) 58%)',
        }}
      />

      {/* Curved Orbital Light Trails & Edge Light Rays (Tablet & Desktop, GPU-friendly vector strokes) */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 hidden h-full w-full sm:block"
      >
        <defs>
          <linearGradient id="blueOrbitGrad" x1="0%" y1="90%" x2="80%" y2="0%">
            <stop offset="0%" stopColor="rgba(56, 189, 248, 0)" />
            <stop offset="30%" stopColor="rgba(56, 189, 248, 0.45)" />
            <stop offset="58%" stopColor="rgba(186, 230, 253, 0.92)" />
            <stop offset="85%" stopColor="rgba(56, 189, 248, 0.18)" />
            <stop offset="100%" stopColor="rgba(56, 189, 248, 0)" />
          </linearGradient>

          <linearGradient id="blueBeamGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(186, 230, 253, 0.95)" />
            <stop offset="40%" stopColor="rgba(56, 189, 248, 0.65)" />
            <stop offset="100%" stopColor="rgba(37, 99, 235, 0)" />
          </linearGradient>

          <linearGradient id="goldOrbitGrad" x1="0%" y1="60%" x2="100%" y2="20%">
            <stop offset="0%" stopColor="rgba(245, 158, 11, 0)" />
            <stop offset="35%" stopColor="rgba(245, 158, 11, 0.38)" />
            <stop offset="72%" stopColor="rgba(253, 224, 71, 0.82)" />
            <stop offset="100%" stopColor="rgba(245, 158, 11, 0.12)" />
          </linearGradient>

          <linearGradient id="goldBeamGrad" x1="100%" y1="20%" x2="0%" y2="90%">
            <stop offset="0%" stopColor="rgba(254, 240, 138, 0.95)" />
            <stop offset="45%" stopColor="rgba(245, 158, 11, 0.55)" />
            <stop offset="100%" stopColor="rgba(245, 158, 11, 0)" />
          </linearGradient>

          <radialGradient id="blueFlare" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 1)" />
            <stop offset="22%" stopColor="rgba(125, 211, 252, 0.85)" />
            <stop offset="60%" stopColor="rgba(37, 99, 235, 0.25)" />
            <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
          </radialGradient>
        </defs>

        {/* Left curved electric blue orbital arc + soft layered halo */}
        <path
          d="M 180 680 C 120 420, 270 120, 620 -30"
          fill="none"
          stroke="url(#blueOrbitGrad)"
          strokeWidth="6"
          opacity="0.22"
        />
        <path
          d="M 180 680 C 120 420, 270 120, 620 -30"
          fill="none"
          stroke="url(#blueOrbitGrad)"
          strokeWidth="1.25"
        />

        {/* Secondary faint orbital arc behind center-left */}
        <path
          d="M 110 560 C 260 280, 560 150, 960 190"
          fill="none"
          stroke="rgba(148, 163, 184, 0.11)"
          strokeWidth="0.9"
        />

        {/* Optical pinpoint blue flare along upper-left curve */}
        <g transform="translate(274, 286)">
          <circle r="28" fill="url(#blueFlare)" opacity="0.72" />
          <line x1="-22" y1="0" x2="22" y2="0" stroke="rgba(224,242,254,0.75)" strokeWidth="1" />
          <line x1="0" y1="-16" x2="0" y2="16" stroke="rgba(224,242,254,0.6)" strokeWidth="0.8" />
        </g>

        {/* Lower-left sweeping electric blue light ray */}
        <path
          d="M -30 675 Q 140 755 310 865"
          fill="none"
          stroke="url(#blueBeamGrad)"
          strokeWidth="7"
          opacity="0.22"
        />
        <path
          d="M -30 675 Q 140 755 310 865"
          fill="none"
          stroke="url(#blueBeamGrad)"
          strokeWidth="2.2"
          opacity="0.85"
        />
        <path
          d="M -30 675 Q 140 755 310 865"
          fill="none"
          stroke="rgba(186, 230, 253, 0.75)"
          strokeWidth="0.9"
        />

        {/* Right curved golden orbital trail */}
        <path
          d="M 880 410 C 1070 295, 1270 265, 1480 230"
          fill="none"
          stroke="rgba(251, 191, 36, 0.16)"
          strokeWidth="1"
        />

        {/* Main sweeping lower-right golden light trail */}
        <path
          d="M 915 628 C 1125 655, 1300 605, 1475 505"
          fill="none"
          stroke="url(#goldOrbitGrad)"
          strokeWidth="7"
          opacity="0.22"
        />
        <path
          d="M 915 628 C 1125 655, 1300 605, 1475 505"
          fill="none"
          stroke="url(#goldOrbitGrad)"
          strokeWidth="2.2"
        />
        <path
          d="M 1030 638 C 1210 632, 1355 578, 1475 505"
          fill="none"
          stroke="url(#goldBeamGrad)"
          strokeWidth="1.2"
          opacity="0.9"
        />
      </svg>

      {/* Mobile-tuned Curved Orbital Light Trails */}
      <svg
        viewBox="0 0 400 840"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full sm:hidden"
      >
        <defs>
          <linearGradient id="mobBlueOrbit" x1="0%" y1="90%" x2="80%" y2="0%">
            <stop offset="0%" stopColor="rgba(56, 189, 248, 0)" />
            <stop offset="35%" stopColor="rgba(56, 189, 248, 0.55)" />
            <stop offset="62%" stopColor="rgba(186, 230, 253, 0.9)" />
            <stop offset="100%" stopColor="rgba(56, 189, 248, 0)" />
          </linearGradient>
          <linearGradient id="mobGoldOrbit" x1="15%" y1="50%" x2="100%" y2="20%">
            <stop offset="0%" stopColor="rgba(245, 158, 11, 0)" />
            <stop offset="50%" stopColor="rgba(245, 158, 11, 0.45)" />
            <stop offset="85%" stopColor="rgba(253, 224, 71, 0.85)" />
            <stop offset="100%" stopColor="rgba(245, 158, 11, 0.1)" />
          </linearGradient>
          <radialGradient id="mobBlueFlare" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 255, 255, 1)" />
            <stop offset="28%" stopColor="rgba(125, 211, 252, 0.78)" />
            <stop offset="100%" stopColor="rgba(0, 0, 0, 0)" />
          </radialGradient>
        </defs>

        {/* Left sweeping blue arc behind K */}
        <path
          d="M 28 520 C -5 320, 40 165, 215 65"
          fill="none"
          stroke="url(#mobBlueOrbit)"
          strokeWidth="1.4"
        />
        <g transform="translate(46, 195)">
          <circle r="18" fill="url(#mobBlueFlare)" opacity="0.72" />
          <line x1="-14" y1="0" x2="14" y2="0" stroke="rgba(224,242,254,0.75)" strokeWidth="0.9" />
          <line x1="0" y1="-11" x2="0" y2="11" stroke="rgba(224,242,254,0.6)" strokeWidth="0.75" />
        </g>

        {/* Right sweeping warm gold arc */}
        <path
          d="M 240 315 C 315 280, 370 250, 415 205"
          fill="none"
          stroke="url(#mobGoldOrbit)"
          strokeWidth="1.6"
        />
        <path
          d="M 275 560 C 345 530, 385 480, 415 430"
          fill="none"
          stroke="url(#mobGoldOrbit)"
          strokeWidth="1.2"
          opacity="0.75"
        />
      </svg>

      {/* Subtle Floating Dust Particles (desktop & tablet primarily) */}
      <div className="hidden sm:block">
        {PARTICLES.map((p) => (
          <motion.span
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: p.x,
              top: p.y,
              width: p.size,
              height: p.size,
              backgroundColor: p.color,
              boxShadow: `0 0 ${p.size * 4}px ${p.color}`,
            }}
            initial={{ opacity: p.opacity * 0.6 }}
            animate={
              prefersReducedMotion
                ? { opacity: p.opacity * 0.7 }
                : {
                    y: [0, -18, 6, 0],
                    x: [0, 8, -5, 0],
                    opacity: [p.opacity * 0.45, p.opacity, p.opacity * 0.5],
                  }
            }
            transition={{
              duration: p.duration,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        ))}
      </div>
    </motion.div>
  )
}
