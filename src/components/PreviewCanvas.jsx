import { useRef, useState } from 'react'
import { useCanvasLoop } from '../hooks/useCanvasLoop'
import { drawCard } from '../lib/scenes'
import { reducedMotion } from '../lib/store'

// A small looping "video" drawn live on a canvas. speedRef lets the card speed it up on hover.
export default function PreviewCanvas({ kind, hue, seed, speedRef }) {
  const ref = useRef(null)
  const [state] = useState(() => ({ t: Math.random() * 10, speed: 1 }))

  useCanvasLoop(ref, (ctx, w, h, dpr, dt) => {
    const target = speedRef?.current ?? 1
    state.speed += (target - state.speed) * 0.1
    state.t += dt * state.speed * (reducedMotion() ? 0.3 : 1)
    drawCard(ctx, w, h, dpr, state.t, { kind, hue, seed })
  })

  return <canvas ref={ref} className="absolute inset-0 block h-full w-full" />
}
