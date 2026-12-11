import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { portfolioConfig } from '../data/portfolioConfig'

export default function Skills() {
  const shouldReduceMotion = useReducedMotion()
  const { skills } = portfolioConfig
  const [activeCategory, setActiveCategory] = useState('all')

  const filtered =
    activeCategory === 'all'
      ? skills.items
      : skills.items.filter((item) => item.category === activeCategory)

  return (
    <section
      id="skills"
      className="flex min-h-screen items-center border-b border-[#43555E]/12 py-24 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5E7D8B]">
              {skills.label}
            </p>
            <h2 className="mt-4 font-serif text-4xl font-bold tracking-tight text-[#43555E] sm:text-6xl">
              {skills.title}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Skill category filter"
            className="flex flex-wrap gap-2"
          >
            {skills.categories.map((cat) => {
              const isActive = activeCategory === cat.id
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={`relative rounded-full px-4 py-1.5 font-mono text-[11px] tracking-[0.12em] transition-colors ${
                    isActive
                      ? 'text-[#F4F6F5]'
                      : 'border border-[#43555E]/16 text-[#43555E]/75 hover:border-[#5E7D8B] hover:text-[#43555E]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skill-filter-pill"
                      transition={
                        shouldReduceMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 360, damping: 30 }
                      }
                      className="absolute inset-0 rounded-full bg-[#43555E]"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Editorial Data Display */}
        <div className="mt-12 grid border-t border-[#43555E]/12 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filtered.map((skill, idx) => (
              <motion.div
                key={skill.name}
                layout={!shouldReduceMotion}
                initial={shouldReduceMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
                className="flex items-baseline justify-between border-b border-[#43555E]/10 px-2 py-5 transition-colors hover:bg-[#F4F6F5]/45 sm:px-4"
              >
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-[10px] text-[#5E7D8B]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className="text-base font-bold text-[#43555E]">
                    {skill.name}
                  </span>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#5E7D8B]">
                  {skill.group}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
