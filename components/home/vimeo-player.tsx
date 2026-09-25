"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Player from "@vimeo/player"
import { Maximize2, Volume2, VolumeX } from "lucide-react"
import { cn } from "@/lib/utils"

/** Muted, looping, chrome-less Vimeo film with our own sound + fullscreen controls. */
export function VimeoPlayer({
  vimeoId,
  poster,
  title,
  controls = true,
  className,
}: {
  vimeoId: string
  poster: string
  title: string
  controls?: boolean
  className?: string
}) {
  const hostRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<Player | null>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    setPlaying(false)
    setMuted(true)
    const player = new Player(host, {
      id: Number(vimeoId),
      autoplay: true,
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
    player.on("playing", () => setPlaying(true))
    return () => {
      playerRef.current = null
      player.destroy().catch(() => {})
    }
  }, [vimeoId])

  async function toggleSound() {
    const player = playerRef.current
    if (!player) return
    const next = !muted
    await player.setMuted(next)
    if (!next) await player.setVolume(1)
    setMuted(next)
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
