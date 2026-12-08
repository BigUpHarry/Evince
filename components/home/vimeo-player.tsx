"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Player from "@vimeo/player"
import { Maximize2, Pause, Play, RotateCcw, Volume2, VolumeX } from "lucide-react"
import { useReducedMotionSafe } from "@/components/site/use-reduced-motion-safe"
import { cn } from "@/lib/utils"

/**
 * Muted, chrome-less Vimeo film with our own sound + fullscreen controls.
 * Loops by default; with `loop={false}` it stops at the end and offers "Watch again".
 * `active` lets a parent play and pause it (for example, as it scrolls in and out of view).
 */
export function VimeoPlayer({
  vimeoId,
  poster,
  title,
  controls = true,
  autoplay,
  focusOnMount = false,
  loop = true,
  active,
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
  loop?: boolean
  /** When set, the film plays while true and pauses while false, unless the visitor paused it or it has ended. */
  active?: boolean
  className?: string
}) {
  const hostRef = useRef<HTMLDivElement>(null)
  const playButtonRef = useRef<HTMLButtonElement>(null)
  const playerRef = useRef<Player | null>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)
  const [ended, setEnded] = useState(false)
  const userPausedRef = useRef(false)
  const reduce = useReducedMotionSafe()

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    setPlaying(false)
    setMuted(true)
    setEnded(false)
    userPausedRef.current = false
    // A fresh element per mount: Vimeo reuses the player already attached to an element, so a quick
    // remount (React Strict Mode, a prop change) would otherwise get the one being destroyed and lose its events.
    const mount = document.createElement("div")
    mount.className = "absolute inset-0"
    host.appendChild(mount)
    const player = new Player(mount, {
      id: Number(vimeoId),
      autoplay: autoplay ?? !reduce,
      muted: true,
      loop,
      controls: false,
      dnt: true,
      title: false,
      byline: false,
      portrait: false,
      playsinline: true,
    })
    playerRef.current = player
    player.on("play", () => {
      setPlaying(true)
      setEnded(false)
    })
    player.on("pause", () => setPlaying(false))
    player.on("ended", () => {
      setPlaying(false)
      setEnded(true)
    })
    return () => {
      playerRef.current = null
      player.destroy().catch(() => {}).finally(() => mount.remove())
    }
  }, [vimeoId, reduce, autoplay, loop])

  useEffect(() => {
    const player = playerRef.current
    if (!player || active === undefined || userPausedRef.current || ended) return
    if (active) player.play().catch(() => {})
    else player.pause().catch(() => {})
  }, [active, ended])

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
    userPausedRef.current = playing
    if (playing) await player.pause()
    else await player.play()
  }

  async function replay() {
    const player = playerRef.current
    if (!player) return
    userPausedRef.current = false
    await player.setCurrentTime(0)
    await player.play()
  }

  return (
    <div className={cn("relative h-full w-full overflow-hidden bg-foreground/5", className)}>
      <Image
        src={poster}
        alt=""
        fill
        sizes="(min-width: 1440px) 63vw, (min-width: 1024px) 896px, 100vw"
        className={cn("object-cover transition-opacity duration-700", playing && "opacity-0")}
      />
      <div ref={hostRef} className="vimeo-fill absolute inset-0" title={title} />
      {ended && (
        <div className="absolute inset-0 z-10 grid place-items-center">
          {/* Covers Vimeo's own end screen. */}
          <Image src={poster} alt="" fill sizes="(min-width: 1440px) 63vw, (min-width: 1024px) 896px, 100vw" className="object-cover" />
          <div className="absolute inset-0 bg-ink/25" />
          <button
            type="button"
            onClick={replay}
            className="relative inline-flex min-h-11 items-center gap-2 rounded-full bg-ink/80 px-5 py-2.5 text-white backdrop-blur-sm transition hover:bg-ink"
          >
            <RotateCcw size="1.125rem" aria-hidden />
            Watch again
          </button>
        </div>
      )}
      {controls && (
        <div className="absolute top-4 right-4 z-20 flex gap-2">
          <button
            ref={playButtonRef}
            type="button"
            onClick={togglePlay}
            aria-label={playing ? "Pause video" : "Play video"}
            className="grid h-10 w-10 place-items-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/65"
          >
            {playing ? <Pause size="1.125rem" /> : <Play size="1.125rem" />}
          </button>
          <button
            type="button"
            onClick={toggleSound}
            aria-label={muted ? "Turn sound on" : "Turn sound off"}
            className="grid h-10 w-10 place-items-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/65"
          >
            {muted ? <VolumeX size="1.125rem" /> : <Volume2 size="1.125rem" />}
          </button>
          <button
            type="button"
            onClick={() => playerRef.current?.requestFullscreen().catch(() => {})}
            aria-label="Watch fullscreen"
            className="grid h-10 w-10 place-items-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/65"
          >
            <Maximize2 size="1.125rem" />
          </button>
        </div>
      )}
    </div>
  )
}
