"use client"

import { useEffect, useRef, useState } from "react"
import { useReducedMotionSafe } from "@/components/site/use-reduced-motion-safe"
import { cn } from "@/lib/utils"

/**
 * 100 dots: hollow = a listing with no video, teal = a listing with one.
 * The teal dots fill in, row by row, the first time the grid scrolls into view. Without JS, or with reduced motion,
 * they are simply shown filled.
 */
export function DotGrid({ filled, label }: { filled: boolean[]; label: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotionSafe()
  const [waiting, setWaiting] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || reduce) return
    const box = el.getBoundingClientRect()
    if (box.top < window.innerHeight * 0.85) return // already in view: no animation
    setWaiting(true)
    const observer = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setWaiting(false)
          observer.disconnect()
        }
      },
      { threshold: 0.4 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [reduce])

  return (
    <div ref={ref} role="img" aria-label={label} className="grid max-w-[15rem] grid-cols-10 gap-[0.3125rem]">
      {filled.map((on, i) => (
        <span
          key={i}
          aria-hidden
          style={{ transitionDelay: on && !waiting ? `${(Math.floor(i / 10) - 6) * 70}ms` : undefined }}
          className={cn(
            "aspect-square rounded-full border-[1.3px] transition-colors duration-500 motion-reduce:transition-none",
            on && !waiting ? "border-primary bg-primary" : "border-ink/30 bg-transparent",
          )}
        />
      ))}
    </div>
  )
}
