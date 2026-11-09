"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Player from "@vimeo/player"
import { Maximize2, Pause, Play, Volume2, VolumeX } from "lucide-react"
import { useReducedMotionSafe } from "@/components/site/use-reduced-motion-safe"
import { cn } from "@/lib/utils"

/** Muted, looping, chrome-less Vimeo film with our own sound + fullscreen controls. */
export function VimeoPlayer({
  vimeoId,
  poster,
  title,
  controls = true,
  autoplay,
  focusOnMount = false,
  className,
}: {
  vimeoId: string
  poster: string
  title: string
  controls?: boolean
  /** Overrides the reduced-motion default: true when the visitor pressed play themselves. */
  autoplay?: boolean
  /** Moves keyboard focus to the play/pause control, so it isn't lost when this replaces a button. */
  focusOnMount?: boolean
  className?: string
}) {
  const hostRef = useRef<HTMLDivElement>(null)
  const playButtonRef = useRef<HTMLButtonElement>(null)
  const playerRef = useRef<Player | null>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const reduce = useReducedMotionSafe()

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    setPlaying(false)
    setMuted(true)
    const player = new Player(host, {
      id: Number(vimeoId),
      autoplay: autoplay ?? !reduce,
      muted: true,
      loop: true,
      controls: false,
      dnt: true,
      title: false,
      byline: false,
      portrait: false,
      playsinline: true,
    })
    playerRef.current = player
    player.on("play", () => setPlaying(true))
    player.on("pause", () => setPlaying(false))
    return () => {
      playerRef.current = null
      player.destroy().catch(() => {})
    }
  }, [vimeoId, reduce, autoplay])

  useEffect(() => {
    if (focusOnMount) playButtonRef.current?.focus()
  }, [focusOnMount])

  async function toggleSound() {
    const player = playerRef.current
    if (!player) return
    const next = !muted
    await player.setMuted(next)
    if (!next) await player.setVolume(1)
    setMuted(next)
  }

  async function togglePlay() {
    const player = playerRef.current
    if (!player) return
    if (playing) await player.pause()
    else await player.play()
  }

  return (
    <div className={cn("relative h-full w-full overflow-hidden bg-foreground/5", className)}>
      <Image
        src={poster}
        alt=""
        fill
        sizes="(min-width: 1024px) 896px, 100vw"
        className={cn("object-cover transition-opacity duration-700", playing && "opacity-0")}
      />
      <div ref={hostRef} className="vimeo-fill absolute inset-0" title={title} />
      {controls && (
        <div className="absolute top-4 right-4 z-10 flex gap-2">
          <button
            ref={playButtonRef}
            type="button"
            onClick={togglePlay}
            aria-label={playing ? "Pause video" : "Play video"}
            className="grid h-10 w-10 place-items-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/65"
          >
            {playing ? <Pause size={18} /> : <Play size={18} />}
          </button>
          <button
            type="button"
            onClick={toggleSound}
            aria-label={muted ? "Turn sound on" : "Turn sound off"}
            className="grid h-10 w-10 place-items-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/65"
          >
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <button
            type="button"
            onClick={() => playerRef.current?.requestFullscreen().catch(() => {})}
            aria-label="Watch fullscreen"
            className="grid h-10 w-10 place-items-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/65"
          >
            <Maximize2 size={18} />
          </button>
        </div>
      )}
    </div>
  )
}
