import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { stackGroups } from '../data/content'
import SectionHead from './SectionHead'

export default function Stack() {
  const root = useRef(null)

  useGSAP(
    () => {
      gsap.from('.panel', {
        y: 70,
        stagger: 0.12,
        ease: 'none',
        scrollTrigger: { trigger: '.panels', start: 'top 100%', end: 'top 60%', scrub: true },
      })
    },
    { scope: root },
  )

  return (
    <section id="stack" ref={root} className="wrap pt-[clamp(70px,12vh,140px)]">
      <SectionHead title="Skills" accent="&amp; tools">
        The tools I reach for when a project needs to go from idea to something people can use.
      </SectionHead>
      <div className="panels grid gap-[18px] md:grid-cols-2 lg:grid-cols-4">
        {stackGroups.map((g) => (
          <div
            key={g.title}
            className="panel rounded-[26px] border border-line bg-glass p-7 backdrop-blur-xl transition duration-300 hover:-translate-y-1.5 hover:border-cyan/50 hover:shadow-[0_30px_80px_-40px_rgb(47_143_224/0.8)]"
          >
            <span className="mono">{g.kicker}</span>
            <h3 className="mt-2.5 mb-[18px] font-display text-2xl font-bold">{g.title}</h3>
            <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
              {g.items.map((item, i) => (
                <li
                  key={item}
                  className="animate-float rounded-full border border-line bg-[rgb(126_233_245/0.06)] px-3 py-[7px] font-mono text-[0.7rem] tracking-[0.08em] text-[#cdeff6]"
                  style={{ animationDelay: `${-(i % 3) * 1.55}s` }}
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
