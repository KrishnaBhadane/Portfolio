import campuswapAvif from '../assets/projects/campuswap-hero.avif'
import campuswapHero from '../assets/projects/campuswap-hero.webp'
import kreepycodeAvif from '../assets/projects/kreepycode-hero.avif'
import kreepycodeHero from '../assets/projects/kreepycode-hero.webp'
import polarisAvif from '../assets/projects/polaris-hero.avif'
import polarisHero from '../assets/projects/polaris-hero.webp'

// Modular project showcase dataset. Append new entries here to surface additional work.
export const PROJECTS = [
  {
    id: 'campuswap',
    wordmark: 'Campuswap',
    year: '2026',
    role: 'Full-Stack Academic Marketplace',
    title: 'Campuswap',
    subtitle: 'Campus-only student marketplace for verified college communities',
    summary:
      'Campus-isolated marketplace where verified college students buy and sell textbooks, study notes, calculators, and hostel essentials with Email OTP verification and WhatsApp handoff.',
    highlights: [
      'Multi-campus isolation with JWT HttpOnly cookies, Argon2 hashing, and 6-digit Email OTP verification',
      'Private college ID upload moderation, automated seller report protection, and full admin dashboard',
      'Image optimization pipeline built with Multer, Sharp, and Cloudinary plus one-tap WhatsApp contact',
    ],
    tags: ['JavaScript', 'Node.js', 'Express.js', 'MongoDB', 'Cloudinary', 'Argon2 / JWT'],
    liveUrl: 'https://campuswap-pi.vercel.app/',
    githubUrl: 'https://github.com/KrishnaBhadane/Campuswap',
    imageAvif: campuswapAvif,
    image: campuswapHero,
    imageWidth: 960,
    imageHeight: 540,
    imageAlt: 'Campuswap verified student academic marketplace interface preview',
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
    wordmark: 'KreepyCode',
    year: '2026',
    role: 'Freelance Studio & Frontend',
    title: 'KreepyCode',
    subtitle: 'Independent web design & development studio with playful micro-interactions',
    summary:
      'Independent freelance web design and development studio site built with Next.js App Router, React, TypeScript, Tailwind CSS, and Motion for custom responsive websites.',
    highlights: [
      'Built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, and Motion',
      'Custom kinetic hero composition pairing expressive display type with fluid motion primitives',
      'Frontend-first architecture engineered for snappy performance across desktop and mobile viewports',
    ],
    tags: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Motion'],
    liveUrl: 'https://kreepycode.vercel.app/',
    githubUrl: 'https://github.com/KrishnaBhadane/CRAZYCODE',
    imageAvif: kreepycodeAvif,
    image: kreepycodeHero,
    imageWidth: 960,
    imageHeight: 540,
    imageAlt: 'KreepyCode independent web design and development studio interface preview',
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
    wordmark: 'POLARIS',
    year: '2026',
    role: 'Team MindOrbit · SIH 2026',
    title: 'POLARIS',
    subtitle: 'Integrated Polar Science Outreach & Knowledge Repository with Ask Maya',
    summary:
      "Team MindOrbit's SIH 2026 integrated Polar Science Outreach and Knowledge Repository for Antarctica, Arctic, and Himalaya resources, featuring Ask Maya AI exploration.",
    highlights: [
      'Full-stack React + Vite + TypeScript + Tailwind CSS client backed by Express.js, MongoDB, and Cloudinary',
      'Bilingual English / हिंदी access to Antarctica, Arctic, and Himalaya polar science stations and expeditions',
      'Includes Ask Maya, an AI-assisted polar knowledge interaction feature powered by Google Gemini AI (@google/genai)',
    ],
    tags: ['React', 'TypeScript', 'Vite', 'Express.js', 'MongoDB', 'Tailwind CSS', 'Gemini AI'],
    liveUrl: 'https://polaris-ten-dusky.vercel.app/',
    githubUrl: 'https://github.com/KrishnaBhadane/Polaris',
    imageAvif: polarisAvif,
    image: polarisHero,
    imageWidth: 960,
    imageHeight: 600,
    imageAlt: 'POLARIS integrated polar science outreach and Ask Maya interface preview',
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
