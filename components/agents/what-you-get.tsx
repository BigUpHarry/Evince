"use client"

import { useState } from "react"
import { ArrowRight, Play } from "lucide-react"
import { BeforeAfterSlider } from "@/components/home/before-after-slider"
import { FilmLightbox } from "@/components/home/film-lightbox"
import { LoopVideo } from "@/components/site/loop-video"
import { useOrderLink } from "@/components/agents/use-order-link"
import { BEFORE_AFTER_PAIRS } from "@/lib/before-after"
import { WORK, WORK_REEL, type WorkFilm } from "@/lib/work"

const FILM = WORK.find((f) => f.slug === "22-wharf-road")!

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-ink/75 py-1.5 pr-3.5 pl-2.5 text-[0.8125rem] text-white backdrop-blur-sm">
      <Play size="0.75rem" fill="currentColor" aria-hidden />
      {children}
    </span>
  )
}

/** "See what you get" (idea A, Harry 7 Dec 2026): the film beside its vertical reel, then a virtually staged room. */
export function WhatYouGet() {
  const [open, setOpen] = useState<WorkFilm | null>(null)
  const [percent, setPercent] = useState(50)
  const goToOrder = useOrderLink()
  const pair = BEFORE_AFTER_PAIRS[0]

  return (
    <section id="what-you-get" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="font-serif text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.04] font-[350] tracking-[-0.02em] text-foreground">
          See what you <em className="font-light text-primary-deeper">get.</em>
        </h2>
        <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-muted-foreground">
          From one set of listing photos: a landscape film for the listing and a vertical reel for Instagram and TikTok. Same home, two
          shapes.
        </p>

        <div className="mt-10 grid items-end gap-8 md:grid-cols-[1fr_auto] md:gap-10">
          <div>
            <button
              type="button"
              onClick={() => setOpen(FILM)}
              aria-label={`Watch the ${FILM.title} landscape film, ${FILM.runtime}`}
              className="relative block aspect-video w-full overflow-hidden rounded-2xl"
            >
              <LoopVideo src={FILM.src} poster={FILM.poster} sizes="(min-width: 1440px) 53vw, (min-width: 768px) 760px, 100vw" />
              <Pill>Watch · {FILM.runtime}</Pill>
            </button>
            <Caption n={1} title="The landscape film" body="60 to 90 seconds, with your branding, captions and music. For the listing page, your website and email." />
          </div>
          <div className="w-[min(60vw,15rem)] md:w-[14.375rem]">
            <button
              type="button"
              onClick={() => setOpen({ ...WORK_REEL, title: `${WORK_REEL.title} vertical reel` })}
              aria-label={`Watch the ${WORK_REEL.title} vertical reel`}
              className="relative block aspect-[9/19] w-full overflow-hidden rounded-[1.75rem] border-[0.375rem] border-ink bg-ink"
            >
              <LoopVideo src={WORK_REEL.src} poster={WORK_REEL.poster} className="rounded-[1.375rem] overflow-hidden" sizes="(min-width: 1440px) 17vw, 240px" />
              <Pill>Watch</Pill>
            </button>
            <Caption n={2} title="The vertical reel" body="25 to 30 seconds, made to fill the phone. For Instagram and TikTok." />
          </div>
        </div>

        <ul className="mt-10 flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-foreground/75 md:text-lg" aria-label="Included with every listing film">
          {["Both from the same photos", "Your branding", "Captions and music", "Live in 48 hours"].map((f, i) => (
            <li key={f} className="flex items-center gap-3">
              {i > 0 && <span aria-hidden className="h-1 w-1 rounded-full bg-primary" />}
              {f}
            </li>
          ))}
        </ul>

        <div className="mt-16 grid items-center gap-8 border-t border-ink/15 pt-12 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
          <div>
            <h3 className="font-serif text-[clamp(1.6rem,2.8vw,2.25rem)] leading-[1.1] font-[350] text-foreground">
              Empty room? <em className="font-light text-primary-deeper">Shown furnished.</em>
            </h3>
            <p className="mt-3 max-w-[40ch] leading-relaxed text-muted-foreground">
              With the Staged Film, up to 4 empty rooms are shown furnished. Each one says Virtually staged for as long as it is on screen.
              Nothing else in the home is changed.
            </p>
          </div>
          <div>
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
              <BeforeAfterSlider pair={pair} percent={percent} onChange={setPercent} locked={false} />
              <span className="pointer-events-none absolute right-3.5 bottom-3.5 rounded-full bg-ink/75 px-3 py-1.5 text-xs font-semibold text-white">
                Virtually staged
              </span>
            </div>
            <p className="mt-2 text-sm text-muted-foreground">Drag the handle, or use the arrow keys.</p>
          </div>
        </div>

        <a
          href="#order"
          onClick={(e) => goToOrder(e)}
          className="group mt-12 inline-flex min-h-11 items-center gap-3.5 text-[1.05rem] font-medium text-foreground"
        >
          Send my listing
          <span
            aria-hidden
            className="grid h-11 w-11 place-items-center rounded-full border border-ink transition duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-rotate-45 group-hover:bg-ink group-hover:text-background group-focus-visible:-rotate-45 group-focus-visible:bg-ink group-focus-visible:text-background motion-reduce:transition-none"
          >
            <ArrowRight size="1.125rem" strokeWidth={1.6} />
          </span>
        </a>
      </div>
      <FilmLightbox film={open} onClose={() => setOpen(null)} />
    </section>
  )
}

function Caption({ n, title, body }: { n: number; title: string; body: string }) {
  return (
    <div className="mt-4 flex gap-3">
      <span aria-hidden className="font-serif text-lg text-primary">
        {n}
      </span>
      <div>
        <h3 className="font-serif text-xl text-foreground">{title}</h3>
        <p className="mt-1 max-w-[38ch] text-[0.95rem] leading-relaxed text-muted-foreground">{body}</p>
      </div>
    </div>
  )
}
