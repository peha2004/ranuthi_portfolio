import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { projects } from '../data/content'
import SectionHead from './SectionHead'
import ProjectCard from './ProjectCard'

export default function Work() {
  const root = useRef(null)

  // Cards rise in, then each one shrinks and darkens when the next card slides over it
  useGSAP(
    () => {
      const items = gsap.utils.toArray('.stack-item')
      items.forEach((item, i) => {
        const card = item.querySelector('.card-scale')
        gsap.fromTo(
          card,
          { rotationX: 9, y: 70, transformPerspective: 1400 },
          {
            rotationX: 0,
            y: 0,
            ease: 'none',
            scrollTrigger: { trigger: item, start: 'top 100%', end: 'top 55%', scrub: true },
          },
        )
        const next = items[i + 1]
        if (next) {
          gsap.to(card, {
            scale: 0.9,
            filter: 'brightness(.55)',
            ease: 'none',
            scrollTrigger: { trigger: next, start: 'top 85%', end: 'top 20%', scrub: true },
          })
        }
      })
    },
    { scope: root },
  )

  return (
    <section id="work" ref={root} className="wrap pt-[clamp(70px,12vh,140px)]">
      <SectionHead title="Selected" accent="work">
        From full-stack web apps to mobile and microservices. Scroll and the cards stack on top of each other.
      </SectionHead>
      <div className="pb-[clamp(60px,10vh,120px)]">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </section>
  )
}
