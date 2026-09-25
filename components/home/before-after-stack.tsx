"use client"

import { useRef, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import {
  BEFORE_AFTER_PAIRS, stackGeometry, cardHeightPct, pose, swapKeyframes, type CardRole,
} from "@/lib/before-after"
import { EASE_IN_OUT } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { ScrollReveal } from "@/components/landing/scroll-reveal"
import { useMediaQuery } from "./use-media-query"
import { BeforeAfterSlider } from "./before-after-slider"

const SWAP_MS = 1000

export function BeforeAfterStack() {
  const [front, setFront] = useState(0)
  const [percents, setPercents] = useState([50, 50])
  const [spins, setSpins] = useState(0)
  const [swapping, setSwapping] = useState(false)
  const busy = useRef(false)
  const reduce = useReducedMotion()
  const wide = useMediaQuery("(min-width: 768px)") ?? true
  const g = stackGeometry(wide)

  function swap() {
    if (busy.current) return
    busy.current = true
    setSwapping(!reduce)
    setPercents((p) => p.map((v, i) => (i === front ? 50 : v))) // departing card re-centres + locks
    setFront((f) => 1 - f)
    setSpins((s) => s + 1)
    window.setTimeout(() => {
      busy.current = false
      setSwapping(false)
    }, reduce ? 50 : SWAP_MS)
  }

  return (
    <section id="visual-enhancement" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <ScrollReveal className="mb-16 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Visual Enhancement</p>
          <h2 className="font-serif text-3xl text-balance text-foreground md:text-5xl">See the Difference</h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
            Premium Visual Enhancement transforms empty spaces into aspirational living environments.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div className="relative w-full" style={{ aspectRatio: String(g.aspect) }}>
            {/* 3D stage */}
            <div className="absolute inset-0 [perspective:1600px] [transform-style:preserve-3d]">
              {BEFORE_AFTER_PAIRS.map((pair, i) => {
                const role: CardRole = i === front ? "front" : "back"
                return (
                  <motion.div
                    key={pair.id}
                    initial={false}
                    animate={swapping ? swapKeyframes(role, g) : pose(role, g)}
                    transition={swapping ? { duration: SWAP_MS / 1000, ease: EASE_IN_OUT, times: [0, 0.5, 1] } : { duration: reduce ? 0 : 0.3 }}
                    className="group absolute aspect-[16/10] rounded-3xl [transform-style:preserve-3d]"
                    style={{ width: `${g.cardWidth}%` }}
                  >
                    <div
                      className={cn(
                        "absolute inset-0 overflow-hidden rounded-3xl transition-[filter,box-shadow] duration-900",
                        role === "front"
                          ? "shadow-[0_40px_70px_-30px_rgba(26,26,26,.55)]"
                          : "shadow-[0_20px_40px_-24px_rgba(26,26,26,.35)] grayscale",
                      )}
                    >
                      <BeforeAfterSlider
                        pair={pair}
                        percent={percents[i]}
                        locked={role === "back"}
                        onChange={(p) => setPercents((prev) => prev.map((v, j) => (j === i ? p : v)))}
                      />
                    </div>
                    <div
                      className={cn(
                        "pointer-events-none absolute inset-0 rounded-3xl bg-background/50 transition-opacity duration-900",
                        role === "back" ? "opacity-100 group-hover:opacity-70" : "opacity-0",
                      )}
                    />
                    {role === "back" && (
                      <button
                        type="button"
                        onClick={swap}
                        aria-label={`View the ${pair.label} before and after example`}
                        className="absolute inset-0 z-10 cursor-pointer rounded-3xl"
                      >
                        <span className="absolute right-4 bottom-3.5 translate-y-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs font-bold text-ink opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                          View this one →
                        </span>
                      </button>
                    )}
                  </motion.div>
                )
              })}
            </div>

            {/* Swap button: outside the 3D context so it always stays on top */}
            <button
              type="button"
              onClick={swap}
              aria-label="Show the other before and after example"
              className="absolute z-20 grid h-[52px] w-[52px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-secondary text-ink shadow-[0_10px_24px_-8px_rgba(26,26,26,.45),0_0_0_4px_rgba(246,241,232,.9)] transition-[background,color,scale] duration-250 hover:scale-108 hover:bg-primary hover:text-white active:scale-94"
              style={{ left: `${g.cardWidth}%`, top: `${g.frontTop + cardHeightPct(g) / 2}%` }}
            >
              <motion.svg
                width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
                animate={{ rotate: -360 * spins }}
                transition={{ duration: reduce ? 0 : SWAP_MS / 1000, ease: EASE_IN_OUT }}
              >
                <path d="M20 11a8 8 0 0 0-14.3-4.9L4 8" /><path d="M4 3v5h5" /><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16" /><path d="M20 21v-5h-5" />
              </motion.svg>
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
