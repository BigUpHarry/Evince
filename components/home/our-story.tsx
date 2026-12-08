"use client"

/**
 * "Why Evince exists". On Home: the manifesto (OurStory), chosen by Harry on 7 Dec 2026.
 * He may switch later: StoryNote (founders' note with photos) and StoryPromise (story beside the accuracy promise)
 * are kept ready; swap the export used in app/page.tsx.
 */
import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const FOUNDERS = [
  { name: "Harry Wood", role: "Makes the films and looks after our agents and photographers", photo: "/images/founders/harry.jpg" },
  { name: "Andre Cronin-Nwofor", role: "Builds the system behind every film", photo: "/images/founders/andre.jpg" },
]

function Heading() {
  return (
    <h2 className="font-serif text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.04] font-[350] tracking-[-0.02em] text-foreground">
      Why Evince <em className="font-light text-primary-deeper">exists.</em>
    </h2>
  )
}

function Founders() {
  return (
    <Link href="/about" className="group mt-8 inline-flex min-h-11 items-center gap-3.5 text-[1.05rem] font-medium text-foreground">
      Meet the founders
      <span aria-hidden className="grid h-11 w-11 place-items-center rounded-full border border-ink transition duration-500 group-hover:-rotate-45 group-hover:bg-ink group-hover:text-background">
        <ArrowRight size="1.125rem" strokeWidth={1.6} />
      </span>
    </Link>
  )
}

function Faces() {
  return (
    <div className="mt-8 flex items-center gap-3">
      <div className="flex">
        {FOUNDERS.map((f, i) => (
          <span key={f.name} className={`relative h-12 w-12 overflow-hidden rounded-full border-[0.1875rem] border-background ${i ? "-ml-5" : ""}`}>
            <Image src={f.photo} alt="" fill sizes="(min-width: 1440px) 4vw, 48px" className="object-cover" />
          </span>
        ))}
      </div>
      <span className="text-[0.95rem] text-muted-foreground">Harry Wood and Andre Cronin-Nwofor, founders</span>
    </div>
  )
}

/** NOT IN USE. A note from the founders, with their photos, signed by both. */
export function StoryNote() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="grid grid-cols-2 gap-3.5">
          {FOUNDERS.map((f, i) => (
            <figure key={f.name} className={`m-0 ${i ? "mt-12" : ""}`}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl">
                <Image src={f.photo} alt={f.name} fill sizes="(min-width: 1440px) 17vw, (min-width: 1024px) 240px, 45vw" className="object-cover" />
              </div>
              <figcaption className="mt-2.5 text-sm text-muted-foreground">
                <span className="block font-serif text-xl text-foreground">{f.name}</span>
                {f.role}
              </figcaption>
            </figure>
          ))}
        </div>
        <div>
          <Heading />
          <p className="mt-6 font-serif text-[clamp(1.3rem,1.9vw,1.6rem)] leading-[1.45] font-[350] text-foreground">
            Most listings never get a video. A shoot costs time and money that many listings can&apos;t justify.
          </p>
          <p className="mt-5 font-serif text-[clamp(1.3rem,1.9vw,1.6rem)] leading-[1.45] font-[350] text-foreground">
            So we turn the photos a listing already has into a film that shows how the home feels to move through, with no film crew.
          </p>
          <p className="mt-5 leading-relaxed text-muted-foreground">Nothing in the home is changed, and a person watches every film before it goes out.</p>
          <p className="mt-6 font-serif text-3xl text-primary-deeper italic">Harry &amp; Andre</p>
          <Founders />
        </div>
      </div>
    </section>
  )
}

const LINES: React.ReactNode[] = [
  "Most listings never get a video.",
  "A shoot costs time and money many listings can't justify.",
  <>So we make the film <em className="font-light text-primary-deeper">from the photos it already has.</em></>,
  "Nothing in the home is changed, and a person watches every film.",
]

function Line({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLParagraphElement>(null)
  // Lit by default (no JS, reduced motion, or already on screen); lines still below the screen dim, then light up.
  const [on, setOn] = useState(true)
  useEffect(() => {
    const el = ref.current
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    if (el.getBoundingClientRect().top < window.innerHeight * 0.65) return
    setOn(false)
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setOn(true)
        io.disconnect()
      }
    }, { rootMargin: "0px 0px -35% 0px" })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <p ref={ref} className={`max-w-[22ch] font-serif text-[clamp(1.75rem,4vw,3.25rem)] leading-[1.12] font-[350] tracking-[-0.015em] text-foreground transition-opacity duration-700 ${on ? "opacity-100" : "opacity-20"}`}>
      {children}
    </p>
  )
}

/** The manifesto: four lines that light up one by one as you scroll, then the founders. */
export function OurStory() {
  return (
    <section id="story" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Heading />
        <div className="mt-9 grid gap-2.5">
          {LINES.map((l, i) => (
            <Line key={i}>{l}</Line>
          ))}
        </div>
        <Faces />
        <Founders />
      </div>
    </section>
  )
}

/** NOT IN USE. The story beside the accuracy promise. */
export function StoryPromise() {
  const mark = "bg-[linear-gradient(transparent_62%,rgba(255,220,124,.7)_62%)]"
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <Heading />
        <div className="mt-10 grid items-start gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
          <div>
            <p className="max-w-[52ch] text-[1.2rem] leading-relaxed text-foreground">
              Most listings <span className={mark}>never get a video</span>. A shoot costs time and money that many listings can&apos;t justify.
            </p>
            <p className="mt-4 max-w-[52ch] text-[1.2rem] leading-relaxed text-foreground">
              Evince turns <span className={mark}>the photos a listing already has</span> into a film that shows how the home feels to move through, with no film crew.
            </p>
            <Faces />
            <Founders />
          </div>
          <div className="rounded-2xl border border-ink/15 bg-surface p-8">
            <h3 className="font-serif text-3xl font-[350] text-foreground">
              Our <em className="font-light text-primary-deeper">promise.</em>
            </h3>
            <ul className="mt-5 grid gap-3.5">
              {[
                "Nothing in the home is changed.",
                "Staged rooms are labelled \"Virtually staged\" for as long as they're on screen.",
                "A person watches every film before it's sent.",
                "If anything is wrong, we fix it within 12 hours or refund you.",
              ].map((p) => (
                <li key={p} className="flex items-baseline gap-3 leading-relaxed">
                  <span aria-hidden className="h-1.5 w-1.5 flex-none -translate-y-0.5 rounded-full bg-primary" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
