import { Suspense, lazy, useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import { MotionConfig, useReducedMotion } from 'framer-motion'
import portraitAvif from './assets/portrait.avif'
import HeroSection from './components/HeroSection'
import Navbar from './components/Navbar'
import SocialSidebar from './components/SocialSidebar'

const PrismCometPreloader = lazy(() => import('./components/ui/prism-comet-preloader'))

const LOADER_SESSION_KEY = 'kb_portfolio_loader_seen'

function hasSeenSessionLoader() {
  if (typeof window === 'undefined') return true
  try {
    return window.sessionStorage.getItem(LOADER_SESSION_KEY) === '1'
  } catch {
    return false
  }
}

function markSessionLoaderSeen() {
  if (typeof window === 'undefined') return
  try {
    window.sessionStorage.setItem(LOADER_SESSION_KEY, '1')
  } catch {
    // Ignore storage restrictions cleanly
  }
}

const CustomCursor = lazy(() => import('./components/CustomCursor'))
const ProjectsSection = lazy(() => import('./components/ProjectsSection'))
const AboutSection = lazy(() => import('./components/AboutSection'))
const EducationSection = lazy(() => import('./components/EducationSection'))
const ContactSection = lazy(() => import('./components/ContactSection'))
const WildHuntFooter = lazy(() => import('./components/ui/wild-hunt-footer'))

const SECTION_IDS = ['home', 'projects', 'about', 'contact']
const POINTER_QUERY = '(pointer: fine) and (hover: hover)'

function subscribePointer(callback) {
  const mq = window.matchMedia(POINTER_QUERY)
  mq.addEventListener('change', callback)
  return () => mq.removeEventListener('change', callback)
}

function getPointerSnapshot() {
  return window.matchMedia(POINTER_QUERY).matches
}

function SectionFallback({ minHeight = 'min-h-[420px]' }) {
  return <div aria-hidden="true" className={`${minHeight} w-full bg-black`} />
}

/**
 * Defers fetching/mounting deep below-the-fold sections until the user scrolls near them
 * (or explicitly navigates to them), saving mobile JS parse/paint overhead on initial load.
 */
function LazyViewportSection({
  id,
  minHeight,
  forceLoad = false,
  rootMargin = '600px 0px',
  idleHydrate = false,
  children,
}) {
  const containerRef = useRef(null)
  const [inRange, setInRange] = useState(false)
  const shouldRender = inRange || forceLoad

  useEffect(() => {
    if (shouldRender) return
    const el = containerRef.current
    if (!el) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setInRange(true)
          observer.disconnect()
        }
      },
      { rootMargin }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [shouldRender, rootMargin])

  useEffect(() => {
    if (shouldRender || !idleHydrate) return
    let idleId
    let timeoutId

    const mountOnIdle = () => setInRange(true)

    if ('requestIdleCallback' in window) {
      idleId = window.requestIdleCallback(mountOnIdle, { timeout: 900 })
    } else {
      timeoutId = window.setTimeout(mountOnIdle, 900)
    }

    return () => {
      if (idleId !== undefined && 'cancelIdleCallback' in window) {
        window.cancelIdleCallback(idleId)
      }
      if (timeoutId !== undefined) {
        window.clearTimeout(timeoutId)
      }
    }
  }, [shouldRender, idleHydrate])

  return (
    <div id={id} ref={containerRef}>
      {shouldRender ? (
        <Suspense fallback={<SectionFallback minHeight={minHeight} />}>{children}</Suspense>
      ) : (
        <SectionFallback minHeight={minHeight} />
      )}
    </div>
  )
}

