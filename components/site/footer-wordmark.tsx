"use client"

import { useEffect, useRef } from "react"
import { useReducedMotionSafe } from "@/components/site/use-reduced-motion-safe"
import { DESCENT, DOT, dotPath } from "@/lib/wordmark-dot"

/**
 * True once the dot has bounced on this page load. It lives in the module, so moving between pages inside the
 * site keeps it; only a full refresh (or a new visit) resets it.
 */
let bouncedThisLoad = false

/**
 * The footer's big "Evince". With `animated`, the dot of the "i" drops onto the E, bounces onto the v, bounces onto
 * the i and settles the first time the wordmark comes into view, once per page load (never on hover or on later pages). The dot always rests in
 * place without JavaScript or with reduced motion.
 */
export function FooterWordmark({ animated = false, className = "" }: { animated?: boolean; className?: string }) {
  const boxRef = useRef<HTMLParagraphElement>(null)
  const eRef = useRef<HTMLSpanElement>(null)
  const vRef = useRef<HTMLSpanElement>(null)
  const dotRef = useRef<HTMLSpanElement>(null)
  const reduce = useReducedMotionSafe()

  useEffect(() => {
    const box = boxRef.current, e = eRef.current, v = vRef.current, dot = dotRef.current
    if (!animated || reduce || bouncedThisLoad || !box || !e || !v || !dot) return
    const play = () => {
      dot.getAnimations().forEach((a) => a.cancel()) // measure the dot at rest, not mid-flight
      const em = parseFloat(getComputedStyle(box).fontSize)
      const d = dot.getBoundingClientRect()
      const cx = d.left + d.width / 2
      const er = e.getBoundingClientRect()
      const vr = v.getBoundingClientRect()
      const frames = dotPath({ eCenter: er.left + er.width / 2 - cx, vCenter: vr.left + vr.width / 2 - cx, em })
      const total = frames[frames.length - 1].t
      dot.style.opacity = ""
      dot.animate(
        frames.map((k) => ({
          offset: k.t / total,
          opacity: k.opacity,
          transform: `translate(${k.x}px, ${k.y}px) rotate(${k.rotate}deg) scale(${k.sx}, ${k.sy})`,
        })),
        { duration: total * 1000, easing: "linear", fill: "backwards" },
      )
    }
    // Hide the dot just before the wordmark arrives, then play once it's well in view.
    const near = new IntersectionObserver(([en]) => {
      if (en.isIntersecting && !bouncedThisLoad) dot.style.opacity = "0"
    }, { rootMargin: "0px 0px 200px 0px" })
    const seen = new IntersectionObserver(([en]) => {
      if (en.isIntersecting && !bouncedThisLoad) {
        bouncedThisLoad = true
        near.disconnect()
        seen.disconnect()
        play()
      }
    }, { threshold: 0.6 })
    near.observe(box)
    seen.observe(box)
    return () => {
      near.disconnect()
      seen.disconnect()
      if (!bouncedThisLoad) dot.style.opacity = ""
    }
  }, [animated, reduce])

  return (
    <p ref={boxRef} aria-label="Evince" className={`relative font-wordmark leading-[0.8] tracking-[-0.03em] whitespace-nowrap text-foreground ${className}`}>
      <span aria-hidden>
        <span ref={eRef}>E</span>
        <span ref={vRef}>v</span>
        <span className="relative">
          {"ı"}
          <span
            ref={dotRef}
            className="absolute rounded-full bg-current will-change-transform"
            style={{
              width: `${DOT.size}em`,
              height: `${DOT.size}em`,
              left: `${DOT.cx - DOT.size / 2}em`,
              // The span's box runs from the font's ascent to its descent; place the dot from the baseline.
              bottom: `${DESCENT + DOT.cy - DOT.size / 2}em`,
            }}
          />
        </span>
        nce
      </span>
    </p>
  )
}
