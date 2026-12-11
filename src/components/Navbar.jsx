import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { portfolioConfig } from '../data/portfolioConfig'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState('about')
  const [mobileOpen, setMobileOpen] = useState(false)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = portfolioConfig.navigation
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        }
      },
      { rootMargin: '-40% 0px -45% 0px', threshold: 0.05 }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'border-b border-[#43555E]/10 bg-[#DCE1E3]/80 backdrop-blur-md'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
      >
        {/* Left: Brand */}
        <a
          href="#home"
          className="font-mono text-xs font-medium tracking-[0.2em] text-[#43555E]"
        >
          {portfolioConfig.identity.name}
        </a>

        {/* Center: Links with subtle animated indicator */}
        <ul className="hidden items-center gap-2 md:flex">
          {portfolioConfig.navigation.map((item, idx) => {
            const isActive = activeId === item.id
            return (
              <li key={item.id} className="flex items-center gap-2">
                {idx > 0 && (
                  <span className="text-[#5E7D8B]/60" aria-hidden="true">
                    ·
                  </span>
                )}
                <a
                  href={item.href}
                  className={`relative px-2 py-1 font-mono text-[11px] tracking-[0.18em] transition-colors ${
                    isActive
                      ? 'text-[#43555E]'
                      : 'text-[#43555E]/60 hover:text-[#43555E]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 360, damping: 32 }
                      }
                      className="absolute right-2 bottom-0 left-2 h-px bg-[#5E7D8B]"
                    />
                  )}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Right: Outlined status button + Mobile trigger */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden rounded-full border border-[#43555E]/25 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#43555E] transition-colors hover:border-[#5E7D8B] hover:bg-[#F4F6F5]/60 sm:inline-flex"
          >
            {portfolioConfig.identity.ctaLabel}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#43555E]/18 text-[#43555E] md:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Full-screen minimal mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={shouldReduceMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 top-16 z-40 flex flex-col justify-between bg-[#DCE1E3] px-6 py-12 md:hidden"
          >
            <ul className="space-y-6">
              {portfolioConfig.navigation.map((item, idx) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-baseline gap-4 font-serif text-4xl text-[#43555E]"
                  >
                    <span className="font-mono text-xs text-[#5E7D8B]">
                      0{idx + 1}
                    </span>
                    <span>{item.label}</span>
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              onClick={() => setMobileOpen(false)}
              className="inline-flex w-fit rounded-full border border-[#43555E]/25 px-5 py-2.5 font-mono text-[11px] tracking-[0.18em] text-[#43555E]"
            >
              {portfolioConfig.identity.ctaLabel}
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