export default function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [forcedSections, setForcedSections] = useState(() => new Set())
  const prefersReducedMotion = useReducedMotion()
  const [shouldPlayLoader] = useState(() => !hasSeenSessionLoader())
  const [heroReady, setHeroReady] = useState(() => hasSeenSessionLoader())
  const [preloaderDone, setPreloaderDone] = useState(() => hasSeenSessionLoader())
  const [assetsReady, setAssetsReady] = useState(false)
  const hasFinePointer = useSyncExternalStore(subscribePointer, getPointerSnapshot, () => false)
  const effectiveHeroReady = heroReady || Boolean(prefersReducedMotion)
  const showPreloader = shouldPlayLoader && !preloaderDone && !prefersReducedMotion

  // Record the tab-scoped flag immediately when the loader starts
  useEffect(() => {
    if (shouldPlayLoader) {
      markSessionLoaderSeen()
    }
  }, [shouldPlayLoader])

  // Track critical hero assets (portrait + fonts) with a graceful fallback cap so loader never hangs
  useEffect(() => {
    if (!showPreloader) return
    let cancelled = false
    const finish = () => {
      if (!cancelled) setAssetsReady(true)
    }

    const portraitPromise = new Promise((resolve) => {
      const img = new Image()
      img.onload = resolve
      img.onerror = resolve
      img.src = portraitAvif
      if (img.complete) resolve()
    })

    const fontsPromise =
      typeof document !== 'undefined' && document.fonts?.ready
        ? document.fonts.ready.catch(() => {})
        : Promise.resolve()

    const capTimer = setTimeout(finish, 2400)
    Promise.all([portraitPromise, fontsPromise]).then(finish)

    return () => {
      cancelled = true
      clearTimeout(capTimer)
    }
  }, [showPreloader])

  const scrollToSection = useCallback((id) => {
    setActiveSection(id)
    if (id && id !== 'home') {
      setForcedSections((prev) => {
        if (prev.has(id)) return prev
        const next = new Set(prev)
        next.add(id)
        return next
      })
    }
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  useEffect(() => {
    const observers = []

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id)
        }
      },
      {
        rootMargin: '-28% 0px -45% 0px',
        threshold: [0.15, 0.35, 0.6],
      }
    )

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) {
        observer.observe(el)
        observers.push(el)
      }
    })

    return () => {
      observers.forEach((el) => observer.unobserve(el))
      observer.disconnect()
    }
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-black text-white selection:bg-sky-400/25 selection:text-white">
        {showPreloader ? (
          <div className="fixed inset-0 z-[100] touch-none bg-black">
            <Suspense fallback={<div aria-hidden="true" className="h-full w-full bg-black" />}>
              <PrismCometPreloader
                durationMs={1800}
                assetsReady={assetsReady}
                onRevealStart={() => setHeroReady(true)}
                onComplete={() => setPreloaderDone(true)}
              />
            </Suspense>
          </div>
        ) : null}

        {hasFinePointer && !prefersReducedMotion && !showPreloader ? (
          <Suspense fallback={null}>
            <CustomCursor />
          </Suspense>
        ) : null}

        <Navbar
          activeSection={activeSection}
          onNavigate={scrollToSection}
          ready={effectiveHeroReady}
        />
        <SocialSidebar ready={effectiveHeroReady} />

        <main>
          <HeroSection onExplore={() => scrollToSection('projects')} ready={effectiveHeroReady} />

          <LazyViewportSection
            id="projects"
            minHeight="min-h-[480px]"
            rootMargin="-1px 0px"
            forceLoad={forcedSections.has('projects')}
            idleHydrate={effectiveHeroReady}
          >
            <ProjectsSection />
          </LazyViewportSection>

          <LazyViewportSection
            id="about"
            minHeight="min-h-[480px]"
            rootMargin="450px 0px"
            forceLoad={forcedSections.has('about')}
            idleHydrate={effectiveHeroReady}
          >
            <AboutSection onContact={() => scrollToSection('contact')} />
          </LazyViewportSection>

          <LazyViewportSection
            id="education"
            minHeight="min-h-[640px]"
            rootMargin="600px 0px"
            forceLoad={forcedSections.has('education')}
            idleHydrate={effectiveHeroReady}
          >
            <EducationSection />
          </LazyViewportSection>

          <LazyViewportSection
            id="contact"
            minHeight="min-h-[540px]"
            rootMargin="600px 0px"
            forceLoad={forcedSections.has('contact')}
            idleHydrate={effectiveHeroReady}
          >
            <ContactSection />
          </LazyViewportSection>
        </main>

        <LazyViewportSection
          minHeight="min-h-[480px]"
          rootMargin="600px 0px"
          forceLoad={forcedSections.has('contact')}
          idleHydrate={effectiveHeroReady}
        >
          <WildHuntFooter onNavigate={scrollToSection} />
        </LazyViewportSection>
      </div>
    </MotionConfig>
  )
}
