"use client"

import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "framer-motion"
import { useLenis } from "lenis/react"
import {
  APERTURE_DELAY_S, APERTURE_DURATION_S, APERTURE_START_S, REVEAL_AT,
  apertureMask, apertureProgress, apertureRadius, farthestCorner,
} from "@/lib/aperture"
import { LOGO_RING, LOGO_MARK_PATH } from "@/components/site/logo"
import { markRevealed } from "./use-revealed"

type Phase = "loading" | "opening" | "fade" | "done"

/**
 * Plays on full loads of Home (first visit and reload). It never replays on client navigation
 * back to Home: once the page has been revealed, it starts in its final state.
 */
export function Loader() {
  const [phase, setPhase] = useState<Phase>(() =>
    typeof document !== "undefined" && document.documentElement.dataset.revealed === "true" ? "done" : "loading",
  )
  const overlayRef = useRef<HTMLDivElement>(null)
  const ringRef = useRef<SVGSVGElement>(null)
  const revealedRef = useRef(false)
  const reduce = useReducedMotion()
  const reduceRef = useRef(reduce)
  reduceRef.current = reduce
  const lenis = useLenis()

  // Lock scrolling while the loader is up (≤ 2s).
  useEffect(() => {
    if (phase !== "loading") return
    const html = document.documentElement
    html.style.overflow = "hidden"
    lenis?.stop()
    return () => {
      html.style.overflow = ""
      lenis?.start()
    }
  }, [phase, lenis])

  // CSS animations started at first paint; open the aperture 2s after navigation start.
  // Effects can re-run when Next shows a kept-alive Home again; never replay once revealed.
  useEffect(() => {
    if (document.documentElement.dataset.revealed === "true") {
      setPhase("done")
      return
    }
    const wait = Math.max(0, APERTURE_START_S * 1000 - performance.now())
    const id = window.setTimeout(() => {
      if (reduceRef.current) {
        markRevealed()
        setPhase("fade")
        window.setTimeout(() => setPhase("done"), 400)
      } else {
        setPhase("opening")
      }
    }, wait)
    return () => window.clearTimeout(id)
  }, [])

  // The logo's ring opens like a camera aperture and the page appears through it.
  useEffect(() => {
    if (phase !== "opening") return
    const el = overlayRef.current
    if (!el) return
    const box = ringRef.current?.getBoundingClientRect()
    const x = box ? box.left + box.width / 2 : window.innerWidth / 2
    const y = box ? box.top + box.height / 2 : window.innerHeight / 2
    const max = farthestCorner(x, y, window.innerWidth, window.innerHeight)
    const start = performance.now()
    let raf = 0
    const reveal = () => {
      if (revealedRef.current) return
      revealedRef.current = true
      markRevealed()
    }
    const frame = (now: number) => {
      const t = (now - start) / 1000
      const progress = apertureProgress(t)
      const mask = apertureMask(apertureRadius(progress, max), x, y)
      el.style.maskImage = mask
      el.style.setProperty("-webkit-mask-image", mask)
      if (progress >= REVEAL_AT) reveal()
      if (t >= APERTURE_DELAY_S + APERTURE_DURATION_S) {
        reveal()
        setPhase("done")
        return
      }
      raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [phase])

  if (phase === "done") return null

  return (
    <>
      <div ref={overlayRef} data-loader aria-hidden className={`site-loader${phase === "fade" ? " is-fading" : ""}${phase === "opening" ? " is-opening" : ""}`}>
        <div className="flex items-center gap-3.5">
          <svg ref={ringRef} width="3.625rem" height="3.625rem" viewBox="0 0 40 40">
            <circle className="loader-ring" pathLength={1} {...LOGO_RING} fill="none" stroke="var(--primary)" strokeWidth={2.4} strokeLinecap="round" transform="rotate(-90 20 20)" />
            <path className="loader-mark" pathLength={1} d={LOGO_MARK_PATH} fill="none" stroke="var(--ink)" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="loader-word">
            {"Evince".split("").map((ch, i) => (
              <span key={i} style={{ animationDelay: `${0.55 + i * 0.07}s` }}>{ch}</span>
            ))}
          </div>
        </div>
        <div className="loader-bar"><i /></div>
      </div>
    </>
  )
}
