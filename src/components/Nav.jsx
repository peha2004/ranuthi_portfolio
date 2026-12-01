import { useEffect, useRef } from 'react'
import { navLinks, profile } from '../data/content'
import { scrollProgress } from '../lib/store'
import { scrollToId } from '../hooks/useSmoothScroll'
import { btnSmall } from './ui'

export default function Nav() {
  const barRef = useRef(null)

  // The thin gradient line under the bar shows how far you have scrolled
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      barRef.current?.style.setProperty('--p', scrollProgress().toFixed(4))
    }
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  const go = (id) => (e) => {
    e.preventDefault()
    scrollToId(id)
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-20 flex justify-center px-4 pt-[calc(12px+env(safe-area-inset-top,0px))]">
      <div className="pointer-events-auto relative flex w-[min(1100px,100%)] items-center justify-between gap-4 rounded-full border border-line bg-[rgb(4_14_24/0.55)] py-2.5 pr-3 pl-[22px] backdrop-blur-xl">
        <a href="#top" onClick={go('top')} className="font-display text-[0.95rem] font-extrabold tracking-[0.12em]">
          {profile.name.toUpperCase()}
        </a>
        <nav aria-label="Sections" className="hidden gap-[26px] md:flex">
          {navLinks.map((l) => (
            <a key={l.id} href={`#${l.id}`} onClick={go(l.id)} className="text-[0.86rem] text-muted transition-colors hover:text-ink">
              {l.label}
            </a>
          ))}
        </nav>
        <a href="#contact" onClick={go('contact')} className={btnSmall}>
          Let's talk
        </a>
        <i
          ref={barRef}
          className="absolute right-6 bottom-[-1px] left-6 h-0.5 origin-left rounded bg-grad"
          style={{ transform: 'scaleX(var(--p, 0))' }}
        />
      </div>
    </header>
  )
}
