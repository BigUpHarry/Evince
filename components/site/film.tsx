"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import { Play } from "lucide-react"
import { VimeoPlayer } from "@/components/home/vimeo-player"
import type { Project } from "@/lib/projects"
import { useReducedMotionSafe } from "@/components/site/use-reduced-motion-safe"
import { cn } from "@/lib/utils"

/** A film that shows only its poster until clicked. Nothing loads from Vimeo before the click. */
export function ClickToPlayFilm({ project, className }: { project: Project; className?: string }) {
  const [started, setStarted] = useState(false)

  return (
    <figure className={cn("w-full", className)}>
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-foreground/5 shadow-[0_1.5rem_3.75rem_-1.875rem_rgba(26,26,26,.45)]">
        {started ? (
          <VimeoPlayer vimeoId={project.vimeoId} poster={project.poster} title={project.title} autoplay focusOnMount />
        ) : (
          <button
            type="button"
            onClick={() => setStarted(true)}
            aria-label={`Play ${project.title}`}
            className="group absolute inset-0 grid place-items-center"
          >
            <Image src={project.poster} alt="" fill sizes="(min-width: 1440px) 63vw, (min-width: 1024px) 896px, 100vw" className="object-cover" />
            <span className="relative grid h-16 w-16 place-items-center rounded-full bg-ink/80 text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
              <Play size="1.625rem" className="translate-x-0.5" aria-hidden />
            </span>
          </button>
        )}
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">{project.title}</span>, {project.location}
      </figcaption>
    </figure>
  )
}

/**
 * A film that plays by itself, muted and once, while at least half of it is on screen.
 * Vimeo loads only as the film comes near. Reduced motion gets the click-to-play version.
 */
export function ScrollPlayFilm({ project, className }: { project: Project; className?: string }) {
  const reduce = useReducedMotionSafe()
  const frameRef = useRef<HTMLDivElement>(null)
  const [near, setNear] = useState(false)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = frameRef.current
    if (!el || reduce) return
    const nearObserver = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setNear(true)
        nearObserver.disconnect()
      }
    }, { rootMargin: "300px 0px" })
    const viewObserver = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.5 })
    nearObserver.observe(el)
    viewObserver.observe(el)
    return () => {
      nearObserver.disconnect()
      viewObserver.disconnect()
    }
  }, [reduce])

  if (reduce) return <ClickToPlayFilm project={project} className={className} />

  return (
    <figure className={cn("w-full", className)}>
      <div ref={frameRef} className="relative aspect-video overflow-hidden rounded-2xl bg-foreground/5 shadow-[0_1.5rem_3.75rem_-1.875rem_rgba(26,26,26,.45)]">
        {near ? (
          <VimeoPlayer vimeoId={project.vimeoId} poster={project.poster} title={project.title} autoplay={false} loop={false} active={inView} />
        ) : (
          <Image src={project.poster} alt="" fill sizes="(min-width: 1440px) 63vw, (min-width: 1024px) 896px, 100vw" className="object-cover" />
        )}
      </div>
      <figcaption className="mt-3 text-sm text-muted-foreground">
        <span className="font-semibold text-foreground">{project.title}</span>, {project.location}
      </figcaption>
    </figure>
  )
}
