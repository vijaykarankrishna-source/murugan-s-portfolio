import { useEffect, useState } from 'react'
import { ChevronDown, ChevronUp, Menu, X } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { portfolioConfig } from '../data/portfolioConfig'

export const CHAPTERS = [
  { index: 0, id: 'home', code: '00', label: 'INTRO' },
  { index: 1, id: 'about', code: '01', label: 'ABOUT' },
  { index: 2, id: 'company', code: '02', label: 'SMAT.AI' },
  { index: 3, id: 'skills', code: '03', label: 'SKILLS' },
  { index: 4, id: 'projects', code: '04', label: 'PROJECTS' },
  { index: 5, id: 'learning', code: '05', label: 'NOW' },
  { index: 6, id: 'contact', code: '06', label: 'CONTACT' },
]

export default function HudFrame({ activeChapter, onSelectChapter }) {
  const [mobileOpen, setMobileOpen] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const current = CHAPTERS[activeChapter] || CHAPTERS[0]

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const jumpTo = (idx) => {
    onSelectChapter(idx)
    setMobileOpen(false)
  }

  return (
    <>
      {/* Top Fixed Minimal Header */}
      <header className="fixed top-0 right-0 left-0 z-40 border-b border-[#43555E]/8 bg-[#DFE4E6]/55 backdrop-blur-md">
        <nav
          aria-label="Primary navigation"
          className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 sm:px-8"
        >
          <button
            type="button"
            onClick={() => jumpTo(0)}
            className="flex items-center gap-3 font-mono text-xs font-bold tracking-[0.2em] text-[#43555E]"
          >
            <img
              src={portfolioConfig.identity.companyLogo}
              alt={portfolioConfig.identity.companyName}
              className="h-7 w-auto object-contain mix-blend-multiply"
            />
            <span>{portfolioConfig.identity.name}</span>
            <span className="hidden text-[#5E7D8B] sm:inline">
              // CH. {current.code} · {current.label}
            </span>
          </button>

          <ul className="hidden items-center gap-2 md:flex">
            {CHAPTERS.filter((c) => c.index !== 0 && c.index !== 5).map((item, idx) => {
              const isActive = activeChapter === item.index
              return (
                <li key={item.id} className="flex items-center gap-2">
                  {idx > 0 && (
                    <span className="text-[#5E7D8B]/60" aria-hidden="true">
                      ·
                    </span>
                  )}
                  <button
                    type="button"
                    onClick={() => jumpTo(item.index)}
                    className={`relative px-2 py-1 font-mono text-[11px] font-bold tracking-[0.18em] transition-colors ${
                      isActive
                        ? 'text-[#43555E]'
                        : 'text-[#43555E]/60 hover:text-[#43555E]'
                    }`}
                  >
                    {item.label}
                    {isActive && (
                      <motion.span
                        layoutId="hud-nav-indicator"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 360, damping: 32 }
                        }
                        className="absolute right-2 bottom-0 left-2 h-px bg-[#5E7D8B]"
                      />
                    )}
                  </button>
                </li>
              )
            })}
          </ul>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => jumpTo(6)}
              className="hidden rounded-full border border-[#43555E]/25 px-3.5 py-1.5 font-mono text-[10px] tracking-[0.16em] text-[#43555E] transition-colors hover:border-[#5E7D8B] hover:bg-[#F7F9F8]/60 sm:inline-flex"
            >
              {portfolioConfig.identity.ctaLabel}
            </button>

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
              className="fixed inset-0 top-16 z-40 flex flex-col justify-between bg-[#DFE4E6] px-6 py-12 md:hidden"
            >
              <ul className="space-y-5">
                {CHAPTERS.map((item) => (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => jumpTo(item.index)}
                      className="flex items-baseline gap-4 font-serif text-4xl text-[#43555E]"
                    >
                      <span className="font-mono text-xs text-[#5E7D8B]">
                        {item.code}
                      </span>
                      <span>{item.label}</span>
                    </button>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => jumpTo(6)}
                className="inline-flex w-fit rounded-full border border-[#43555E]/25 px-5 py-2.5 font-mono text-[11px] tracking-[0.18em] text-[#43555E]"
              >
                {portfolioConfig.identity.ctaLabel}
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Left Vertical Chapter Rail (Desktop) */}
      <aside
        aria-label="Chapter progress"
        className="fixed top-1/2 left-5 z-30 hidden -translate-y-1/2 flex-col gap-3.5 xl:flex"
      >
        {CHAPTERS.map((ch) => {
          const isActive = activeChapter === ch.index
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => jumpTo(ch.index)}
              aria-label={`Jump to ${ch.label}`}
              className="group flex items-center gap-2.5 text-left"
            >
              <span
                className={`h-px transition-all duration-300 ${
                  isActive
                    ? 'w-7 bg-[#43555E]'
                    : 'w-3 bg-[#43555E]/25 group-hover:w-5 group-hover:bg-[#5E7D8B]'
                }`}
              />
              <span
                className={`font-mono text-[9px] tracking-[0.18em] transition-opacity ${
                  isActive
                    ? 'text-[#43555E] opacity-100'
                    : 'text-[#5E7D8B] opacity-0 group-hover:opacity-100'
                }`}
              >
                {ch.code}
              </span>
            </button>
          )
        })}
      </aside>

      {/* Bottom Spatial Controls Bar */}
      <div className="pointer-events-none fixed right-0 bottom-0 left-0 z-30 flex items-center justify-between px-5 pb-4 sm:px-8">
        <span className="font-mono text-[10px] tracking-[0.18em] text-[#5E7D8B]">
          SCROLL / ARROWS TO FLY · DRAG 3D
        </span>

        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => jumpTo(Math.max(0, activeChapter - 1))}
            disabled={activeChapter === 0}
            aria-label="Previous chapter"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#43555E]/15 bg-[#F7F9F8]/55 text-[#43555E] backdrop-blur-sm transition-colors hover:border-[#5E7D8B] disabled:opacity-30"
          >
            <ChevronUp className="h-3.5 w-3.5" />
          </button>
          <span className="font-mono text-[10px] tracking-[0.16em] text-[#43555E]">
            {current.code} / 06
          </span>
          <button
            type="button"
            onClick={() => jumpTo(Math.min(CHAPTERS.length - 1, activeChapter + 1))}
            disabled={activeChapter === CHAPTERS.length - 1}
            aria-label="Next chapter"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#43555E]/15 bg-[#F7F9F8]/55 text-[#43555E] backdrop-blur-sm transition-colors hover:border-[#5E7D8B] disabled:opacity-30"
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </>
  )
}
