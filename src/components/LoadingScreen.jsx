import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { portfolioConfig } from '../data/portfolioConfig'

/**
 * Full-screen mist-gray loader with animated abstract character sequence (=—++—=).
 * Dissolves gently into the hero after ~2 seconds.
 */
export default function LoadingScreen() {
  const shouldReduceMotion = useReducedMotion()
  const [visible, setVisible] = useState(true)
  const [frameIndex, setFrameIndex] = useState(0)
  const { frames, label } = portfolioConfig.loader

  useEffect(() => {
    const duration = shouldReduceMotion ? 350 : 2000
    const hideTimer = setTimeout(() => setVisible(false), duration)

    if (shouldReduceMotion) {
      return () => clearTimeout(hideTimer)
    }

    const frameTimer = setInterval(() => {
      setFrameIndex((prev) => (prev + 1) % frames.length)
    }, 260)

    return () => {
      clearTimeout(hideTimer)
      clearInterval(frameTimer)
    }
  }, [shouldReduceMotion, frames.length])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="opening-loader"
          initial={{ opacity: 1, filter: 'blur(0px)', scale: 1 }}
          exit={
            shouldReduceMotion
              ? { opacity: 0 }
              : { opacity: 0, filter: 'blur(12px)', scale: 1.03 }
          }
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#DFE4E6] text-[#43555E]"
        >
          <img
            src={portfolioConfig.identity.companyLogo}
            alt={`${portfolioConfig.identity.companyName} logo`}
            className="mb-4 h-20 w-auto object-contain mix-blend-multiply sm:h-24"
          />

          <motion.span
            key={frameIndex}
            initial={shouldReduceMotion ? false : { opacity: 0.45 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.18 }}
            className="font-mono text-lg font-bold tracking-[0.24em] text-[#5E7D8B] sm:text-xl"
          >
            {frames[frameIndex]}
          </motion.span>

          <p className="mt-5 font-mono text-[11px] font-bold uppercase tracking-[0.28em] text-[#43555E]">
            {label}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
