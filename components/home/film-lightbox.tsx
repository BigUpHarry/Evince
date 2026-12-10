"use client"

import { useEffect, useRef } from "react"
import { X } from "lucide-react"
import type { WorkFilm } from "@/lib/work"

/** A full-size film, with sound, in a modal dialog (focus stays inside; Esc or the close button shuts it). */
export function FilmLightbox({ film, onClose }: { film: WorkFilm | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (film && !d.open) d.showModal()
    if (!film && d.open) d.close()
  }, [film])

  return (
    <dialog
      ref={ref}
      aria-label={film?.title}
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto w-[min(68.75rem,calc(100vw-2rem))] max-w-none bg-transparent p-0 backdrop:bg-ink/90"
    >
      {film && (
        <div>
          <video
            src={film.src}
            poster={film.poster}
            controls
            autoPlay
            playsInline
            // Sound on: the visitor clicked to watch. If the browser still refuses to play with sound, the controls stay up.
            ref={(v) => {
              if (v) v.muted = false
            }}
            className="max-h-[80vh] w-full rounded-xl bg-black" />
          <div className="mt-3 flex items-center justify-between text-sm text-white/80">
            <span>{film.title}</span>
            <button type="button" onClick={onClose} className="inline-flex min-h-11 items-center gap-1.5 text-white" autoFocus>
              <X size="1.125rem" aria-hidden /> Close
            </button>
          </div>
        </div>
      )}
    </dialog>
  )
}
