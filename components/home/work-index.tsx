"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { Play } from "lucide-react"
import { FilmLightbox } from "@/components/home/film-lightbox"
import { WORK, type WorkFilm } from "@/lib/work"

/**
 * "Our work" as a credits-style index: one row per film; on desktop a small silent preview follows the pointer, and
 * a click opens the full film with sound. Phones show a still with Play; nothing plays until it's tapped. Harry switched to this from the film strip on 7 Dec 2026 (too many films
 * playing on Home); the strip is kept in work-strip.tsx.
 */
export function WorkIndex() {
  const [open, setOpen] = useState<WorkFilm | null>(null)
  const [hover, setHover] = useState<WorkFilm | null>(null)
  const floatRef = useRef<HTMLDivElement>(null)

  return (
    <section id="work" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="font-serif text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.04] font-[350] tracking-[-0.02em] text-foreground">
          Our <em className="font-light text-primary-deeper">work.</em>
        </h2>
        <ul className="mt-11 border-t border-ink/15">
          {WORK.map((f) => (
            <li key={f.slug}>
              <button
                type="button"
                aria-label={`Watch ${f.title}, ${f.runtime}`}
                onClick={() => {
                  setHover(null)
                  setOpen(f)
                }}
                onMouseEnter={() => setHover(f)}
                onMouseLeave={() => setHover(null)}
                onMouseMove={(e) => {
                  if (floatRef.current) floatRef.current.style.transform = `translate(${e.clientX + 40}px, ${e.clientY - 100}px)`
                }}
                className="grid w-full grid-cols-[1fr_auto] items-baseline gap-x-6 border-b border-ink/15 py-6 text-left transition-[padding] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:pl-3 motion-reduce:transition-none"
              >
                <span className="relative col-span-2 mb-4 block aspect-video overflow-hidden rounded-lg lg:hidden">
                  <Image src={f.poster} alt="" fill sizes="100vw" className="object-cover" />
                  <span className="absolute bottom-3.5 left-3.5 inline-flex items-center gap-2 rounded-full bg-ink/70 py-1.5 pr-3.5 pl-2.5 text-[0.8125rem] text-white">
                    <Play size="0.75rem" fill="currentColor" aria-hidden /> Play
                  </span>
                </span>
                <span className="font-serif text-[clamp(1.9rem,3.4vw,2.9rem)] leading-tight text-foreground">{f.title}</span>
                <span className="text-sm text-muted-foreground tabular-nums">{f.runtime}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div
        ref={floatRef}
        aria-hidden
        className={`pointer-events-none fixed top-0 left-0 z-40 hidden aspect-video w-[21.25rem] overflow-hidden rounded-lg shadow-[0_1.25rem_3.125rem_-1.25rem_rgba(26,26,26,.5)] transition-opacity duration-200 lg:block ${hover ? "opacity-100" : "opacity-0"}`}
      >
        {hover && (
          <video key={hover.slug} src={hover.src} muted autoPlay loop playsInline ref={(v) => { if (v) v.muted = true }} className="h-full w-full object-cover" />
        )}
      </div>
      <FilmLightbox film={open} onClose={() => setOpen(null)} />
    </section>
  )
}
