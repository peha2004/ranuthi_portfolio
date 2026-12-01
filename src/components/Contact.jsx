import { useRef, useState } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { profile } from '../data/content'
import { btnSmall, btnPrimary, btnGhost } from './ui'

export default function Contact() {
  const root = useRef(null)
  const mailRef = useRef(null)
  const [label, setLabel] = useState('Copy email')

  useGSAP(
    () => {
      gsap.from('.contact-title', {
        y: 70,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top 90%', end: 'top 50%', scrub: true },
      })
    },
    { scope: root },
  )

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setLabel('Copied')
    } catch {
      // Clipboard blocked: select the address so Ctrl+C works
      const range = document.createRange()
      range.selectNodeContents(mailRef.current)
      const sel = window.getSelection()
      sel.removeAllRanges()
      sel.addRange(range)
      setLabel('Press Ctrl+C')
    }
    setTimeout(() => setLabel('Copy email'), 1800)
  }

  return (
    <section id="contact" ref={root} className="wrap pt-[clamp(90px,16vh,190px)] pb-10 text-center">
      <span className="mono mb-[22px] block">Contact</span>
      <h2 className="contact-title mb-[30px] font-display text-[clamp(2.6rem,8.4vw,7.4rem)] leading-[0.94] font-extrabold tracking-[-0.03em] text-balance [text-shadow:0_2px_30px_rgb(2_6_13/0.85)]">
        Let's make something <span className="text-grad">that moves.</span>
      </h2>
      <div className="inline-flex flex-wrap items-center justify-center gap-3.5 rounded-full border border-line bg-glass py-2.5 pr-2.5 pl-6 backdrop-blur-xl">
        <span ref={mailRef} className="font-mono text-[0.9rem] break-all text-[#d9f7ff] select-all">
          {profile.email}
        </span>
        <button type="button" onClick={copy} className={btnSmall}>
          {label}
        </button>
      </div>
      <div className="mt-7 flex flex-wrap justify-center gap-3.5">
        <a href={`${import.meta.env.BASE_URL}${profile.cv}`} download={profile.cv} className={btnPrimary}>
          <svg viewBox="0 0 20 20" aria-hidden="true" className="size-4 fill-none stroke-current stroke-2">
            <path d="M10 3v10m0 0-4-4m4 4 4-4M4 17h12" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          Download CV
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" className={btnGhost}>
          LinkedIn
        </a>
        <a href={profile.github} target="_blank" rel="noreferrer" className={btnGhost}>
          GitHub
        </a>
      </div>
      <p className="mono mt-6">{profile.location}</p>
      <footer className="mono mt-[clamp(60px,10vh,110px)] flex flex-wrap justify-between gap-3 border-t border-line pt-[60px] pb-[calc(70px+env(safe-area-inset-bottom,0px))]">
        <span>© 2026 {profile.fullName}</span>
        <span>Built with React, Tailwind, Three.js and GSAP</span>
      </footer>
    </section>
  )
}
