"use client"

import { useState } from "react"
import Image from "next/image"
import { Play } from "lucide-react"
import { VimeoPlayer } from "@/components/home/vimeo-player"
import type { Project } from "@/lib/projects"
import { cn } from "@/lib/utils"

/** A film that shows only its poster until clicked. Nothing loads from Vimeo before the click. */
export function ClickToPlayFilm({ project, className }: { project: Project; className?: string }) {
  const [started, setStarted] = useState(false)

  return (
    <figure className={cn("w-full", className)}>
      <div className="relative aspect-video overflow-hidden rounded-2xl bg-foreground/5 shadow-[0_24px_60px_-30px_rgba(26,26,26,.45)]">
        {started ? (
          <VimeoPlayer vimeoId={project.vimeoId} poster={project.poster} title={project.title} autoplay focusOnMount />
        ) : (
          <button
            type="button"
            onClick={() => setStarted(true)}
            aria-label={`Play ${project.title}`}
            className="group absolute inset-0 grid place-items-center"
          >
            <Image src={project.poster} alt="" fill sizes="(min-width: 1024px) 896px, 100vw" className="object-cover" />
            <span className="relative grid h-16 w-16 place-items-center rounded-full bg-ink/80 text-white shadow-lg transition-transform duration-300 group-hover:scale-110">
              <Play size={26} className="translate-x-0.5" aria-hidden />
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
