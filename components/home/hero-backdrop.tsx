"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { useReducedMotionSafe } from "@/components/site/use-reduced-motion-safe"
import { HERO_FILM, shouldPlayHeroFilm } from "@/lib/hero-film"
import { cn } from "@/lib/utils"

type NetworkInfo = { saveData?: boolean; effectiveType?: string }

/**
 * The hero's muted background film, under the same cream fade as before.
 * The still frame renders first; the film loads only when the visitor's settings and connection allow,
 * fades in once it's playing, and pauses while the hero is off screen.
 */
export function HeroBackdrop({ className, film = HERO_FILM }: { className?: string; film?: { src: string; poster: string } }) {
  const reduce = useReducedMotionSafe()
  const [play, setPlay] = useState(false)
  const [playing, setPlaying] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const connection = (navigator as Navigator & { connection?: NetworkInfo }).connection
    setPlay(shouldPlayHeroFilm({ reducedMotion: reduce, saveData: connection?.saveData, effectiveType: connection?.effectiveType }))
  }, [reduce])

  useEffect(() => {
    const video = videoRef.current
    if (!play || !video) return
    // React doesn't render the muted attribute, which browsers need before they allow autoplay.
    video.muted = true
    const observer = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) video.play().catch(() => {})
      else video.pause()
    })
    observer.observe(video)
    return () => observer.disconnect()
  }, [play])

  return (
    <div className={cn("absolute inset-0", className)}>
      <Image src={film.poster} alt="" fill priority sizes="100vw" className="object-cover" />
      {play && (
        <video
          ref={videoRef}
          src={film.src}
          poster={film.poster}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
          onPlaying={() => setPlaying(true)}
          className={cn("absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700", playing && "opacity-100")}
        />
      )}
    </div>
  )
}
