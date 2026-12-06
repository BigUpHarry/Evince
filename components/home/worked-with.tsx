import Image from "next/image"
import { AGENCIES } from "@/lib/agencies"

/** "Already rolling for agents at these agencies": grey agency logos rolling upward like end credits. */
export function WorkedWith() {
  return (
    <section className="py-16 md:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-2 lg:gap-20">
        <h2 className="font-serif text-[clamp(1.9rem,4vw,3rem)] leading-[1.05] font-[350] tracking-[-0.02em] text-balance text-foreground">
          Already rolling for agents at <em className="font-light text-primary-deeper">these agencies.</em>
        </h2>
        <div className="credits-window h-[260px] overflow-hidden">
          <ul className="credits-roll flex flex-col items-center">
            {[...AGENCIES, ...AGENCIES].map((a, i) => (
              <li
                key={`${a.name}-${i}`}
                aria-hidden={i >= AGENCIES.length || undefined}
                className="flex h-[72px] items-center justify-center"
              >
                <Image src={a.logo} alt={i < AGENCIES.length ? a.name : ""} width={a.width} height={a.height} unoptimized />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
