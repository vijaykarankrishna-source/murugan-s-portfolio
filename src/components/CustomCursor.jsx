import { useEffect, useState } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring } from 'framer-motion'

/**
 * Refined pointer cursor ring for fine-pointer desktop devices.
 * Automatically disabled on touch devices and when prefers-reduced-motion is active.
 */
export default function CustomCursor() {
  const shouldReduceMotion = useReducedMotion()
  const [enabled, setEnabled] = useState(false)
  const [hoveringInteractive, setHoveringInteractive] = useState(false)

  const cursorX = useMotionValue(-100)
  const cursorY = useMotionValue(-100)
  const springX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.4 })
  const springY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.4 })

  useEffect(() => {
    if (shouldReduceMotion) return
    const media = window.matchMedia('(pointer: fine)')
    if (!media.matches) return
    setEnabled(true)

    const onMove = (e) => {
      cursorX.set(e.clientX)
      cursorY.set(e.clientY)
      const target = e.target
      if (target instanceof Element) {
        setHoveringInteractive(
          Boolean(target.closest('a, button, input, textarea, [role="button"]'))
        )
      }
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [shouldReduceMotion, cursorX, cursorY])

  if (!enabled || shouldReduceMotion) return null

  return (
    <motion.div
      aria-hidden="true"
      style={{
        x: springX,
        y: springY,
        translateX: '-50%',
        translateY: '-50%',
      }}
      animate={{
        scale: hoveringInteractive ? 1.55 : 1,
        borderColor: hoveringInteractive
          ? 'rgba(79, 129, 151, 0.7)'
          : 'rgba(20, 35, 43, 0.28)',
      }}
      transition={{ duration: 0.18 }}
      className="pointer-events-none fixed top-0 left-0 z-50 hidden h-7 w-7 rounded-full border md:block"
    />
  )
}
