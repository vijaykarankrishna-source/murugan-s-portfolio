import { motion, useReducedMotion } from 'framer-motion'
import { portfolioConfig } from '../data/portfolioConfig'

export default function Learning() {
  const shouldReduceMotion = useReducedMotion()
  const { learning } = portfolioConfig

  return (
    <section
      id="learning"
      className="flex min-h-screen flex-col justify-center overflow-hidden border-b border-[#43555E]/12 py-24 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5E7D8B]">
          {learning.label}
        </p>

        {/* Oversized moving / editorial text rows with horizontal offset */}
        <div className="mt-10 divide-y divide-[#43555E]/12 border-y border-[#43555E]/12">
          {learning.items.map((item, idx) => {
            const offsetX = idx % 2 === 0 ? -16 : 16
            return (
              <motion.div
                key={item}
                initial={
                  shouldReduceMotion ? false : { opacity: 0, x: offsetX }
                }
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.65,
                  delay: shouldReduceMotion ? 0 : idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                whileHover={shouldReduceMotion ? undefined : { x: 14 }}
                className="flex items-baseline justify-between gap-6 py-6 transition-colors hover:bg-[#F7F9F8]/40 sm:px-4 sm:py-8"
              >
                <span className="font-serif text-3xl font-bold tracking-tight text-[#43555E] sm:text-5xl lg:text-6xl">
                  {item}
                </span>
                <span className="font-mono text-xs text-[#5E7D8B]">
                  0{idx + 1}
                </span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
