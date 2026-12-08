"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ArrowLeft, ArrowRight, Play } from "lucide-react"
import { FilmLightbox } from "@/components/home/film-lightbox"
import { useReducedMotionSafe } from "@/components/site/use-reduced-motion-safe"
import { WORK, type WorkFilm } from "@/lib/work"
import { cn } from "@/lib/utils"

/**
 * "Our work" as a film strip: large films side by side to swipe or step through. The one in the middle plays
 * (muted, only while the strip is on screen); clicking any film opens it full size.
 * NOT IN USE: Harry switched Home to the index (work-index.tsx) on 7 Dec 2026, as too many films were playing.
 */
export function WorkStrip() {
  const stripRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  const [onScreen, setOnScreen] = useState(false)
  const [open, setOpen] = useState<WorkFilm | null>(null)
  const reduce = useReducedMotionSafe()

  useEffect(() => {
    const strip = stripRef.current
    if (!strip) return
    const slides = new IntersectionObserver(
      (es) => es.forEach((e) => e.intersectionRatio > 0.6 && setActive(Number((e.target as HTMLElement).dataset.i))),
      { root: strip, threshold: [0.6] },
    )
    Array.from(strip.children).forEach((c) => slides.observe(c))
    const view = new IntersectionObserver(([e]) => setOnScreen(e.isIntersecting), { threshold: 0.3 })
    view.observe(strip)
    return () => {
      slides.disconnect()
      view.disconnect()
    }
  }, [])

  const go = (step: number) => {
    const next = Math.max(0, Math.min(WORK.length - 1, active + step))
    stripRef.current?.children[next]?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", inline: "center", block: "nearest" })
  }

  return (
    <section id="work" aria-roledescription="carousel" aria-label="Our work" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="font-serif text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.04] font-[350] tracking-[-0.02em] text-foreground">
          Our <em className="font-light text-primary-deeper">work.</em>
        </h2>
      </div>

      <div
        ref={stripRef}
        className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-[max(1.5rem,calc((100vw-69rem)/2))] pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {WORK.map((f, i) => (
          <div key={f.slug} data-i={i} aria-roledescription="slide" aria-label={`${i + 1} of ${WORK.length}: ${f.title}`} className="w-[min(82vw,47.5rem)] flex-none snap-center">
            <button
              type="button"
              onClick={() => setOpen(f)}
              aria-label={`Watch ${f.title}, ${f.runtime}`}
              className={cn(
                "relative block aspect-video w-full overflow-hidden rounded-xl transition duration-500 ease-[cubic-bezier(.22,1,.36,1)] motion-reduce:transition-none",
                i === active ? "" : "scale-[.94] opacity-60",
              )}
            >
              <Image src={f.poster} alt="" fill sizes="(min-width: 1440px) 53vw, (min-width: 1024px) 760px, 82vw" className="object-cover" />
              {i === active && onScreen && !reduce && <ActiveLoop film={f} />}
              <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-2 rounded-full bg-ink/70 py-1.5 pr-3.5 pl-2.5 text-[0.8125rem] text-white backdrop-blur-sm">
                <Play size="0.75rem" fill="currentColor" aria-hidden /> Watch · {f.runtime}
              </span>
            </button>
            <p className="mt-3 font-serif text-2xl text-foreground">{f.title}</p>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-5 flex max-w-6xl items-center gap-2.5 px-6">
        <button type="button" aria-label="Previous film" disabled={active === 0} onClick={() => go(-1)} className="grid h-11 w-11 place-items-center rounded-full border border-ink transition hover:bg-ink hover:text-background disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-foreground">
          <ArrowLeft size="1.125rem" strokeWidth={1.6} />
        </button>
        <button type="button" aria-label="Next film" disabled={active === WORK.length - 1} onClick={() => go(1)} className="grid h-11 w-11 place-items-center rounded-full border border-ink transition hover:bg-ink hover:text-background disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-foreground">
          <ArrowRight size="1.125rem" strokeWidth={1.6} />
        </button>
        <span aria-live="polite" className="ml-auto text-sm text-muted-foreground tabular-nums">
          {String(active + 1).padStart(2, "0")} / {String(WORK.length).padStart(2, "0")}
        </span>
      </div>

      <FilmLightbox film={open} onClose={() => setOpen(null)} />
    </section>
  )
}

function ActiveLoop({ film }: { film: WorkFilm }) {
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = true // React doesn't render the muted attribute, which browsers need for autoplay.
    v.play().catch(() => {})
  }, [])
  return <video ref={ref} src={film.src} poster={film.poster} muted loop playsInline aria-hidden className="absolute inset-0 h-full w-full object-cover" />
}
