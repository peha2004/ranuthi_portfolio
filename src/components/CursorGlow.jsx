import { useEffect, useRef } from 'react'
import { pointer, isTouch } from '../lib/store'

// Soft blue light that follows the mouse (desktop only)
export default function CursorGlow() {
  const ref = useRef(null)

  useEffect(() => {
    if (isTouch()) return undefined
    let raf = 0
    let x = -999
    let y = -999
    const loop = () => {
      raf = requestAnimationFrame(loop)
      x += (pointer.cx - x) * 0.12
      y += (pointer.cy - y) * 0.12
      if (ref.current) ref.current.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none fixed top-0 left-0 z-[1] -mt-[260px] -ml-[260px] size-[520px] rounded-full bg-[radial-gradient(circle,rgb(47_143_224/0.16),transparent_62%)]"
      style={{ transform: 'translate3d(-999px,-999px,0)' }}
    />
  )
}
