// 2D background used when WebGL is not available, so the page still moves
import { ribbons } from './scenes'
import { scrollProgress, pointer, reducedMotion } from './store'

export function createFallback(canvas) {
  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Canvas 2D is not available')
  const RM = reducedMotion()
  const parts = Array.from({ length: 160 }, () => ({ x: Math.random(), y: Math.random(), z: Math.random() }))
  let sx = 0

  function frame(now) {
    const w = window.innerWidth
    const h = window.innerHeight
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w
      canvas.height = h
    }
    const t = (now / 1000) * (RM ? 0.25 : 1)
    const p = scrollProgress()
    sx += (pointer.x - sx) * 0.05
    ctx.globalCompositeOperation = 'source-over'
    ctx.globalAlpha = 1
    ctx.fillStyle = '#02060d'
    ctx.fillRect(0, 0, w, h)
    ribbons(ctx, w, h, t, 195 + p * 70, 1.3, 5, 0.08)
    ctx.globalCompositeOperation = 'lighter'
    const wide = w / h > 1.1
    const cx = (wide ? w * 0.72 : w * 0.5) + sx * 20
    const cy = (wide ? h * 0.46 : h * 0.28) - p * h * 1.4
    const R = Math.min(w, h) * (wide ? 0.26 : 0.2)
    for (let r = 0; r < 5; r++) {
      ctx.beginPath()
      ctx.ellipse(cx, cy, R * (1 + r * 0.16), R * (0.42 + r * 0.06), t * 0.3 * (r % 2 ? -1 : 1) + r * 0.6, 0, 6.283)
      ctx.strokeStyle = `hsla(${190 + r * 18 + p * 60},95%,68%,${0.55 - r * 0.09})`
      ctx.lineWidth = 2 + (4 - r) * 0.8
      ctx.stroke()
    }
    const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, R * 1.4)
    g.addColorStop(0, 'rgba(60,170,230,.28)')
    g.addColorStop(1, 'rgba(60,170,230,0)')
    ctx.fillStyle = g
    ctx.fillRect(0, 0, w, h)
    for (const q of parts) {
      const x = ((q.x + t * 0.01 * (0.3 + q.z)) % 1) * w
      const y = ((((q.y - t * 0.02 * (0.3 + q.z)) % 1) + 1) % 1) * h
      ctx.beginPath()
      ctx.arc(x, y, 0.6 + q.z * 1.8, 0, 6.283)
      ctx.fillStyle = `rgba(150,235,255,${0.25 + 0.5 * q.z})`
      ctx.fill()
    }
  }

  return { frame, resize() {}, dispose() {} }
}
