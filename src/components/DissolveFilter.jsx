import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * Animates both turbulence displacement and Gaussian blur inside #mist-dissolve
 * on every chapter change so UI elements visibly dissolve into mist and crystallize.
 */
export default function DissolveFilter({ triggerKey }) {
  const shouldReduceMotion = useReducedMotion()
  const dispRef = useRef(null)
  const blurRef = useRef(null)

  useEffect(() => {
    if (shouldReduceMotion || !dispRef.current || !blurRef.current) return
    let rafId = null
    const start = performance.now()
    const duration = 680

    const tick = (now) => {
      const elapsed = now - start
      const t = Math.min(1, elapsed / duration)
      // Strong mist-dissolve curve peaking early then crystallizing cleanly to 0
      const curve = Math.sin(t * Math.PI) * (1 - t * 0.25)
      const scale = Math.max(0, curve * 46)
      const blur = Math.max(0, curve * 5.5)

      dispRef.current?.setAttribute('scale', scale.toFixed(2))
      blurRef.current?.setAttribute('stdDeviation', blur.toFixed(2))

      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        dispRef.current?.setAttribute('scale', '0')
        blurRef.current?.setAttribute('stdDeviation', '0')
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      dispRef.current?.setAttribute('scale', '0')
      blurRef.current?.setAttribute('stdDeviation', '0')
    }
  }, [triggerKey, shouldReduceMotion])

  if (shouldReduceMotion) return null

  return (
    <svg className="pointer-events-none fixed h-0 w-0" aria-hidden="true">
      <defs>
        <filter id="mist-dissolve" x="-15%" y="-15%" width="130%" height="130%">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.018 0.028"
            numOctaves="2"
            seed="11"
            result="noise"
          />
          <feDisplacementMap
            ref={dispRef}
            in="SourceGraphic"
            in2="noise"
            scale="0"
            xChannelSelector="R"
            yChannelSelector="G"
            result="displaced"
          />
          <feGaussianBlur
            ref={blurRef}
            in="displaced"
            stdDeviation="0"
          />
        </filter>
      </defs>
    </svg>
  )
}
