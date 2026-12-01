import { useRef } from 'react'
import PreviewCanvas from './PreviewCanvas'
import { btnGhost } from './ui'
import { reducedMotion } from '../lib/store'

export default function ProjectCard({ project, index }) {
  const cardRef = useRef(null)
  const speedRef = useRef(1)

  const onMove = (e) => {
    if (e.pointerType === 'touch' || reducedMotion()) return
    const el = cardRef.current
    const r = el.getBoundingClientRect()
    const x = (e.clientX - r.left) / r.width
    const y = (e.clientY - r.top) / r.height
    el.style.setProperty('--rx', `${((0.5 - y) * 7).toFixed(2)}deg`)
    el.style.setProperty('--ry', `${((x - 0.5) * 9).toFixed(2)}deg`)
    el.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`)
    el.style.setProperty('--my', `${(y * 100).toFixed(1)}%`)
    el.dataset.hot = 'true'
  }

  const onEnter = () => {
    speedRef.current = 2.6
  }

  const onLeave = () => {
    speedRef.current = 1
    const el = cardRef.current
    el.style.setProperty('--rx', '0deg')
    el.style.setProperty('--ry', '0deg')
    delete el.dataset.hot
  }

  return (
    <article
      className="stack-item sticky top-[calc(max(70px,9vh)+var(--i)*16px)] mb-[14vh] last:mb-0 md:top-[calc(max(76px,10vh)+var(--i)*22px)]"
      style={{ '--i': index }}
    >
      <div className="card-scale origin-top will-change-transform">
        <div
          ref={cardRef}
          onPointerMove={onMove}
          onPointerEnter={onEnter}
          onPointerLeave={onLeave}
          className="tilt spin-border group relative grid gap-[clamp(18px,3vw,44px)] rounded-[30px] bg-[linear-gradient(160deg,#0a2234,#030a12)] p-[clamp(16px,2.4vw,28px)] shadow-[0_50px_120px_-50px_rgb(47_143_224/0.55),inset_0_1px_0_rgb(255_255_255/0.06)] md:min-h-[clamp(400px,60vh,540px)] md:grid-cols-[1fr_1.15fr]"
        >
          <div className="flex min-w-0 flex-col justify-between gap-6 p-[clamp(6px,1.4vw,18px)]">
            <div>
              <span className="mono">{project.kicker}</span>
              <h3 className="mt-3.5 mb-4 font-display text-[clamp(1.9rem,3.8vw,3.2rem)] leading-none font-extrabold tracking-[-0.02em]">
                {project.title}
              </h3>
              <p className="m-0 max-w-[40ch] text-[#b4cfda]">{project.desc}</p>
            </div>
            <div className="flex flex-col items-start gap-4">
              <ul className="m-0 flex list-none flex-wrap gap-2 p-0">
                {project.tags.map((tag) => (
                  <li key={tag} className="rounded-full border border-line bg-[rgb(126_233_245/0.06)] px-3 py-[7px] font-mono text-[0.7rem] tracking-[0.08em] text-[#cdeff6]">
                    {tag}
                  </li>
                ))}
              </ul>
              {project.link && (
                <a href={project.link} target="_blank" rel="noreferrer" className={btnGhost}>
                  View on GitHub
                </a>
              )}
            </div>
          </div>

          <div className="relative order-first min-h-[210px] min-w-0 overflow-hidden rounded-[20px] border border-line md:order-none md:min-h-[260px]">
            <PreviewCanvas kind={project.kind} hue={project.hue} seed={project.seed} speedRef={speedRef} />
            <span className="mono absolute top-3 left-3.5 flex items-center gap-2 text-[#d9f7ff] before:size-[7px] before:animate-blink before:rounded-full before:bg-[#ff6b8a] before:content-['']">
              Live loop
            </span>
          </div>

          <span className="glare pointer-events-none absolute inset-0 z-[2] rounded-[inherit] opacity-0 transition-opacity duration-300 group-data-[hot=true]:opacity-100" />
        </div>
      </div>
    </article>
  )
}
