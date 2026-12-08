"use client"

import { useEffect, useRef } from "react"
import Image from "next/image"
import { useScroll } from "framer-motion"
import { useReducedMotionSafe } from "@/components/site/use-reduced-motion-safe"
import { FILM_SETS, PHOTOS_TO_FILM_ID, SCATTER, photosToFilmPhase } from "@/lib/photos-to-film"

const film = FILM_SETS[PHOTOS_TO_FILM_ID]

function Heading() {
  return (
    <h2 className="font-serif text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.04] font-[350] tracking-[-0.02em] text-balance text-foreground">
      From the listing photos <em className="font-light text-primary-deeper">to one film.</em>
    </h2>
  )
}

/** Listing photos, scattered like prints, come together as you scroll and become the playing film. */
export function PhotosToFilm() {
  const reduce = useReducedMotionSafe()
  return reduce ? <StillVersion /> : <ScrollVersion />
}

function ScrollVersion() {
  const sectionRef = useRef<HTMLElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const photoRefs = useRef<(HTMLDivElement | null)[]>([])
  const screenRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] })

  useEffect(() => {
    const apply = (p: number) => {
      const stage = stageRef.current
      if (!stage) return
      const w = stage.clientWidth
      const h = stage.clientHeight
      const { gather, reveal } = photosToFilmPhase(p)
      const spreadX = w < 640 ? 0.72 : 1 // keep the outer photos on narrow screens
      photoRefs.current.forEach((el, i) => {
        if (!el) return
        const [x, y, tilt] = SCATTER[i]
        el.style.transform = `translate(-50%, -50%) translate(${x * w * spreadX * (1 - gather)}px, ${y * h * (1 - gather)}px) rotate(${tilt * (1 - gather)}deg) scale(${1 + gather * 0.6})`
        el.style.opacity = String(1 - reveal)
      })
      const screen = screenRef.current
      if (screen) {
        screen.style.opacity = String(reveal)
        screen.style.transform = `translate(-50%, -50%) scale(${0.85 + 0.15 * reveal})`
      }
    }
    apply(scrollYProgress.get())
    return scrollYProgress.on("change", apply)
  }, [scrollYProgress])

  // The film is muted; it only plays while the section is on screen.
  useEffect(() => {
    const video = videoRef.current
    const section = sectionRef.current
    if (!video || !section) return
    video.muted = true // React doesn't render the muted attribute, which browsers need for autoplay.
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) video.play().catch(() => {})
      else video.pause()
    })
    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} aria-label="From the listing photos to one film" className="relative h-[260vh]">
      <div ref={stageRef} className="sticky top-0 h-[100svh] overflow-hidden">
        <div className="absolute inset-x-0 top-[14svh] mx-auto max-w-6xl px-6 text-center md:top-[16svh]">
          <Heading />
        </div>
        {film.photos.map((src, i) => (
          <div
            key={src}
            ref={(el) => {
              photoRefs.current[i] = el
            }}
            aria-hidden
            className="absolute top-[58%] left-1/2 aspect-[3/2] w-[34vw] overflow-hidden rounded-md shadow-[0_0.5rem_1.5rem_-0.75rem_rgba(26,26,26,.45)] will-change-transform sm:w-[24vw] lg:w-[min(17vw,13.75rem)]"
          >
            <Image src={src} alt="" fill sizes="(min-width: 1440px) 16vw, (min-width: 1024px) 220px, 34vw" className="object-cover" />
          </div>
        ))}
        <div
          ref={screenRef}
          className="absolute top-[58%] left-1/2 aspect-video w-[min(88vw,53.75rem)] overflow-hidden rounded-2xl opacity-0 shadow-[0_1.5rem_3.75rem_-1.875rem_rgba(26,26,26,.45)]"
        >
          <video
            ref={videoRef}
            src={film.src}
            poster={film.poster}
            muted
            loop
            playsInline
            preload="metadata"
            aria-label={`Listing film: ${film.name}`}
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </section>
  )
}

/** Reduced motion: the photos, then the film, with nothing moving on its own. */
function StillVersion() {
  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="text-center">
          <Heading />
        </div>
        <div className="mt-10 grid grid-cols-4 gap-2">
          {film.photos.map((src) => (
            <div key={src} className="relative aspect-[3/2] overflow-hidden rounded-md">
              <Image src={src} alt="" fill sizes="25vw" className="object-cover" />
            </div>
          ))}
        </div>
        <video
          src={film.src}
          poster={film.poster}
          controls
          muted
          playsInline
          preload="none"
          aria-label={`Listing film: ${film.name}`}
          className="mx-auto mt-8 aspect-video w-full max-w-4xl rounded-2xl object-cover"
        />
      </div>
    </section>
  )
}
