import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

/**
 * Lightweight, restrained 3D-like mist & particle field canvas for the Hero.
 * Automatically falls back to a calm static render when prefers-reduced-motion is enabled.
 */
export default function AtmosphereCanvas() {
  const canvasRef = useRef(null)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animationFrameId = null
    let width = 0
    let height = 0
    const pointer = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 }

    // Create subtle floating particles in 3D-projected space
    const particleCount = 46
    const particles = Array.from({ length: particleCount }, (_, i) => ({
      x: ((i * 73) % 100) / 100,
      y: ((i * 41) % 100) / 100,
      z: 0.25 + ((i * 19) % 75) / 100,
      vx: (((i % 7) - 3) * 0.00012),
      vy: (((i % 5) - 2) * 0.00012),
      radius: 1.1 + (i % 3) * 0.55,
    }))

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      const rect = canvas.getBoundingClientRect()
      width = rect.width
      height = rect.height
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const handlePointerMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      if (!rect.width || !rect.height) return
      pointer.targetX = (e.clientX - rect.left) / rect.width
      pointer.targetY = (e.clientY - rect.top) / rect.height
    }

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height)

      // Smoothly ease pointer influence
      pointer.x += (pointer.targetX - pointer.x) * 0.04
      pointer.y += (pointer.targetY - pointer.y) * 0.04

      const offsetX = (pointer.x - 0.5) * 28
      const offsetY = (pointer.y - 0.5) * 22
      const t = time * 0.00035

      // Soft volumetric mist orbs
      const orb1X = width * 0.28 + Math.sin(t) * 35 + offsetX * 0.6
      const orb1Y = height * 0.34 + Math.cos(t * 0.8) * 25 + offsetY * 0.6
      const grad1 = ctx.createRadialGradient(orb1X, orb1Y, 10, orb1X, orb1Y, Math.max(width, height) * 0.45)
      grad1.addColorStop(0, 'rgba(255, 255, 255, 0.72)')
      grad1.addColorStop(0.5, 'rgba(226, 231, 236, 0.35)')
      grad1.addColorStop(1, 'rgba(236, 238, 240, 0)')
      ctx.fillStyle = grad1
      ctx.fillRect(0, 0, width, height)

      const orb2X = width * 0.74 + Math.cos(t * 0.9) * 30 - offsetX * 0.5
      const orb2Y = height * 0.62 + Math.sin(t * 0.7) * 28 - offsetY * 0.5
      const grad2 = ctx.createRadialGradient(orb2X, orb2Y, 10, orb2X, orb2Y, Math.max(width, height) * 0.42)
      grad2.addColorStop(0, 'rgba(204, 212, 220, 0.5)')
      grad2.addColorStop(0.55, 'rgba(220, 225, 231, 0.2)')
      grad2.addColorStop(1, 'rgba(236, 238, 240, 0)')
      ctx.fillStyle = grad2
      ctx.fillRect(0, 0, width, height)

      // Subtle architectural perspective grid arcs
      ctx.strokeStyle = 'rgba(20, 22, 25, 0.045)'
      ctx.lineWidth = 1
      const gridStep = Math.max(88, Math.floor(width / 12))
      for (let gx = (offsetX * 0.25) % gridStep; gx < width; gx += gridStep) {
        ctx.beginPath()
        ctx.moveTo(gx, 0)
        ctx.lineTo(gx, height)
        ctx.stroke()
      }
      for (let gy = (offsetY * 0.25) % gridStep; gy < height; gy += gridStep) {
        ctx.beginPath()
        ctx.moveTo(0, gy)
        ctx.lineTo(width, gy)
        ctx.stroke()
      }

      // Update and draw particles + delicate constellation hairlines
      const projected = particles.map((p) => {
        if (!shouldReduceMotion) {
          p.x += p.vx
          p.y += p.vy
          if (p.x < 0) p.x = 1
          if (p.x > 1) p.x = 0
          if (p.y < 0) p.y = 1
          if (p.y > 1) p.y = 0
        }
        return {
          px: p.x * width + offsetX * p.z,
          py: p.y * height + offsetY * p.z,
          z: p.z,
          r: p.radius,
        }
      })

      for (let i = 0; i < projected.length; i++) {
        const a = projected[i]
        for (let j = i + 1; j < projected.length; j++) {
          const b = projected[j]
          const dx = a.px - b.px
          const dy = a.py - b.py
          const dist = Math.hypot(dx, dy)
          if (dist < 145) {
            const alpha = (1 - dist / 145) * 0.08
            ctx.strokeStyle = `rgba(20, 22, 25, ${alpha})`
            ctx.beginPath()
            ctx.moveTo(a.px, a.py)
            ctx.lineTo(b.px, b.py)
            ctx.stroke()
          }
        }
      }

      for (const p of projected) {
        ctx.fillStyle = `rgba(20, 22, 25, ${0.14 + p.z * 0.14})`
        ctx.beginPath()
        ctx.arc(p.px, p.py, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      if (!shouldReduceMotion) {
        animationFrameId = requestAnimationFrame(draw)
      }
    }

    resize()
    window.addEventListener('resize', resize)
    if (!shouldReduceMotion) {
      window.addEventListener('pointermove', handlePointerMove, { passive: true })
      animationFrameId = requestAnimationFrame(draw)
    } else {
      draw(0)
    }

    return () => {
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', handlePointerMove)
      if (animationFrameId) cancelAnimationFrame(animationFrameId)
    }
  }, [shouldReduceMotion])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
