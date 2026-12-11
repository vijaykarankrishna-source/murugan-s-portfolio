import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

const SpatialScene3D = lazy(() => import('./SpatialScene3D'))

function StaticAtmosphereFallback() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#DFE4E6]"
    >
      <div className="absolute top-1/2 right-[8%] h-80 w-80 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#F7F9F8] via-[#C6D0D4] to-[#5E7D8B]/45 opacity-80 blur-xl sm:h-[28rem] sm:w-[28rem]" />
      <div className="absolute top-1/2 right-[12%] h-72 w-72 -translate-y-1/2 rounded-full border border-[#43555E]/10 sm:h-96 sm:w-96" />
    </div>
  )
}

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props)
    this.state = { hasError: false }
  }
  static getDerivedStateFromError() {
    return { hasError: true }
  }
  render() {
    if (this.state.hasError) return this.props.fallback
    return this.props.children
  }
}

function detectWebGL() {
  try {
    const canvas = document.createElement('canvas')
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl') || canvas.getContext('experimental-webgl'))
    )
  } catch {
    return false
  }
}

export default function SpatialStage({ activeChapter }) {
  const shouldReduceMotion = useReducedMotion()
  const pointerRef = useRef({ x: 0, y: 0 })
  const progressRef = useRef(0)
  const dragRef = useRef({ x: 0, y: 0, active: false, lastX: 0, lastY: 0 })
  const [canRender3D, setCanRender3D] = useState(false)

  useEffect(() => {
    progressRef.current = activeChapter
  }, [activeChapter])

  useEffect(() => {
    const evaluate = () => {
      if (shouldReduceMotion) {
        setCanRender3D(false)
        return
      }
      const isMobile = window.innerWidth < 768
      const lowCores =
        typeof navigator !== 'undefined' &&
        navigator.hardwareConcurrency &&
        navigator.hardwareConcurrency <= 2
      setCanRender3D(!isMobile && !lowCores && detectWebGL())
    }

    evaluate()
    window.addEventListener('resize', evaluate)
    return () => window.removeEventListener('resize', evaluate)
  }, [shouldReduceMotion])

  useEffect(() => {
    const onPointerDown = (e) => {
      if (e.target instanceof Element && e.target.closest('a, button, input, textarea')) {
        return
      }
      dragRef.current.active = true
      dragRef.current.lastX = e.clientX
      dragRef.current.lastY = e.clientY
    }

    const onPointerMove = (e) => {
      pointerRef.current.x = (e.clientX / window.innerWidth) * 2 - 1
      pointerRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1)

      if (dragRef.current.active) {
        const dx = e.clientX - dragRef.current.lastX
        const dy = e.clientY - dragRef.current.lastY
        dragRef.current.x += dx * 0.005
        dragRef.current.y += dy * 0.005
        dragRef.current.lastX = e.clientX
        dragRef.current.lastY = e.clientY
      }
    }

    const onPointerUp = () => {
      dragRef.current.active = false
    }

    window.addEventListener('pointerdown', onPointerDown, { passive: true })
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    window.addEventListener('pointerup', onPointerUp, { passive: true })

    return () => {
      window.removeEventListener('pointerdown', onPointerDown)
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
    }
  }, [])

  if (!canRender3D) {
    return <StaticAtmosphereFallback />
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 bg-[#DFE4E6]"
    >
      <WebGLErrorBoundary fallback={<StaticAtmosphereFallback />}>
        <Suspense fallback={<StaticAtmosphereFallback />}>
          <SpatialScene3D
            pointerRef={pointerRef}
            progressRef={progressRef}
            dragRef={dragRef}
          />
        </Suspense>
      </WebGLErrorBoundary>
    </div>
  )
}
