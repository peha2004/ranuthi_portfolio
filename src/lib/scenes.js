// Canvas 2D drawing used by the project cards and the showreel
import { pad2, smoothstep } from './store'
import { reelWords } from '../data/content'

export function ribbons(ctx, w, h, t, hue, seed, n, amp) {
  ctx.globalCompositeOperation = 'lighter'
  for (let i = 0; i < n; i++) {
    const k = i / (n - 1 || 1)
    const base = h * (0.25 + 0.5 * k)
    ctx.beginPath()
    const step = Math.max(6, w / 90)
    for (let x = 0; x <= w; x += step) {
      const y =
        base +
        Math.sin((x / w) * (3 + k * 2) + t * (0.45 + k * 0.25) + seed + i) * h * amp +
        Math.sin((x / w) * 9 - t * 0.7 + i * 2) * h * amp * 0.25
      if (x === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    const gr = ctx.createLinearGradient(0, 0, w, 0)
    gr.addColorStop(0, `hsla(${hue + k * 40},90%,60%,0)`)
    gr.addColorStop(0.5, `hsla(${hue + k * 40 + 20},95%,62%,.55)`)
    gr.addColorStop(1, `hsla(${hue + k * 40 + 60},90%,60%,0)`)
    ctx.strokeStyle = gr
    ctx.lineWidth = h * 0.05
    ctx.globalAlpha = 0.16
    ctx.stroke()
    ctx.lineWidth = h * 0.012
    ctx.globalAlpha = 0.7
    ctx.stroke()
  }
  ctx.globalAlpha = 1
}

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

const kinds = {
  bars(ctx, w, h, t, hue) {
    const n = 14
    const bw = w / (n * 1.7)
    for (let i = 0; i < n; i++) {
      const v = 0.25 + 0.55 * (0.5 + 0.5 * Math.sin(t * 1.1 + i * 0.7))
      const x = w * 0.1 + i * ((w * 0.8) / n)
      const bh = v * h * 0.5
      const g = ctx.createLinearGradient(0, h * 0.86 - bh, 0, h * 0.86)
      g.addColorStop(0, `hsla(${hue + 10},90%,72%,.85)`)
      g.addColorStop(1, `hsla(${hue + 50},90%,45%,.05)`)
      ctx.fillStyle = g
      ctx.fillRect(x, h * 0.86 - bh, bw, bh)
    }
  },
  grid(ctx, w, h, t, hue) {
    const cols = 6
    const rows = 4
    const gw = w * 0.76
    const gh = h * 0.6
    const ox = w * 0.12
    const oy = h * 0.2
    const cw = gw / cols
    const ch = gh / rows
    for (let j = 0; j < rows; j++) {
      for (let i = 0; i < cols; i++) {
        const on = Math.sin(t * 0.9 + i * 1.7 + j * 2.3) > 0.15
        roundRect(ctx, ox + i * cw + cw * 0.1, oy + j * ch + ch * 0.1, cw * 0.8, ch * 0.8, Math.min(cw, ch) * 0.16)
        ctx.fillStyle = on ? `hsla(${hue + 20},90%,60%,.55)` : `hsla(${hue},60%,50%,.08)`
        ctx.fill()
        ctx.strokeStyle = `hsla(${hue},90%,70%,.35)`
        ctx.lineWidth = Math.max(1, h * 0.004)
        ctx.stroke()
      }
    }
  },
  phone(ctx, w, h, t, hue) {
    const pw = h * 0.4
    const ph = h * 0.82
    const px = w / 2 - pw / 2
    const py = h * 0.09
    roundRect(ctx, px, py, pw, ph, pw * 0.14)
    ctx.fillStyle = 'rgba(3,12,20,.75)'
    ctx.fill()
    ctx.strokeStyle = `hsla(${hue},90%,72%,.8)`
    ctx.lineWidth = Math.max(1.5, h * 0.006)
    ctx.stroke()
    ctx.save()
    roundRect(ctx, px + pw * 0.06, py + ph * 0.06, pw * 0.88, ph * 0.88, pw * 0.1)
    ctx.clip()
    const rowH = ph * 0.16
    const off = (t * ph * 0.08) % rowH
    for (let i = -1; i < 7; i++) {
      const y = py + ph * 0.08 + i * rowH + off
      roundRect(ctx, px + pw * 0.1, y, pw * 0.8, rowH * 0.78, rowH * 0.2)
      ctx.fillStyle = `hsla(${hue + (i % 3) * 18},85%,58%,.32)`
      ctx.fill()
    }
    ctx.restore()
  },
  plot(ctx, w, h, t, hue) {
    const x0 = w * 0.1
    const x1 = w * 0.9
    const yb = h * 0.82
    const n = 48
    ctx.strokeStyle = `hsla(${hue},80%,70%,.12)`
    ctx.lineWidth = 1
    for (let g = 0; g < 5; g++) {
      ctx.beginPath()
      ctx.moveTo(x0, yb - g * h * 0.13)
      ctx.lineTo(x1, yb - g * h * 0.13)
      ctx.stroke()
    }
    ctx.beginPath()
    for (let i = 0; i <= n; i++) {
      const x = x0 + ((x1 - x0) * i) / n
      const y = yb - h * (0.18 + 0.22 * (i / n)) - Math.sin(i * 0.5 + t * 1.2) * h * 0.06 - Math.sin(i * 1.3 - t) * h * 0.025
      if (i === 0) ctx.moveTo(x, y)
      else ctx.lineTo(x, y)
    }
    ctx.strokeStyle = `hsla(${hue - 30},95%,70%,.95)`
    ctx.lineWidth = Math.max(2, h * 0.012)
    ctx.stroke()
    for (let d = 0; d < 26; d++) {
      const dx = x0 + (x1 - x0) * ((d * 0.618 + 0.05) % 1)
      const dy = yb - h * (0.14 + 0.5 * ((d * 0.37 + Math.sin(t * 0.4 + d)) % 1) * 0.8)
      ctx.beginPath()
      ctx.arc(dx, dy, Math.max(2, h * 0.012), 0, 6.283)
      ctx.fillStyle = `hsla(${hue + 20},95%,75%,.7)`
      ctx.fill()
    }
  },
}

export function drawCard(ctx, w, h, dpr, t, { kind, hue, seed }) {
  ctx.globalCompositeOperation = 'source-over'
  const bg = ctx.createLinearGradient(0, 0, w, h)
  bg.addColorStop(0, `hsl(${hue + 10},70%,9%)`)
  bg.addColorStop(1, `hsl(${hue + 40},75%,4%)`)
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)
  ribbons(ctx, w, h, t, hue, seed, 4, 0.09)
  ctx.globalCompositeOperation = 'lighter'
  const ox = w * (0.5 + 0.18 * Math.sin(t * 0.4 + seed))
  const oy = h * 0.45
  const og = ctx.createRadialGradient(ox, oy, 0, ox, oy, h * 0.55)
  og.addColorStop(0, `hsla(${hue},90%,70%,.32)`)
  og.addColorStop(1, `hsla(${hue},90%,50%,0)`)
  ctx.fillStyle = og
  ctx.fillRect(0, 0, w, h)
  ctx.globalCompositeOperation = 'source-over'
  kinds[kind](ctx, w, h, t, hue)
  // scan lines and a small timecode make it feel like video
  ctx.fillStyle = 'rgba(0,0,0,.12)'
  for (let y = 0; y < h; y += 4 * dpr) ctx.fillRect(0, y, w, dpr)
  ctx.font = `${11 * dpr}px "JetBrains Mono", monospace`
  ctx.fillStyle = 'rgba(217,247,255,.75)'
  ctx.textAlign = 'right'
  ctx.fillText(`00:${pad2(Math.floor(t) % 60)}:${pad2(Math.floor((t % 1) * 24))}`, w - 14 * dpr, h - 14 * dpr)
}

export const REEL_DURATION = 12

export function makeStars(n = 90) {
  return Array.from({ length: n }, () => ({ x: Math.random(), y: Math.random(), z: Math.random() }))
}

export function drawReel(ctx, w, h, dpr, t, stars) {
  ctx.globalCompositeOperation = 'source-over'
  const bg = ctx.createLinearGradient(0, 0, w, h)
  bg.addColorStop(0, '#031522')
  bg.addColorStop(1, '#02060d')
  ctx.fillStyle = bg
  ctx.fillRect(0, 0, w, h)

  const hue = 195 + 28 * Math.sin(t * 0.5)
  ribbons(ctx, w, h, t, hue, 2.2, 6, 0.1)
  ctx.globalCompositeOperation = 'lighter'
  const cx = w / 2
  const cy = h * 0.48
  for (let r = 0; r < 4; r++) {
    ctx.beginPath()
    ctx.ellipse(cx, cy, h * (0.3 + r * 0.07), h * (0.12 + r * 0.04), t * 0.35 * (r % 2 ? -1 : 1) + r, 0, 6.283)
    ctx.strokeStyle = `hsla(${hue + r * 22},95%,68%,${0.5 - r * 0.09})`
    ctx.lineWidth = Math.max(1.5, h * 0.006)
    ctx.stroke()
  }
  const og = ctx.createRadialGradient(cx, cy, 0, cx, cy, h * 0.42)
  og.addColorStop(0, `hsla(${hue},90%,65%,.28)`)
  og.addColorStop(1, `hsla(${hue},90%,50%,0)`)
  ctx.fillStyle = og
  ctx.fillRect(0, 0, w, h)
  for (const s of stars) {
    const x = ((s.x + t * 0.01 * (0.4 + s.z)) % 1) * w
    ctx.beginPath()
    ctx.arc(x, s.y * h, (0.6 + s.z * 1.6) * dpr, 0, 6.283)
    ctx.fillStyle = `rgba(160,240,255,${0.25 + 0.5 * s.z})`
    ctx.fill()
  }

  // one big word every two seconds
  ctx.globalCompositeOperation = 'source-over'
  const idx = Math.floor(t / 2) % reelWords.length
  const k = (t % 2) / 2
  const a = smoothstep(0, 0.18, k) * (1 - smoothstep(0.8, 1, k))
  const word = reelWords[idx]
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.save()
  ctx.translate(cx, cy + (1 - smoothstep(0, 0.25, k)) * h * 0.07)
  ctx.scale(0.92 + 0.1 * k, 0.92 + 0.1 * k)
  ctx.font = `800 ${w * 0.2}px Syne, Arial, sans-serif`
  ctx.globalAlpha = a * 0.12
  ctx.strokeStyle = '#7ee9f5'
  ctx.lineWidth = dpr
  ctx.strokeText(word, 0, 0)
  ctx.font = `800 ${w * 0.115}px Syne, Arial, sans-serif`
  const tg = ctx.createLinearGradient(-w * 0.3, 0, w * 0.3, 0)
  tg.addColorStop(0, '#7ee9f5')
  tg.addColorStop(0.55, '#2f8fe0')
  tg.addColorStop(1, '#8f84ff')
  ctx.globalAlpha = a
  ctx.fillStyle = tg
  ctx.fillText(word, 0, 0)
  ctx.restore()
  ctx.globalAlpha = 1
  ctx.fillStyle = 'rgba(126,233,245,.8)'
  ctx.fillRect(cx - w * 0.12 * k, cy + h * 0.17, w * 0.24 * k, Math.max(2, dpr * 1.5))

  // cinema bars and caption
  ctx.fillStyle = '#000'
  ctx.fillRect(0, 0, w, h * 0.06)
  ctx.fillRect(0, h * 0.94, w, h * 0.06)
  ctx.font = `${11 * dpr}px "JetBrains Mono", monospace`
  ctx.fillStyle = 'rgba(217,247,255,.8)'
  ctx.textBaseline = 'alphabetic'
  ctx.textAlign = 'left'
  ctx.fillText('RANUTHI / SHOWREEL 2026', 18 * dpr, h * 0.06 - 8 * dpr)
  ctx.textAlign = 'right'
  ctx.fillText(`F ${String(Math.floor(t * 24)).padStart(4, '0')}`, w - 18 * dpr, h * 0.06 - 8 * dpr)
}
