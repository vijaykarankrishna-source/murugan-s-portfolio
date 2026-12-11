import { useCallback, useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion, useReducedMotion } from 'framer-motion'
import CustomCursor from './components/CustomCursor'
import DissolveFilter from './components/DissolveFilter'
import HudFrame, { CHAPTERS } from './components/HudFrame'
import LoadingScreen from './components/LoadingScreen'
import SpatialStage from './components/SpatialStage'
import Hero from './components/Hero'
import About from './components/About'
import Company from './components/Company'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Learning from './components/Learning'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const shouldReduceMotion = useReducedMotion()
  const [activeChapter, setActiveChapter] = useState(0)
  const [isDissolving, setIsDissolving] = useState(false)
  const scrollContainerRef = useRef(null)
  const lastStepTimeRef = useRef(0)
  const touchStartYRef = useRef(0)

  useEffect(() => {
    if (shouldReduceMotion) return
    setIsDissolving(true)
    const timer = setTimeout(() => setIsDissolving(false), 700)
    return () => clearTimeout(timer)
  }, [activeChapter, shouldReduceMotion])

  const goToChapter = useCallback((nextIndex) => {
    const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, nextIndex))
    setActiveChapter(clamped)
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0
    }
  }, [])

  // Wheel & keyboard & touch-swipe chapter navigation (Igloo-style spatial flight)
  useEffect(() => {
    const stepCooldownMs = 680

    const canStep = (direction) => {
      const container = scrollContainerRef.current
      if (!container) return true
      const { scrollTop, scrollHeight, clientHeight } = container
      const isScrollable = scrollHeight > clientHeight + 4
      if (!isScrollable) return true
      if (direction > 0) return scrollTop + clientHeight >= scrollHeight - 6
      return scrollTop <= 6
    }

    const onWheel = (e) => {
      if (document.body.style.overflow === 'hidden') return
      if (Math.abs(e.deltaY) < 18) return

      const dir = e.deltaY > 0 ? 1 : -1
      if (!canStep(dir)) return

      const now = Date.now()
      if (now - lastStepTimeRef.current < stepCooldownMs) return
      lastStepTimeRef.current = now

      setActiveChapter((prev) => {
        const next = Math.max(0, Math.min(CHAPTERS.length - 1, prev + dir))
        if (next !== prev && scrollContainerRef.current) {
          scrollContainerRef.current.scrollTop = 0
        }
        return next
      })
    }

    const onKeyDown = (e) => {
      if (document.body.style.overflow === 'hidden') return
      if (
        e.target instanceof Element &&
        e.target.closest('input, textarea, select')
      ) {
        return
      }
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        e.preventDefault()
        setActiveChapter((prev) => Math.min(CHAPTERS.length - 1, prev + 1))
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault()
        setActiveChapter((prev) => Math.max(0, prev - 1))
      }
    }

    const onTouchStart = (e) => {
      touchStartYRef.current = e.touches[0]?.clientY || 0
    }

    const onTouchEnd = (e) => {
      if (document.body.style.overflow === 'hidden') return
      const endY = e.changedTouches[0]?.clientY || 0
      const diff = touchStartYRef.current - endY
      if (Math.abs(diff) < 55) return
      const dir = diff > 0 ? 1 : -1
      if (!canStep(dir)) return
      setActiveChapter((prev) =>
        Math.max(0, Math.min(CHAPTERS.length - 1, prev + dir))
      )
    }

    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })

    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd)
    }
  }, [])

  const renderChapter = () => {
    switch (activeChapter) {
      case 0:
        return <Hero onNavigate={goToChapter} />
      case 1:
        return <About />
      case 2:
        return <Company />
      case 3:
        return <Skills />
      case 4:
        return <Projects />
      case 5:
        return <Learning />
      case 6:
        return (
          <>
            <Contact />
            <Footer onBackToTop={() => goToChapter(0)} />
          </>
        )
      default:
        return <Hero onNavigate={goToChapter} />
    }
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative h-screen w-screen overflow-hidden bg-[#DFE4E6] text-[#43555E]">
        <LoadingScreen />
        <CustomCursor />
        <DissolveFilter triggerKey={activeChapter} />

        {/* Persistent full-screen 3D camera-flight WebGL world */}
        <SpatialStage activeChapter={activeChapter} />

        {/* Subtle film grain */}
        <div className="grain-overlay" aria-hidden="true" />

        {/* Fixed spatial HUD */}
        <HudFrame activeChapter={activeChapter} onSelectChapter={goToChapter} />

        {/* Locked-viewport active chamber */}
        <main
          id="main-content"
          ref={scrollContainerRef}
          className="relative z-10 h-full w-full overflow-y-auto overscroll-contain"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeChapter}
              style={
                !shouldReduceMotion && isDissolving
                  ? { filter: 'url(#mist-dissolve)' }
                  : undefined
              }
              initial={
                shouldReduceMotion
                  ? { opacity: 1 }
                  : { opacity: 0, scale: 0.965, y: 20 }
              }
              animate={{
                opacity: 1,
                scale: 1,
                y: 0,
              }}
              exit={
                shouldReduceMotion
                  ? { opacity: 0 }
                  : { opacity: 0, scale: 1.025, y: -20 }
              }
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="min-h-full"
            >
              {renderChapter()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  )
}
