import { Component, Suspense, lazy, useEffect, useRef, useState } from 'react'
import { useReducedMotion } from 'framer-motion'
import { portfolioConfig } from '../data/portfolioConfig'

const HeroSculpture3D = lazy(() => import('./HeroSculpture3D'))

function StaticGradientSphere() {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-64 w-64 items-center justify-center sm:h-80 sm:w-80 lg:h-96 lg:w-96"
    >
      <div className="absolute inset-4 rounded-full border border-[#43555E]/15" />
      <div className="absolute inset-10 rounded-full border border-dashed border-[#5E7D8B]/35" />
      <div className="h-44 w-44 rounded-full bg-gradient-to-br from-[#F7F9F8] via-[#C3CDD2] to-[#5E7D8B]/65 shadow-[inset_0_12px_28px_rgba(247,249,248,0.9),0_32px_64px_-24px_rgba(17,36,44,0.28)] sm:h-52 sm:w-52" />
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
    if (this.state.hasError) {
      return this.props.fallback
    }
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

export default function HeroVisual() {
  const shouldReduceMotion = useReducedMotion()
  const pointer = useRef({ x: 0, y: 0 })
  const [canRender3D, setCanRender3D] = useState(false)
  const labels = portfolioConfig.hero.visualLabels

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

  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    pointer.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
    pointer.current.y = -(((e.clientY - rect.top) / rect.height) * 2 - 1)
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        pointer.current = { x: 0, y: 0 }
      }}
      className="relative flex h-72 w-72 items-center justify-center sm:h-88 sm:w-88 lg:h-[27rem] lg:w-[27rem]"
    >
      {/* Soft reflected glow & depth shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-10 rounded-full bg-[radial-gradient(circle,rgba(244,246,245,0.65)_0%,rgba(93,129,144,0.12)_55%,transparent_75%)] blur-xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-6 h-6 w-40 rounded-full bg-[#43555E]/15 blur-xl"
      />

      {/* Technical labels around centerpiece */}
      <span className="pointer-events-none absolute top-4 left-2 font-mono text-[10px] tracking-[0.2em] text-[#43555E]/60">
        {labels[0]}
      </span>
      <span className="pointer-events-none absolute top-10 right-2 font-mono text-[10px] tracking-[0.2em] text-[#5E7D8B]">
        {labels[1]}
      </span>
      <span className="pointer-events-none absolute right-4 bottom-4 font-mono text-[10px] tracking-[0.2em] text-[#43555E]/55">
        {labels[2]}
      </span>

      {canRender3D ? (
        <WebGLErrorBoundary fallback={<StaticGradientSphere />}>
          <Suspense fallback={<StaticGradientSphere />}>
            <HeroSculpture3D pointer={pointer} />
          </Suspense>
        </WebGLErrorBoundary>
      ) : (
        <StaticGradientSphere />
      )}
    </div>
  )
}
