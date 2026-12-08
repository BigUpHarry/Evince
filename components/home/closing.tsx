"use client"

/**
 * The closing section on Home. Harry chose the film bookend (Closing) on 7 Dec 2026 and may change it:
 * the other four he compared are kept ready below (ClosingGlow, ClosingCentred, ClosingInkGlow, ClosingInk).
 */
import { useEffect, useRef } from "react"
import Image from "next/image"
import { useReducedMotionSafe } from "@/components/site/use-reduced-motion-safe"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

const DOORS = [
  { title: "For photographers", line: "Add video to every shoot. Without filming it.", href: "/photographers", short: "I'm a photographer" },
  { title: "For agents", line: "A film for every listing that doesn't get one.", href: "/agents", short: "I'm an agent" },
]
/** The film behind the closing section. */
export const CLOSING_FILM = { src: "/videos/films/22-wharf-road.mp4", poster: "/images/films/22-wharf-road-poster.jpg" }

const STRONG =
  "radial-gradient(45% 55% at 25% 45%, rgba(57,153,142,.32), transparent 70%), radial-gradient(40% 50% at 75% 60%, rgba(255,220,124,.45), transparent 70%), radial-gradient(30% 40% at 55% 20%, rgba(127,191,181,.3), transparent 70%)"

function Ring({ dark }: { dark?: boolean }) {
  return (
    <span
      aria-hidden
      className={`grid h-12 w-12 flex-none place-items-center rounded-full border transition duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-rotate-45 ${dark ? "border-background group-hover:bg-background group-hover:text-ink" : "border-ink group-hover:bg-ink group-hover:text-background"}`}
    >
      <ArrowRight size="1.125rem" strokeWidth={1.6} />
    </span>
  )
}

function Rows({ dark }: { dark?: boolean }) {
  const rule = dark ? "border-background/20" : "border-ink/15"
  return (
    <nav aria-label="Choose your path" className={`border-t ${rule}`}>
      {DOORS.map((d) => (
        <Link key={d.href} href={d.href} className={`group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 border-b py-5 transition-[padding] duration-500 hover:pl-3 ${rule} ${dark ? "text-background" : "text-foreground"}`}>
          <span className="font-serif text-[clamp(1.6rem,3vw,2.4rem)] leading-tight">{d.title}</span>
          <span className={`col-start-1 text-[0.95rem] ${dark ? "text-background/65" : "text-muted-foreground"}`}>{d.line}</span>
          <span className="col-start-2 row-span-2 row-start-1">
            <Ring dark={dark} />
          </span>
        </Link>
      ))}
    </nav>
  )
}

function Contact({ dark, long }: { dark?: boolean; long?: boolean }) {
  const a = `border-b border-primary ${dark ? "text-background" : "text-foreground"}`
  return (
    <p className={`mt-7 flex flex-wrap gap-x-5 gap-y-1.5 text-[0.95rem] ${dark ? "text-background/60" : "text-muted-foreground"} ${long ? "justify-center" : ""}`}>
      <span>{long ? "Questions first?" : "Or talk to us:"}</span>
      <a className={a} href="mailto:evince.help@gmail.com">evince.help@gmail.com</a>
      <a className={a} href="tel:+64275057536">027 505 7536</a>
      {long && <span>We reply within 2 hours during business hours.</span>}
    </p>
  )
}

function Heading({ dark, children }: { dark?: boolean; children?: React.ReactNode }) {
  return (
    <h2 className={`font-serif text-[clamp(2.5rem,6.4vw,5.25rem)] leading-[1.02] font-[350] tracking-[-0.02em] ${dark ? "text-background" : "text-foreground"}`}>
      {children ?? (
        <>
          Ready when <em className={`font-light ${dark ? "text-[#7fbfb5]" : "text-primary-deeper"}`}>you are.</em>
        </>
      )}
    </h2>
  )
}

function Split({ dark }: { dark?: boolean }) {
  return (
    <div className="relative z-10 mx-auto grid max-w-6xl items-end gap-11 px-6 lg:grid-cols-[1.1fr_1fr] lg:gap-[4.5rem]">
      <div>
        <Heading dark={dark} />
        <Contact dark={dark} />
      </div>
      <Rows dark={dark} />
    </div>
  )
}

/** NOT IN USE. The gradient as a soft glow, with the hero's door rows. */
export function ClosingGlow() {
  return (
    <section className="relative overflow-hidden py-28 md:py-32">
      <div aria-hidden className="cta-aurora" />
      <Split />
    </section>
  )
}

/** NOT IN USE. A stronger gradient, centred, with round-arrow links. */
export function ClosingCentred() {
  return (
    <section className="relative overflow-hidden py-28 text-center md:py-36">
      <div aria-hidden className="cta-aurora" style={{ background: STRONG }} />
      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-[46rem]">
          <Heading>
            Your next listing, <em className="font-light text-primary-deeper">as a film.</em>
          </Heading>
        </div>
        <div className="mt-10 flex flex-wrap justify-center gap-x-11 gap-y-6">
          {DOORS.map((d) => (
            <Link key={d.href} href={d.href} className="group inline-flex items-center gap-3.5 text-lg font-medium text-foreground">
              {d.short} <Ring />
            </Link>
          ))}
        </div>
        <Contact long />
      </div>
    </section>
  )
}

/** NOT IN USE. A dark band with the gradient glowing through. */
export function ClosingInkGlow() {
  return (
    <section className="relative overflow-hidden bg-[#141414] py-28 md:py-36">
      <div aria-hidden className="cta-aurora opacity-90 mix-blend-screen" style={{ background: STRONG }} />
      <Split dark />
    </section>
  )
}

/** NOT IN USE. A plain dark band. */
export function ClosingInk() {
  return (
    <section className="relative overflow-hidden bg-[#141414] py-28 md:py-36">
      <Split dark />
    </section>
  )
}

/** The film bookend: a film plays softly behind a cream fade, like the hero, so the page opens and closes on footage. */
export function Closing() {
  const reduce = useReducedMotionSafe()
  const ref = useRef<HTMLVideoElement>(null)
  useEffect(() => {
    const v = ref.current
    if (!v) return
    v.muted = true // React doesn't render the muted attribute, which browsers need for autoplay.
    const io = new IntersectionObserver(([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()))
    io.observe(v)
    return () => io.disconnect()
  }, [reduce])
  return (
    <section id="closing" className="relative flex min-h-[86svh] scroll-mt-24 items-end overflow-hidden pt-28 pb-16">
      {reduce ? (
        <Image src={CLOSING_FILM.poster} alt="" fill sizes="100vw" className="object-cover" />
      ) : (
        <video
          ref={ref}
          src={CLOSING_FILM.src}
          poster={CLOSING_FILM.poster}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-background via-background/75 to-background/92" />
      <div className="w-full">
        <Split />
      </div>
    </section>
  )
}
