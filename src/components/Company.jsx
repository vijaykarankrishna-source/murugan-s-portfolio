import { motion, useReducedMotion } from 'framer-motion'
import { portfolioConfig } from '../data/portfolioConfig'

export default function Company() {
  const shouldReduceMotion = useReducedMotion()
  const { company } = portfolioConfig

  return (
    <section
      id="company"
      className="relative flex min-h-screen items-center border-b border-[#43555E]/12 py-24 sm:py-28"
    >
      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Editorial Company Story & Pillars */}
          <div className="lg:col-span-7">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#5E7D8B]">
              {company.label}
            </p>

            <motion.h2
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, filter: 'blur(8px)', y: 16 }
              }
              whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="mt-4 font-serif text-4xl font-bold tracking-tight text-[#43555E] sm:text-6xl"
            >
              {company.title}
            </motion.h2>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="mt-6 max-w-2xl text-base font-semibold leading-relaxed text-[#43555E]/85 sm:text-lg"
            >
              {company.description}
            </motion.p>

            <div className="mt-10 divide-y divide-[#43555E]/12 border-y border-[#43555E]/12">
              {company.pillars.map((pillar, idx) => (
                <motion.div
                  key={pillar.index}
                  initial={shouldReduceMotion ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="grid gap-3 py-5 sm:grid-cols-12 sm:items-baseline"
                >
                  <span className="font-mono text-xs font-bold text-[#5E7D8B] sm:col-span-2">
                    {pillar.index}
                  </span>
                  <h3 className="font-serif text-2xl font-bold text-[#43555E] sm:col-span-4">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#43555E]/80 sm:col-span-6">
                    {pillar.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right: Mid-Level Blended Logo Showcase */}
          <motion.div
            initial={
              shouldReduceMotion
                ? false
                : { opacity: 0, scale: 0.96, filter: 'blur(8px)' }
            }
            whileInView={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="relative flex w-full max-w-sm flex-col items-center justify-center border border-[#43555E]/14 bg-[#F7F9F8]/35 p-9 backdrop-blur-sm sm:p-10">
              <span className="absolute top-2.5 left-3 font-mono text-[10px] text-[#5E7D8B]">
                +
              </span>
              <span className="absolute top-2.5 right-3 font-mono text-[10px] text-[#5E7D8B]">
                +
              </span>
              <span className="absolute bottom-2.5 left-3 font-mono text-[10px] text-[#5E7D8B]">
                +
              </span>
              <span className="absolute right-3 bottom-2.5 font-mono text-[10px] text-[#5E7D8B]">
                +
              </span>

              <img
                src={company.logo}
                alt={`${company.name} company logo`}
                className="w-60 max-w-full object-contain mix-blend-multiply sm:w-68"
              />

              <div className="mt-7 flex w-full items-center justify-between border-t border-[#43555E]/12 pt-4 font-mono text-[10px] font-bold tracking-[0.18em] text-[#5E7D8B]">
                <span>{company.name}</span>
                <span>AI &amp; CONTENT</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
