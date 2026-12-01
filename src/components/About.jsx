import { useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { aboutParts, profile } from '../data/content'

// Cut the statement into words so each word can light up as you scroll
function Words() {
  return aboutParts.flatMap((part, pi) =>
    part.text
      .split(/(\s+)/)
      .filter(Boolean)
      .map((tok, i) =>
        /^\s+$/.test(tok) ? (
          <span key={`${pi}-${i}`}> </span>
        ) : (
          <span key={`${pi}-${i}`} className={`about-word ${part.grad ? 'text-grad' : ''}`}>
            {tok}
          </span>
        ),
      ),
  )
}

export default function About() {
  const root = useRef(null)
  const [hasPhoto, setHasPhoto] = useState(true)

  useGSAP(
    () => {
      gsap.fromTo(
        '.about-word',
        { opacity: 0.22 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.12,
          scrollTrigger: { trigger: root.current, start: 'top 78%', end: 'bottom 55%', scrub: true },
        },
      )
      gsap.fromTo(
        '.portrait',
        { y: 70, scale: 0.92 },
        {
          y: 0,
          scale: 1,
          ease: 'none',
          scrollTrigger: { trigger: root.current, start: 'top 85%', end: 'top 35%', scrub: true },
        },
      )
    },
    { scope: root },
  )

  return (
    <section id="about" ref={root} className="wrap py-[clamp(90px,18vh,200px)]">
      <span className="mono mb-[22px] block">About</span>
      <div className="grid items-center gap-[clamp(28px,5vw,80px)] md:grid-cols-[minmax(0,1.5fr)_minmax(0,1fr)]">
        <p className="m-0 max-w-[22em] font-display text-[clamp(1.6rem,4vw,3.3rem)] leading-[1.16] font-bold tracking-[-0.015em] text-ink [text-shadow:0_2px_30px_rgb(2_6_13/0.85)]">
          <Words />
        </p>

        <figure className="portrait m-0 w-[200px] justify-self-center md:w-[220px]">
          <div className="spin-border relative aspect-square animate-bob overflow-hidden rounded-full bg-[linear-gradient(160deg,#0a2234,#030a12)] shadow-[0_50px_120px_-40px_rgb(47_143_224/0.7),0_0_0_1px_var(--color-line)]">
            <span
              aria-hidden="true"
              className="text-grad absolute inset-0 grid place-items-center font-display text-[5rem] font-extrabold"
            >
              {profile.name.charAt(0)}
            </span>
            {hasPhoto && (
              <img
                src={`${import.meta.env.BASE_URL}${profile.photo}`}
                alt={`Portrait of ${profile.fullName}`}
                width="800"
                height="1000"
                onError={() => setHasPhoto(false)}
                className="absolute inset-0 z-[1] h-full w-full object-cover object-[50%_20%] contrast-[1.04] saturate-[1.05]"
              />
            )}
            <div className="pointer-events-none absolute inset-0 z-[2] bg-[linear-gradient(180deg,transparent_55%,rgb(2_6_13/0.55)),linear-gradient(135deg,rgb(47_143_224/0.18),rgb(143_132_255/0.12))] mix-blend-soft-light" />
            <i className="pointer-events-none absolute inset-0 z-[2] animate-sweep bg-[linear-gradient(115deg,transparent_38%,rgb(255_255_255/0.13)_50%,transparent_62%)]" />
          </div>
          <figcaption className="mono mt-[18px] -mx-16 text-center whitespace-nowrap">
            {profile.fullName}
            <span className="mt-1 block text-[0.62rem]">{profile.role}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}
