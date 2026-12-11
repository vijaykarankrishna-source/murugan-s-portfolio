import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'

/**
 * Scroll-linked depth transition wrapper:
 * Gently interpolates vertical offset, scale, and opacity as a section
 * enters and exits the viewport, disabled under prefers-reduced-motion.
 */
export default function SectionDepth({ children }) {
  const ref = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    mass: 0.4,
  })

  const y = useTransform(smoothProgress, [0, 0.25, 0.75, 1], [36, 0, 0, -28])
  const opacity = useTransform(smoothProgress, [0, 0.14, 0.86, 1], [0.2, 1, 1, 0.35])
  const scale = useTransform(smoothProgress, [0, 0.2, 0.8, 1], [0.985, 1, 1, 0.99])

  if (shouldReduceMotion) {
    return <div>{children}</div>
  }

  return (
    <motion.div ref={ref} style={{ y, opacity, scale }}>
      {children}
    </motion.div>
  )
}
