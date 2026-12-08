import Image from "next/image"
import { Check } from "lucide-react"
import { STEPS } from "@/lib/how-it-works"

type Art = (typeof STEPS)[number]["art"]

/** How it works: three numbered steps, each shown with a picture of the real thing. */
export function HowItWorksSteps() {
  return (
    <section id="how-it-works" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="font-serif text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.04] font-[350] tracking-[-0.02em] text-foreground">
          How it <em className="font-light text-primary-deeper">works.</em>
        </h2>
        <ol className="mt-14 grid gap-12 md:grid-cols-3 md:gap-9">
          {STEPS.map((s, i) => (
            <li key={s.title}>
              <StepArt art={s.art} />
              <div className="mt-6 flex items-center gap-3 font-serif text-[0.95rem] text-primary">
                <span aria-hidden>{i + 1}</span>
                <span aria-hidden className="h-px flex-1 bg-ink/15" />
              </div>
              <h3 className="mt-4 font-serif text-[clamp(1.5rem,2.4vw,1.9rem)] leading-[1.1] font-[350] text-foreground">
                <span className="sr-only">Step {i + 1}: </span>
                {s.title} {s.titleEm && <em className="font-light text-primary-deeper">{s.titleEm}</em>}
              </h3>
              <p className="mt-2.5 max-w-[34ch] leading-relaxed text-muted-foreground">{s.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

function StepArt({ art }: { art: Art }) {
  if (art.kind === "photos") {
    const place = ["left-[2%] top-8 -rotate-[8deg]", "left-[20%] top-2.5 -rotate-2", "left-[38%] top-9 rotate-6"]
    return (
      <div aria-hidden className="relative h-56">
        {art.images.map((src, i) => (
          <div key={src} className={`absolute aspect-[3/2] w-[58%] overflow-hidden rounded-md shadow-[0_0.5rem_1.25rem_-0.625rem_rgba(26,26,26,.4)] ${place[i]}`}>
            <Image src={src} alt="" fill sizes="(min-width: 1440px) 14vw, (min-width: 768px) 200px, 55vw" className="object-cover" />
          </div>
        ))}
      </div>
    )
  }
  if (art.kind === "checked") {
    return (
      <div aria-hidden className="relative h-56 overflow-hidden rounded-xl">
        <Image src={art.image} alt="" fill sizes="(min-width: 1440px) 25vw, (min-width: 768px) 360px, 100vw" className="object-cover" />
        <span className="absolute right-3 bottom-3 inline-flex items-center gap-2 rounded-full bg-surface py-1.5 pr-3 pl-1.5 text-[0.8125rem] text-foreground">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-primary text-white">
            <Check size="0.75rem" strokeWidth={3} />
          </span>
          Checked by a person
        </span>
      </div>
    )
  }
  return (
    <div aria-hidden className="flex h-56 items-end justify-center gap-3">
      <div className="relative aspect-video w-[62%] overflow-hidden rounded-lg">
        <Image src={art.film} alt="" fill sizes="(min-width: 1440px) 16vw, (min-width: 768px) 220px, 60vw" className="object-cover" />
      </div>
      <div className="relative aspect-[9/19] w-[24%] overflow-hidden rounded-2xl border-[0.3125rem] border-ink">
        <Image src={art.reel} alt="" fill sizes="(min-width: 1440px) 7vw, (min-width: 768px) 90px, 25vw" className="object-cover" />
      </div>
    </div>
  )
}
