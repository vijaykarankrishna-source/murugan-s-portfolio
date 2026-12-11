import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

/**
 * Subtle magnetic button/link wrapper.
 * Pulls gently toward the cursor on pointer devices and disables motion
 * when prefers-reduced-motion is active.
 */
export default function MagneticButton({
  as = 'button',
  href,
  onClick,
  type = 'button',
  className = '',
  children,
  ...rest
}) {
  const ref = useRef(null)
  const shouldReduceMotion = useReducedMotion()
  const [position, setPosition] = useState({ x: 0, y: 0 })

  const handleMouseMove = (e) => {
    if (shouldReduceMotion || !ref.current) return
    const { left, top, width, height } = ref.current.getBoundingClientRect()
    const x = (e.clientX - (left + width / 2)) * 0.18
    const y = (e.clientY - (top + height / 2)) * 0.18
    setPosition({ x, y })
  }

  const handleMouseLeave = () => {
    setPosition({ x: 0, y: 0 })
  }

  const MotionComponent = as === 'a' ? motion.a : motion.button

  return (
    <MotionComponent
      ref={ref}
      href={as === 'a' ? href : undefined}
      type={as === 'button' ? type : undefined}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={shouldReduceMotion ? undefined : { x: position.x, y: position.y }}
      transition={{ type: 'spring', stiffness: 260, damping: 20, mass: 0.4 }}
      className={className}
      {...rest}
    >
      {children}
    </MotionComponent>
  )
}
