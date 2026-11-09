"use client"

import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "framer-motion"
import { useLenis } from "lenis/react"
import { GUST_START_S, REVEAL_AT, wipeMask } from "@/lib/leaf-physics"
import { LOGO_RING, LOGO_MARK_PATH } from "@/components/site/logo"
import { LeafGust } from "./leaf-gust"
import { markRevealed } from "./use-revealed"

type Phase = "loading" | "gust" | "fade" | "done"

/**
 * Plays on full loads of Home (first visit and reload). It never replays on client navigation
 * back to Home: once the page has been revealed, it starts in its final state.
 */
export function Loader() {
  const [phase, setPhase] = useState<Phase>(() =>
    typeof document !== "undefined" && document.documentElement.dataset.revealed === "true" ? "done" : "loading",
  )
  const overlayRef = useRef<HTMLDivElement>(null)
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

  // CSS animations started at first paint; start the gust 2s after navigation start.
  // Effects can re-run when Next shows a kept-alive Home again; never replay once revealed.
  useEffect(() => {
    if (document.documentElement.dataset.revealed === "true") {
      setPhase("done")
      return
    }
    const wait = Math.max(0, GUST_START_S * 1000 - performance.now())
    const id = window.setTimeout(() => {
      if (reduceRef.current) {
        markRevealed()
        setPhase("fade")
        window.setTimeout(() => setPhase("done"), 400)
      } else {
        setPhase("gust")
      }
    }, wait)
    return () => window.clearTimeout(id)
  }, [])

  function handleWipe(progress: number) {
    const el = overlayRef.current
    if (el) {
      const mask = wipeMask(progress)
      el.style.maskImage = mask
      el.style.setProperty("-webkit-mask-image", mask)
    }
    if (!revealedRef.current && progress >= REVEAL_AT) {
      revealedRef.current = true
      markRevealed()
    }
  }

  if (phase === "done") return null

  return (
    <>
      <div ref={overlayRef} data-loader aria-hidden className={`site-loader${phase === "fade" ? " is-fading" : ""}`}>
        <div className="flex items-center gap-3.5">
          <svg width="58" height="58" viewBox="0 0 40 40">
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
      {phase === "gust" && (
        <LeafGust
          onWipe={handleWipe}
          onDone={() => {
            if (!revealedRef.current) {
              revealedRef.current = true
              markRevealed()
            }
            setPhase("done")
          }}
        />
      )}
    </>
  )
}
