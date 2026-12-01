import { useEffect, useRef } from 'react'

// Runs a 2D canvas draw function every frame, but only while the canvas is on screen.
// draw(ctx, width, height, dpr, dt) gets pixel sizes already multiplied by dpr.
export function useCanvasLoop(canvasRef, draw) {
  const drawRef = useRef(draw)
  useEffect(() => {
    drawRef.current = draw
  })

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return undefined
    const ctx = canvas.getContext('2d')
    let w = 2
    let h = 2
    let dpr = 1
    let visible = false
    let raf = 0
    let last = performance.now()

    const size = () => {
      const r = canvas.getBoundingClientRect()
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.width = Math.max(2, Math.round(r.width * dpr))
      h = canvas.height = Math.max(2, Math.round(r.height * dpr))
    }
    size()
    const ro = new ResizeObserver(size)
    ro.observe(canvas)
    const io = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
        last = performance.now()
      },
      { rootMargin: '80px' },
    )
    io.observe(canvas)

    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      if (!visible) return
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      drawRef.current(ctx, w, h, dpr, dt)
    }
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
    }
  }, [canvasRef])
}
