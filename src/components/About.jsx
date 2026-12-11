import { motion, useReducedMotion } from 'framer-motion'
import { portfolioConfig } from '../data/portfolioConfig'

export default function About() {
  const shouldReduceMotion = useReducedMotion()
  const { about } = portfolioConfig
  const words = about.content.split(' ')

  return (
    <section
      id="about"
      className="flex min-h-screen items-center border-b border-[#43555E]/12 py-24 sm:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left: Label, Title, Side Metadata */}
          <div className="flex flex-col justify-between lg:col-span-4">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#5E7D8B]">
                {about.label}
              </p>
              <motion.h2
                initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 font-serif text-4xl font-bold tracking-tight text-[#43555E] sm:text-6xl"
              >
                {about.title}
              </motion.h2>
            </div>

            <dl className="mt-10 space-y-3 border-t border-[#43555E]/12 pt-6">
              {about.academicContext.map((item) => (
                <div
                  key={item.label}
                  className="flex items-baseline justify-between gap-4 border-b border-[#43555E]/8 pb-2.5 text-xs"
                >
                  <dt className="font-mono uppercase tracking-[0.14em] text-[#5E7D8B]">
                    {item.label}
                  </dt>
                  <dd className="text-right font-medium text-[#43555E]">
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Center: Word-by-word editorial reveal + Quote */}
          <div className="flex flex-col justify-between space-y-10 lg:col-span-4">
            <p className="font-serif text-xl font-bold leading-[1.38] text-[#43555E] sm:text-2xl">
              {words.map((word, idx) => (
                <motion.span
                  key={`${word}-${idx}`}
                  initial={shouldReduceMotion ? false : { opacity: 0.18, y: 6 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{
                    duration: 0.35,
                    delay: shouldReduceMotion ? 0 : Math.min(idx * 0.014, 0.45),
                  }}
                  className="mr-[0.26em] inline-block"
                >
                  {word}
                </motion.span>
              ))}
            </p>

            <motion.blockquote
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="border-l-2 border-[#5E7D8B] pl-5 font-serif text-xl italic leading-relaxed text-[#43555E]/80 sm:text-2xl"
            >
              “{about.quote}”
            </motion.blockquote>
          </div>

          {/* Right: Large Background-Removed Portrait */}
          {about.portraitUrl && (
            <motion.div
              initial={
                shouldReduceMotion
                  ? false
                  : { opacity: 0, filter: 'blur(8px)', y: 16 }
              }
              whileInView={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="flex justify-center lg:col-span-4 lg:justify-end"
            >
              <img
                src={about.portraitUrl}
                alt={about.portraitAlt}
                className="h-auto max-h-[540px] w-full max-w-sm object-contain drop-shadow-[0_22px_42px_rgba(67,85,94,0.2)] sm:max-h-[620px] lg:max-h-[72vh] lg:max-w-none"
              />
            </motion.div>
          )}
        </div>
      </div>
    </section>
  )
}
