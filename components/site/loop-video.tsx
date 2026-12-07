"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { useReducedMotionSafe } from "@/components/site/use-reduced-motion-safe"
import { cn } from "@/lib/utils"

/**
 * A muted, looping film that loads as it comes near and plays only while on screen.
 * The poster shows first; with reduced motion it stays a still.
 */
export function LoopVideo({ src, poster, className, sizes = "100vw" }: { src: string; poster: string; className?: string; sizes?: string }) {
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
  }, [inView, near, src])

  return (
    <div ref={boxRef} aria-hidden className={cn("absolute inset-0", className)}>
      <Image src={poster} alt="" fill sizes={sizes} className="object-cover" />
      {near && !reduce && (
        <video ref={videoRef} key={src} src={src} poster={poster} muted loop playsInline preload="auto" className="absolute inset-0 h-full w-full object-cover" />
      )}
    </div>
  )
}
