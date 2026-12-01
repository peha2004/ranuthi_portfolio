import { useEffect, useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import SectionHead from './SectionHead'
import { useCanvasLoop } from '../hooks/useCanvasLoop'
import { drawReel, makeStars, REEL_DURATION } from '../lib/scenes'
import { pad2, reducedMotion } from '../lib/store'

const fmt = (s) => `${pad2(Math.floor(s / 60))}:${pad2(Math.floor(s) % 60)}`

export default function Reel() {
  const root = useRef(null)
  const canvasRef = useRef(null)
  const scrubRef = useRef(null)
  const timeRef = useRef(null)
  const [playing, setPlaying] = useState(true)
  const [state] = useState(() => ({ t: 0, playing: true, drag: false, stars: makeStars() }))

  useEffect(() => {
    state.playing = playing
  }, [playing, state])

  useCanvasLoop(canvasRef, (ctx, w, h, dpr, dt) => {
    if (state.playing && !state.drag) state.t = (state.t + dt * (reducedMotion() ? 0.4 : 1)) % REEL_DURATION
    drawReel(ctx, w, h, dpr, state.t, state.stars)
    if (!state.drag && scrubRef.current) scrubRef.current.value = Math.round((state.t / REEL_DURATION) * 1000)
    if (timeRef.current) timeRef.current.textContent = `${fmt(state.t)} / ${fmt(REEL_DURATION)}`
  })

  useGSAP(
    () => {
      gsap.from('.player', {
        y: 80,
        scale: 0.94,
        ease: 'none',
        scrollTrigger: { trigger: '.player', start: 'top 100%', end: 'top 55%', scrub: true },
      })
    },
    { scope: root },
  )

  const endDrag = () => {
    state.drag = false
  }

  return (
    <section id="reel" ref={root} className="wrap pt-[clamp(70px,12vh,140px)]">
      <SectionHead title="Press" accent="play">
        A looping reel drawn live in your browser. Pause it or drag the bar to scrub.
      </SectionHead>
      <div className="player relative overflow-hidden rounded-[28px] border border-line bg-bg shadow-[0_50px_140px_-50px_rgb(47_143_224/0.6)]">
        <canvas ref={canvasRef} aria-label="Animated showreel" className="block aspect-video w-full max-w-full" />
        <div className="absolute inset-x-0 bottom-0 flex items-center gap-3.5 bg-linear-to-b from-transparent to-[rgb(2_6_13/0.85)] px-[18px] py-4">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            aria-label={playing ? 'Pause reel' : 'Play reel'}
            className="grid size-[42px] flex-none cursor-pointer place-items-center rounded-full border border-line bg-[rgb(8_28_44/0.7)] text-ink hover:bg-blue/40"
          >
            {playing ? (
              <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 fill-current">
                <rect x="3" y="2" width="3.4" height="12" rx="1" />
                <rect x="9.6" y="2" width="3.4" height="12" rx="1" />
              </svg>
            ) : (
              <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 fill-current">
                <path d="M4 2.5v11l9-5.5z" />
              </svg>
            )}
          </button>
          <input
            ref={scrubRef}
            type="range"
            min="0"
            max="1000"
            defaultValue="0"
            aria-label="Seek reel"
            onInput={(e) => {
              state.t = (e.currentTarget.value / 1000) * REEL_DURATION
            }}
            onPointerDown={() => {
              state.drag = true
            }}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
            onBlur={endDrag}
            className="h-1 min-w-0 flex-1 cursor-pointer accent-[#4fd8e8]"
          />
          <span ref={timeRef} className="mono whitespace-nowrap text-[#cdeff6]">
            00:00 / 00:12
          </span>
        </div>
      </div>
    </section>
  )
}
