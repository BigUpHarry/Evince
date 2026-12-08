"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { ArrowDown, Play } from "lucide-react"
import { BeforeAfterSlider } from "@/components/home/before-after-slider"
import { FilmLightbox } from "@/components/home/film-lightbox"
import { LoopVideo } from "@/components/site/loop-video"
import { useReducedMotionSafe } from "@/components/site/use-reduced-motion-safe"
import { BEFORE_AFTER_PAIRS } from "@/lib/before-after"
import { WORK, WORK_REEL, type WorkFilm } from "@/lib/work"
import { cn } from "@/lib/utils"

const FILM = WORK.find((f) => f.slug === "22-wharf-road")!
const STILLS = Array.from({ length: 8 }, (_, i) => `/images/films/22-wharf-road/still-${i + 1}.jpg`)

function Pill({ children }: { children: React.ReactNode }) {
  return (
    <span className="absolute bottom-3 left-3 inline-flex items-center gap-2 rounded-full bg-ink/75 py-1.5 pr-3.5 pl-2.5 text-[0.8125rem] text-white backdrop-blur-sm">
      <Play size="0.75rem" fill="currentColor" aria-hidden />
      {children}
    </span>
  )
}

/** A placeholder for the photographer's own branding, so the white label idea is visible. */
function YourBrand({ small }: { small?: boolean }) {
  return (
    <span
      aria-hidden
      className={cn(
        "absolute top-3 right-3 rounded-md bg-surface/95 font-serif leading-none text-foreground shadow-sm",
        small ? "px-2 py-1 text-[0.6875rem]" : "px-2.5 py-1.5 text-sm",
      )}
    >
      Your Studio
    </span>
  )
}

/** "What your agents get" (idea A, Harry 7 Dec 2026): the gallery, 48 hours later the film and reel, then a staged room. */
export function YourGallery() {
  const [open, setOpen] = useState<WorkFilm | null>(null)
  const [percent, setPercent] = useState(50)
  const pair = BEFORE_AFTER_PAIRS[0]
  const reduce = useReducedMotionSafe()
  const sheetRef = useRef<HTMLUListElement>(null)
  const [lit, setLit] = useState(-1)

  // While the contact sheet is on screen, light one still at a time: these photos made that film.
  useEffect(() => {
    const el = sheetRef.current
    if (!el || reduce) return
    let timer: ReturnType<typeof setInterval> | undefined
    const obs = new IntersectionObserver(([e]) => {
      clearInterval(timer)
      if (e.isIntersecting) timer = setInterval(() => setLit((i) => (i + 1) % STILLS.length), 1400)
      else setLit(-1)
    }, { threshold: 0.4 })
    obs.observe(el)
    return () => {
      obs.disconnect()
      clearInterval(timer)
    }
  }, [reduce])

  return (
    <section id="what-agents-get" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="font-serif text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.04] font-[350] tracking-[-0.02em] text-foreground">
          The gallery you shot. <em className="font-light text-primary-deeper">The film your agents get.</em>
        </h2>
        <p className="mt-4 max-w-[46ch] text-lg leading-relaxed text-muted-foreground">
          We make a landscape film and a vertical reel from the photos you already delivered. Your branding on both. Nothing new to shoot.
        </p>

        <div className="mt-10 rounded-2xl border border-ink/10 bg-surface p-3 sm:p-4">
          <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 px-1 pb-3 text-sm text-muted-foreground">
            <span>
              <b className="font-medium text-foreground">Your delivered gallery</b> · 22 Wharf Road
            </span>
            <span>8 of the photos used</span>
          </div>
          <ul ref={sheetRef} aria-label="Gallery photos the film was made from" className="grid grid-cols-4 gap-1.5 sm:gap-2">
            {STILLS.map((src, i) => (
              <li
                key={src}
                className={cn(
                  "relative aspect-[3/2] overflow-hidden rounded-md outline-2 outline-offset-2 transition-[outline-color] duration-500",
                  lit === i ? "outline outline-primary" : "outline-transparent",
                )}
              >
                <Image src={src} alt="" fill sizes="(min-width: 1440px) 19vw, (min-width: 1024px) 270px, 25vw" className="object-cover" />
              </li>
            ))}
          </ul>
        </div>

        <p className="my-6 flex items-center gap-3 font-serif text-xl text-primary-deeper italic">
          <ArrowDown size="1.125rem" strokeWidth={1.6} aria-hidden />
          48 hours later
        </p>

        <div className="grid items-end gap-8 md:grid-cols-[1fr_auto] md:gap-10">
          <div>
            <button
              type="button"
              onClick={() => setOpen(FILM)}
              aria-label={`Watch the ${FILM.title} landscape film, ${FILM.runtime}`}
              className="relative block aspect-video w-full overflow-hidden rounded-2xl"
            >
              <LoopVideo src={FILM.src} poster={FILM.poster} sizes="(min-width: 1440px) 53vw, (min-width: 768px) 760px, 100vw" />
              <YourBrand />
              <Pill>Watch · {FILM.runtime}</Pill>
            </button>
            <h3 className="mt-4 font-serif text-xl text-foreground">The landscape film</h3>
            <p className="mt-1 max-w-[38ch] text-[0.95rem] leading-relaxed text-muted-foreground">
              60 to 90 seconds, with captions and music. For the listing page, the agent&apos;s website and email.
            </p>
          </div>
          <div className="w-[min(60vw,15rem)] md:w-[14.375rem]">
            <button
              type="button"
              onClick={() => setOpen({ ...WORK_REEL, title: `${WORK_REEL.title} vertical reel` })}
              aria-label={`Watch the ${WORK_REEL.title} vertical reel`}
              className="relative block aspect-[9/19] w-full overflow-hidden rounded-[1.75rem] border-[0.375rem] border-ink bg-ink"
            >
              <LoopVideo src={WORK_REEL.src} poster={WORK_REEL.poster} className="overflow-hidden rounded-[1.375rem]" sizes="(min-width: 1440px) 17vw, 240px" />
              <YourBrand small />
              <Pill>Watch</Pill>
            </button>
            <h3 className="mt-4 font-serif text-xl text-foreground">The vertical reel</h3>
            <p className="mt-1 max-w-[38ch] text-[0.95rem] leading-relaxed text-muted-foreground">
              25 to 30 seconds, made to fill the phone. For Instagram and TikTok.
            </p>
          </div>
        </div>
        <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-primary" />
          &quot;Your Studio&quot; shows where your branding goes. Your films carry your branding only.
        </p>

        <ul className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-foreground/75 md:text-lg" aria-label="Every partner film">
          {["Made from your photos", "Your branding only", "A person checks every shot", "48 hours from the gallery"].map((f, i) => (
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
              Empty rooms can be shown furnished. Each one says Virtually staged for as long as it is on screen. Nothing else in the home is
              changed.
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
      </div>
      <FilmLightbox film={open} onClose={() => setOpen(null)} />
    </section>
  )
}
