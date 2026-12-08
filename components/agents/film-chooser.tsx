"use client"

import { useState } from "react"
import Image from "next/image"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { LoopVideo } from "@/components/site/loop-video"
import { useOrderLink } from "@/components/agents/use-order-link"
import { FILM_CHOICES, type FilmChoice } from "@/lib/agent-films"
import { EASE_OUT } from "@/lib/motion"
import { cn } from "@/lib/utils"

const ring =
  "grid h-11 w-11 flex-none place-items-center rounded-full border border-ink transition duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-rotate-45 group-hover:bg-ink group-hover:text-background group-focus-visible:-rotate-45 group-focus-visible:bg-ink group-focus-visible:text-background motion-reduce:transition-none"

/** "Three films. Pick by your listing." (idea A, Harry 7 Dec 2026): tap your situation, see the film that fits. No prices. */
export function FilmChooser() {
  const [pickedId, setPickedId] = useState<FilmChoice["id"]>("staged-film")
  const film = FILM_CHOICES.find((f) => f.id === pickedId)!
  const goToOrder = useOrderLink()

  return (
    <section id="films" className="scroll-mt-24 bg-white py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="font-serif text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.04] font-[350] tracking-[-0.02em] text-foreground">
          Three films. <em className="font-light text-primary-deeper">Pick by your listing.</em>
        </h2>
        <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-muted-foreground">
          Tell us what the listing needs and we&apos;ll show you the film that fits.
        </p>

        <p id="film-ask" className="mt-10 text-sm text-muted-foreground">
          This listing is…
        </p>
        <div role="group" aria-labelledby="film-ask" className="mt-3 grid border-t border-ink/15 sm:grid-cols-3">
          {FILM_CHOICES.map((f) => {
            const on = f.id === pickedId
            return (
              <button
                key={f.id}
                type="button"
                aria-pressed={on}
                onClick={() => setPickedId(f.id)}
                className={cn(
                  "flex min-h-16 items-start gap-3 border-b border-ink/15 py-4 text-left transition-colors sm:border-b-2 sm:pr-4",
                  on ? "sm:border-b-primary" : "sm:border-b-transparent hover:sm:border-b-ink/30",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "mt-1.5 grid h-4 w-4 flex-none place-items-center rounded-full border transition-colors",
                    on ? "border-primary" : "border-ink/40",
                  )}
                >
                  <span className={cn("h-2 w-2 rounded-full transition-colors", on ? "bg-primary" : "bg-transparent")} />
                </span>
                <span>
                  <span className="block font-serif text-[1.45rem] leading-tight text-foreground">{f.situation}</span>
                  <span className="mt-0.5 block text-sm text-muted-foreground">{f.situationLine}</span>
                </span>
              </button>
            )
          })}
        </div>

        <div aria-live="polite" className="mt-10">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={film.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.35, ease: EASE_OUT }}
              className="grid items-center gap-8 md:grid-cols-[1.1fr_1fr] md:gap-12"
            >
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                {film.media.kind === "film" ? (
                  <LoopVideo src={film.media.src} poster={film.media.poster} sizes="(min-width: 1440px) 42vw, (min-width: 768px) 600px, 100vw" />
                ) : (
                  <>
                    <Image src={film.media.image} alt="A living room shown furnished" fill sizes="(min-width: 1440px) 42vw, (min-width: 768px) 600px, 100vw" className="object-cover" />
                    <span className="absolute right-3.5 bottom-3.5 rounded-full bg-ink/75 px-3 py-1.5 text-xs font-semibold text-white">
                      Virtually staged
                    </span>
                  </>
                )}
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{film.fits}</p>
                <h3 className="mt-1 font-serif text-[clamp(2rem,3.6vw,2.75rem)] leading-[1.05] font-[350] text-foreground">
                  {film.name} <em className="font-light text-primary-deeper">{film.nameEm}</em>
                </h3>
                {film.recommended && (
                  <p className="mt-2 inline-flex items-center gap-2 text-sm font-medium text-primary-deeper">
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-primary" />
                    Recommended
                  </p>
                )}
                <ul className="mt-5 grid gap-2.5 text-foreground/85">
                  {film.builds && <li className="text-muted-foreground italic">{film.builds}, plus:</li>}
                  {film.includes.map((p) => (
                    <li key={p} className="flex items-baseline gap-3">
                      <span aria-hidden className="h-[0.3125rem] w-[0.3125rem] flex-none -translate-y-[0.1875rem] rounded-full bg-primary" />
                      {p}
                    </li>
                  ))}
                </ul>
                <a
                  href={`#order`}
                  onClick={(e) => goToOrder(e, film.id)}
                  className="group mt-7 inline-flex min-h-11 items-center gap-3.5 text-[1.05rem] font-medium text-foreground"
                >
                  Choose {film.name} {film.nameEm}
                  <span aria-hidden className={ring}>
                    <ArrowRight size="1.125rem" strokeWidth={1.6} />
                  </span>
                </a>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mt-16 grid gap-8 border-t border-ink/15 pt-10 md:grid-cols-2 md:gap-14">
          <div>
            <h3 className="font-serif text-2xl text-foreground">More rooms to stage?</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              Staged Film covers up to 4 rooms. Add extra staged rooms when you order, each one labelled &quot;Virtually staged&quot;.{" "}
              <a href="#order" onClick={(e) => goToOrder(e, "staged-film", true)} className="font-medium text-foreground underline decoration-primary underline-offset-4">
                Add rooms to my order
              </a>
            </p>
          </div>
          <div>
            <h3 className="font-serif text-2xl text-foreground">Ordering for the office?</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">
              An office pack is 10 Listing Films, paid up front. Any agent in the office can use them, for 6 months.{" "}
              <a href="#order" onClick={(e) => goToOrder(e, "office-pack")} className="font-medium text-foreground underline decoration-primary underline-offset-4">
                Ask about an office pack
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
