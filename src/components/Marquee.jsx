import { techs } from '../data/content'

// Endless strip of technology names. The list is drawn twice so the loop has no gap.
export default function Marquee() {
  return (
    <div aria-hidden="true" className="marquee-mask overflow-hidden border-y border-line bg-[rgb(3_12_20/0.45)] py-5">
      <div className="flex w-max animate-marquee">
        {[0, 1].map((half) => (
          <div key={half} className="flex gap-14 pr-14">
            {techs.map((t, i) => (
              <span
                key={t}
                className={`font-display text-[clamp(1.3rem,2.6vw,2rem)] font-bold whitespace-nowrap ${
                  i % 3 === 2
                    ? 'text-cyan opacity-85'
                    : 'text-transparent [-webkit-text-stroke:1px_rgb(126_233_245/0.55)]'
                }`}
              >
                {t}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}
