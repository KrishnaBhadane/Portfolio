import { motion, useReducedMotion } from 'framer-motion'
import { Mail, MessageCircle } from 'lucide-react'
import { CONTACT_EMAIL, WHATSAPP_URL } from '../data/socialLinks'
import ContactForm from './ContactForm'

export default function ContactSection() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative overflow-hidden bg-black py-16 sm:py-24 lg:py-32"
    >
      {/* Background Orbital Light Trails & Ambient Glows (behind content) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0 select-none">
        <div
          className="absolute -left-24 top-1/5 h-[480px] w-[480px] rounded-full opacity-85 sm:h-[680px] sm:w-[680px]"
          style={{
            background:
              'radial-gradient(circle, rgba(37, 99, 235, 0.24) 0%, rgba(56, 189, 248, 0.08) 42%, rgba(0, 0, 0, 0) 72%)',
          }}
        />
        <div
          className="absolute -right-20 bottom-1/5 h-[480px] w-[480px] rounded-full opacity-85 sm:h-[680px] sm:w-[680px]"
          style={{
            background:
              'radial-gradient(circle, rgba(245, 158, 11, 0.22) 0%, rgba(251, 191, 36, 0.08) 42%, rgba(0, 0, 0, 0) 72%)',
          }}
        />

        {/* Desktop & Tablet Orbital Trails */}
        <svg
          viewBox="0 0 1440 760"
          preserveAspectRatio="xMidYMid slice"
          className="hidden h-full w-full opacity-70 sm:block"
        >
          <defs>
            <linearGradient id="contactBlueTrail" x1="0%" y1="90%" x2="80%" y2="0%">
              <stop offset="0%" stopColor="rgba(56, 189, 248, 0)" />
              <stop offset="45%" stopColor="rgba(56, 189, 248, 0.48)" />
              <stop offset="100%" stopColor="rgba(56, 189, 248, 0)" />
            </linearGradient>
            <linearGradient id="contactGoldTrail" x1="0%" y1="60%" x2="100%" y2="10%">
              <stop offset="0%" stopColor="rgba(245, 158, 11, 0)" />
              <stop offset="50%" stopColor="rgba(251, 191, 36, 0.48)" />
              <stop offset="100%" stopColor="rgba(253, 224, 71, 0.1)" />
            </linearGradient>
          </defs>

          <path
            d="M -40 650 C 120 420, 140 160, 390 -20"
            fill="none"
            stroke="url(#contactBlueTrail)"
            strokeWidth="1.25"
          />
          <path
            d="M 100 660 C 480 710, 1020 690, 1480 510"
            fill="none"
            stroke="url(#contactGoldTrail)"
            strokeWidth="1.4"
          />
        </svg>

        {/* Mobile Orbital Trails */}
        <svg
          viewBox="0 0 400 760"
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full opacity-75 sm:hidden"
        >
          <defs>
            <linearGradient id="mobContactBlue" x1="0%" y1="100%" x2="80%" y2="0%">
              <stop offset="0%" stopColor="rgba(56, 189, 248, 0)" />
              <stop offset="50%" stopColor="rgba(56, 189, 248, 0.52)" />
              <stop offset="100%" stopColor="rgba(56, 189, 248, 0)" />
            </linearGradient>
            <linearGradient id="mobContactGold" x1="0%" y1="50%" x2="100%" y2="10%">
              <stop offset="0%" stopColor="rgba(245, 158, 11, 0)" />
              <stop offset="55%" stopColor="rgba(251, 191, 36, 0.52)" />
              <stop offset="100%" stopColor="rgba(253, 224, 71, 0.12)" />
            </linearGradient>
          </defs>
          <path
            d="M -10 260 C 40 150, 160 65, 380 40"
            fill="none"
            stroke="url(#mobContactBlue)"
            strokeWidth="1.3"
          />
          <path
            d="M 40 720 C 190 695, 320 620, 415 510"
            fill="none"
            stroke="url(#mobContactGold)"
            strokeWidth="1.4"
          />
        </svg>
      </div>

      {/* Symmetric padding on mobile; extra right clearance on tablet/desktop for SocialSidebar */}
      <div className="relative z-10 mx-auto max-w-[1320px] px-5 sm:px-10 md:pr-20 lg:px-14 lg:pr-24">
        <div
          aria-hidden="true"
          className="mb-12 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent sm:mb-20"
        />

        <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Heading & Short Invitation: centered on mobile, left-aligned on desktop */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="relative text-center lg:col-span-5 lg:text-left"
          >
            {/* Delicate orbital ellipse loop behind Contact Me heading */}
            <svg
              aria-hidden="true"
              viewBox="0 0 420 220"
              className="pointer-events-none absolute -top-6 left-1/2 h-40 w-72 -translate-x-1/2 opacity-65 sm:h-52 sm:w-96 lg:-top-8 lg:-left-6 lg:translate-x-0"
            >
              <defs>
                <linearGradient id="contactHeadingOrbit" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="rgba(125, 211, 252, 0.15)" />
                  <stop offset="52%" stopColor="rgba(253, 224, 71, 0.52)" />
                  <stop offset="100%" stopColor="rgba(245, 158, 11, 0.08)" />
                </linearGradient>
              </defs>
              <ellipse
                cx="215"
                cy="115"
                rx="165"
                ry="54"
                transform="rotate(-12 215 115)"
                fill="none"
                stroke="url(#contactHeadingOrbit)"
                strokeWidth="1"
              />
            </svg>

            <h2
              id="contact-heading"
              className="relative font-serif text-[46px] leading-[0.98] font-bold italic tracking-tight sm:text-[62px] lg:text-[70px]"
            >
              <span className="text-chrome-editorial lg:block">Contact </span>
              <span className="text-chrome-editorial lg:block lg:pl-4">Me</span>
            </h2>

            <p className="mx-auto mt-4 max-w-xs text-[15px] font-normal tracking-wide text-zinc-300/90 sm:max-w-md sm:text-lg lg:mx-0 lg:mt-6">
              Let&apos;s build something great together.
            </p>

            {/* Subtle Blue-to-Gold glowing accent */}
            <div
              aria-hidden="true"
              className="mx-auto mt-5 h-[1.5px] w-28 rounded-full bg-gradient-to-r from-sky-400/80 via-white/35 to-amber-300/80 shadow-[0_0_16px_rgba(56,189,248,0.4)] lg:mx-0 lg:mt-6 lg:w-32"
            />

            {/* Direct Email & WhatsApp quick links */}
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <a
                href={`mailto:${CONTACT_EMAIL}`}
                className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-medium text-zinc-200 transition-colors hover:border-sky-400/45 hover:bg-white/[0.08] hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-sky-300" strokeWidth={1.8} />
                <span>{CONTACT_EMAIL}</span>
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-amber-300/25 bg-amber-400/[0.06] px-4 py-2 text-xs font-medium text-amber-100 transition-colors hover:border-amber-300/55 hover:bg-amber-400/[0.12] hover:text-white"
              >
                <MessageCircle className="h-3.5 w-3.5 text-amber-300" strokeWidth={1.8} />
                <span>Message on WhatsApp</span>
              </a>
            </div>
          </motion.div>

          {/* Translucent Glass Contact Form */}
          <div className="lg:col-span-7">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  )
}
