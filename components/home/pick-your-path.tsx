"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { useReducedMotionSafe } from "@/components/site/use-reduced-motion-safe"
import { DOORS, type Door } from "@/lib/doors"

/**
 * "Pick your path": a split screen, one half per door, each with its own film playing softly behind a cream fade.
 * On wide screens the half you point at (or tab to) widens. On phones the halves stack.
 */
export function PickYourPath() {
  return (
    <section id="doors" className="scroll-mt-24 pt-20 md:pt-28">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="font-serif text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.04] font-[350] tracking-[-0.02em] text-foreground">
          Pick your <em className="font-light text-primary-deeper">path.</em>
        </h2>
      </div>
      <div className="group/split mt-10 flex min-h-[88svh] flex-col lg:flex-row">
        {DOORS.map((d, i) => (
          <DoorHalf key={d.id} door={d} first={i === 0} />
        ))}
      </div>
    </section>
  )
}

function DoorHalf({ door, first }: { door: Door; first: boolean }) {
  return (
    <Link
      href={door.link.href}
      className={`group relative flex min-h-[62svh] flex-1 items-end overflow-hidden transition-[flex-grow] duration-700 ease-[cubic-bezier(.22,1,.36,1)] focus-visible:outline-offset-[-0.25rem] motion-reduce:transition-none lg:group-hover/split:grow-[0.8] lg:group-focus-within/split:grow-[0.8] lg:hover:!grow-[1.35] lg:focus-visible:!grow-[1.35] ${first ? "" : "border-t border-ink/15 lg:border-t-0 lg:border-l"}`}
    >
      <DoorFilm door={door} />
      <div className="absolute inset-0 bg-gradient-to-b from-background/55 via-background/82 to-background/96" />
      <div className="relative z-10 max-w-[30rem] px-6 pt-10 pb-11 sm:px-8">
        <h3 className="font-serif text-[clamp(2.1rem,3.6vw,3.25rem)] leading-[1.05] font-[350] text-foreground">
          For <em className="font-light text-primary-deeper">{door.id}</em>
        </h3>
        <p className="mt-3 max-w-[36ch] text-lg text-muted-foreground">
          {door.title} {door.titleEm}
        </p>
        <ul className="mt-5 grid gap-2.5 text-base text-foreground/85">
          {door.points.map((p) => (
            <li key={p} className="flex items-baseline gap-3">
              <span aria-hidden className="h-[0.3125rem] w-[0.3125rem] flex-none -translate-y-[0.1875rem] rounded-full bg-primary" />
              {p}
            </li>
          ))}
        </ul>
        <span className="mt-7 inline-flex items-center gap-3.5 text-[1.05rem] font-medium text-foreground">
          {door.link.label}
          <span
            aria-hidden
            className="grid h-11 w-11 place-items-center rounded-full border border-ink transition duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-rotate-45 group-hover:bg-ink group-hover:text-background group-focus-visible:-rotate-45 group-focus-visible:bg-ink group-focus-visible:text-background motion-reduce:transition-none"
          >
            <ArrowRight size="1.125rem" strokeWidth={1.6} />
          </span>
        </span>
      </div>
    </Link>
  )
}

/** Muted film that loads near the section and plays only while on screen. Reduced motion: the still frame. */
function DoorFilm({ door }: { door: Door }) {
  const reduce = useReducedMotionSafe()
  const boxRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [near, setNear] = useState(false)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = boxRef.current
    if (!el || reduce) return
    const nearObs = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "400px 0px" })
    const viewObs = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.15 })
    nearObs.observe(el)
    viewObs.observe(el)
    return () => {
      nearObs.disconnect()
      viewObs.disconnect()
    }
  }, [reduce])

  useEffect(() => {
    const v = videoRef.current
    if (!v) return
    v.muted = true // React doesn't render the muted attribute, which browsers need for autoplay.
    if (inView) v.play().catch(() => {})
    else v.pause()
  }, [inView, near])

  return (
    <div ref={boxRef} aria-hidden className="absolute inset-0">
      <Image src={door.film.poster} alt="" fill sizes="(min-width: 1024px) 50vw, 100vw" className="scale-105 object-cover" />
      {near && !reduce && (
        <video
          ref={videoRef}
          src={door.film.src}
          poster={door.film.poster}
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 h-full w-full scale-105 object-cover"
        />
      )}
    </div>
  )
}
