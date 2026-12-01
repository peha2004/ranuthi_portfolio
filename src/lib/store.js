// Small shared helpers and live pointer state (kept outside React so it never causes re-renders)

export const pointer = { x: 0, y: 0, cx: -999, cy: -999 }

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v))

export const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1)
  return t * t * (3 - 2 * t)
}

export const pad2 = (n) => (n < 10 ? '0' : '') + n

export const reducedMotion = () =>
  typeof window !== 'undefined' &&
  !!window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

export const isTouch = () =>
  typeof window !== 'undefined' &&
  !!window.matchMedia &&
  window.matchMedia('(pointer: coarse)').matches

export function scrollProgress() {
  const se = document.scrollingElement || document.documentElement
  const max = Math.max(1, se.scrollHeight - window.innerHeight)
  return clamp((window.scrollY || se.scrollTop || 0) / max, 0, 1)
}
