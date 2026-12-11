import { motion, useReducedMotion } from 'framer-motion'
import MagneticButton from './MagneticButton'
import { portfolioConfig } from '../data/portfolioConfig'

export default function Hero({ onNavigate }) {
  const shouldReduceMotion = useReducedMotion()
  const { hero } = portfolioConfig

  const fadeUp = (delay = 0) =>
    shouldReduceMotion
      ? {}
      : {
          initial: { opacity: 0, filter: 'blur(10px)', y: 20 },
          animate: { opacity: 1, filter: 'blur(0px)', y: 0 },
          transition: { duration: 0.78, delay, ease: [0.22, 1, 0.36, 1] },
        }

  return (
    <section
      id="home"
      className="relative flex min-h-screen flex-col justify-between pt-24 pb-16 sm:pt-28 sm:pb-16"
    >
      <div className="relative z-10 mx-auto my-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <motion.p
              {...fadeUp(0.05)}
              className="mb-6 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#5E7D8B] sm:text-xs"
            >
              {hero.eyebrow}
            </motion.p>

            <motion.h1
              {...fadeUp(0.12)}
              className="font-serif text-5xl font-bold leading-[0.98] tracking-[-0.02em] text-[#43555E] sm:text-7xl lg:text-[5rem]"
            >
              {hero.headlineBefore}{' '}
              <em className="font-serif font-bold italic text-[#5E7D8B]">
                {hero.headlineHighlight}
              </em>{' '}
              {hero.headlineAfter}
            </motion.h1>

            <motion.p
              {...fadeUp(0.2)}
              className="mt-7 max-w-xl text-base font-semibold leading-relaxed text-[#43555E]/85 sm:text-lg"
            >
              {hero.supportingText}
            </motion.p>

            <motion.div
              {...fadeUp(0.28)}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                as="button"
                type="button"
                onClick={() => onNavigate?.(4)}
                className="inline-flex items-center gap-2 rounded-full bg-[#43555E] px-6 py-3.5 font-mono text-xs tracking-[0.14em] text-[#F7F9F8] transition-colors hover:bg-[#526772]"
              >
                <span>{hero.primaryCta.label}</span>
              </MagneticButton>

              <MagneticButton
                as="button"
                type="button"
                onClick={() => onNavigate?.(6)}
                className="inline-flex items-center gap-2 rounded-full border border-[#43555E]/22 bg-[#F7F9F8]/45 px-6 py-3.5 font-mono text-xs tracking-[0.14em] text-[#43555E] backdrop-blur-sm transition-colors hover:border-[#5E7D8B] hover:bg-[#F7F9F8]/80"
              >
                <span>{hero.secondaryCta.label}</span>
              </MagneticButton>
            </motion.div>
          </div>

          <motion.div
            {...fadeUp(0.24)}
            aria-hidden="true"
            className="relative hidden h-80 lg:col-span-5 lg:block lg:h-[26rem]"
          >
            <span className="absolute top-6 left-6 font-mono text-[10px] tracking-[0.2em] text-[#43555E]/65">
              {hero.visualLabels[0]}
            </span>
            <span className="absolute top-12 right-4 font-mono text-[10px] tracking-[0.2em] text-[#5E7D8B]">
              {hero.visualLabels[1]}
            </span>
            <span className="absolute right-6 bottom-6 font-mono text-[10px] tracking-[0.2em] text-[#43555E]/60">
              {hero.visualLabels[2]}
            </span>
          </motion.div>
        </div>
      </div>

      <motion.div
        {...fadeUp(0.36)}
        className="relative z-10 mx-auto mt-6 w-full max-w-6xl px-5 sm:px-8"
      >
        <div className="grid grid-cols-3 gap-4 border-t border-[#43555E]/12 pt-5 sm:gap-8">
          {hero.metadata.map((item) => (
            <div key={item.label} className="flex flex-wrap items-baseline gap-2">
              <span className="font-mono text-xs font-medium text-[#43555E] sm:text-sm">
                {item.value}
              </span>
              <span className="font-mono text-[10px] tracking-[0.16em] text-[#5E7D8B] sm:text-[11px]">
                / {item.label}
              </span>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}
