import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { scrollToId } from '../hooks/useSmoothScroll'
import { btnPrimary, btnGhost } from './ui'
import { profile } from '../data/content'

const lineCls = 'hero-line block overflow-hidden pb-[0.06em]'

export default function Hero() {
  const root = useRef(null)

  useGSAP(
    () => {
      gsap.from('.hero-line > span', { yPercent: 115, duration: 1.3, ease: 'power4.out', stagger: 0.12, delay: 0.15 })
      gsap.from('.hero-fade', { y: 26, opacity: 0, duration: 1, stagger: 0.12, delay: 0.55, ease: 'power3.out' })
      gsap.to('.hero-inner', {
        y: -90,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true },
      })
    },
    { scope: root },
  )

  const go = (id) => (e) => {
    e.preventDefault()
    scrollToId(id)
  }

  return (
    <section id="top" ref={root} className="relative pt-[clamp(120px,24vh,240px)] pb-[clamp(70px,14vh,150px)]">
      <div className="wrap">
        <div className="hero-inner max-w-[1040px]">
          <p className="hero-fade mono mb-[22px] flex items-center gap-2.5 before:h-px before:w-[34px] before:bg-cyan before:content-['']">
            Software engineering undergraduate
          </p>
          <h1 className="font-display text-[clamp(2.6rem,7vw,6.6rem)] leading-[0.92] font-extrabold tracking-[-0.025em] text-balance">
            <span className={lineCls}>
              <span className="block">I build</span>
            </span>
            <span className={lineCls}>
              <span className="text-grad block">worlds</span>
            </span>
            <span className={lineCls}>
              <span className="block">that move.</span>
            </span>
          </h1>
          <p className="hero-fade mt-7 mb-[34px] max-w-[46ch] text-[clamp(1rem,1.5vw,1.22rem)] text-[#b9d5df]">
            Full-stack and mobile apps with the MERN stack, React Native and Java Spring Boot, built end to end from REST APIs to deployment.
          </p>
          <div className="hero-fade flex flex-wrap gap-3.5">
            <a href="#work" onClick={go('work')} className={btnPrimary}>
              See the work
            </a>
            <a
              href={`${import.meta.env.BASE_URL}${profile.cv}`}
              download={profile.cv}
              className={btnGhost}
            >
              <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4 fill-none stroke-current stroke-2">
                <path d="M10 3v10m0 0-4-4m4 4 4-4M4 17h12" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              Download CV
            </a>
          </div>
          <div className="hero-fade mono mt-[clamp(40px,8vh,90px)] flex items-center gap-3.5">
            <i className="h-11 w-px animate-cue bg-linear-to-b from-cyan to-transparent" />
            Scroll to fly through
          </div>
        </div>
      </div>
    </section>
  )
}
