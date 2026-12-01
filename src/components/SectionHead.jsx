import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'

export default function SectionHead({ title, accent, children }) {
  const root = useRef(null)

  useGSAP(
    () => {
      const h2 = root.current.querySelector('h2')
      gsap.from(h2, {
        y: 60,
        ease: 'none',
        scrollTrigger: { trigger: h2, start: 'top 95%', end: 'top 60%', scrub: true },
      })
    },
    { scope: root },
  )

  return (
    <div ref={root} className="mb-[clamp(30px,6vh,70px)] flex flex-wrap items-end justify-between gap-[18px]">
      <h2 className="m-0 font-display text-[clamp(2.4rem,7vw,6rem)] leading-[0.95] font-extrabold tracking-[-0.025em] [text-shadow:0_2px_30px_rgb(2_6_13/0.85)]">
        {title} <span className="text-grad">{accent}</span>
      </h2>
      <p className="m-0 max-w-[38ch] text-muted">{children}</p>
    </div>
  )
}
