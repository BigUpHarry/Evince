"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { Lock } from "lucide-react"
import { keyStep, percentFromPointer, type BeforeAfterPair } from "@/lib/before-after"
import { useReducedMotionSafe } from "@/components/site/use-reduced-motion-safe"
import { cn } from "@/lib/utils"

/** Controlled before/after slider. When locked, it ignores input (the parent re-centres it). */
export function BeforeAfterSlider({
  pair,
  percent,
  onChange,
  locked,
}: {
  pair: BeforeAfterPair
  percent: number
  onChange: (percent: number) => void
  locked: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [dragging, setDragging] = useState(false)
  const reduce = useReducedMotionSafe()

  function update(clientX: number) {
    const rect = ref.current?.getBoundingClientRect()
    if (rect) onChange(percentFromPointer(clientX, rect.left, rect.width))
  }

  const ease = dragging || reduce ? "" : "transition-[clip-path,left] duration-500 ease-[cubic-bezier(.22,1,.36,1)]"

  return (
    <div
      ref={ref}
      className={cn("relative h-full w-full touch-pan-y select-none overflow-hidden", !locked && "cursor-ew-resize")}
      onPointerDown={(e) => {
        if (locked) return
        setDragging(true)
        e.currentTarget.setPointerCapture(e.pointerId)
        update(e.clientX)
      }}
      onPointerMove={(e) => dragging && update(e.clientX)}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
    >
      <Image src={pair.after} alt={`${pair.label} after visual enhancement`} fill sizes="(min-width: 1440px) 49vw, (min-width: 1024px) 700px, 90vw" className="pointer-events-none object-cover" />
      <div className={cn("absolute inset-0", ease)} style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}>
        <Image
          src={pair.before}
          alt={`${pair.label} before visual enhancement`}
          fill
          sizes="(min-width: 1440px) 49vw, (min-width: 1024px) 700px, 90vw"
          className="pointer-events-none object-cover"
          style={pair.beforeFilter ? { filter: pair.beforeFilter } : undefined}
        />
      </div>
      <div className={cn("absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white/90", ease)} style={{ left: `${percent}%` }} />
      <div
        role="slider"
        tabIndex={locked ? -1 : 0}
        aria-label={`${pair.label}: drag to compare before and after`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percent)}
        aria-disabled={locked}
        onKeyDown={(e) => {
          if (locked) return
          const next = keyStep(percent, e.key)
          if (next !== null) { e.preventDefault(); onChange(next) }
        }}
        className={cn(
          "absolute top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/92 shadow-lg backdrop-blur-sm",
          ease,
          dragging && "scale-110",
        )}
        style={{ left: `${percent}%` }}
      >
        {locked ? (
          <Lock size="0.9375rem" className="text-muted-foreground" />
        ) : (
          <svg width="1rem" height="1rem" viewBox="0 0 16 16" fill="none" className="text-foreground">
            <path d="M5 3L2 8L5 13M11 3L14 8L11 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      <span className="pointer-events-none absolute top-3.5 left-3.5 rounded-full bg-foreground/55 px-3 py-1.5 text-xs font-medium text-card backdrop-blur-sm">Before</span>
      <span className="pointer-events-none absolute top-3.5 right-3.5 rounded-full bg-foreground/55 px-3 py-1.5 text-xs font-medium text-card backdrop-blur-sm">After</span>
      <span className="pointer-events-none absolute bottom-3.5 left-4 text-sm font-bold text-white [text-shadow:0_1px_8px_rgba(0,0,0,.5)]">{pair.label}</span>
    </div>
  )
}
