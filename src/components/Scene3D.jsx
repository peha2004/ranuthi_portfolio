import { useEffect, useRef } from 'react'
import { createWorld } from '../lib/world'
import { createFallback } from '../lib/fallback'

// Fixed full-screen 3D background plus the little depth counter in the corner
export default function Scene3D() {
  const canvasRef = useRef(null)
  const hudRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const hud = hudRef.current
    let world
    try {
      world = createWorld(canvas, hud)
    } catch (err) {
      console.warn('3D is off, using the 2D background instead:', err)
      hud.textContent = '3D off: WebGL is unavailable (2D mode)'
      hud.classList.remove('max-md:hidden')
      world = createFallback(canvas)
    }

    let raf = 0
    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      try {
        world.frame(now)
      } catch (err) {
        console.error(err)
        hud.textContent = `3D error: ${err?.message ?? err}`
        cancelAnimationFrame(raf)
      }
    }
    raf = requestAnimationFrame(loop)
    const onResize = () => world.resize()
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', onResize)
      world.dispose()
    }
  }, [])

  return (
    <>
      <canvas ref={canvasRef} aria-hidden="true" className="fixed inset-0 z-0 block h-full w-full" />
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[1]"
        style={{
          background:
            'radial-gradient(ellipse at 50% 42%, transparent 38%, rgba(2,6,13,.78) 100%), linear-gradient(180deg, rgba(2,6,13,.4), transparent 22%, transparent 78%, rgba(2,6,13,.6))',
        }}
      />
      <div
        ref={hudRef}
        aria-hidden="true"
        className="mono pointer-events-none fixed bottom-[calc(14px+env(safe-area-inset-bottom,0px))] left-4 z-[6] max-md:hidden"
      >
        Depth 000.0 m · 00%
      </div>
    </>
  )
}
