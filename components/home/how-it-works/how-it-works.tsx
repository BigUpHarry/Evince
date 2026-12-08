"use client"

import { useRef, useState } from "react"
import { useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion"
import { activeStep } from "@/lib/how-it-works-timeline"
import { useMediaQuery } from "../use-media-query"
import { Steps } from "./steps"
import { Scene } from "./scene"
import { MobileSteps } from "./mobile-steps"

function Heading() {
  return (
    <>
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Process</p>
      <h2 className="font-serif text-3xl text-balance text-foreground md:text-5xl">How It Works</h2>
    </>
  )
}

function PinnedStory() {
  const outerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: outerRef, offset: ["start start", "end end"] })
  const [active, setActive] = useState(0)
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(activeStep(v)))

  return (
    <div ref={outerRef} className="relative h-[400vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-[18.75rem_1fr] items-center gap-12 px-6 pt-16">
          <div>
            <Heading />
            <div className="mt-10">
              <Steps active={active} progress={scrollYProgress} />
            </div>
          </div>
          <Scene source={{ kind: "scroll", progress: scrollYProgress }} />
        </div>
      </div>
    </div>
  )
}

export function HowItWorks() {
  const desktop = useMediaQuery("(min-width: 1024px)")
  const reduce = useReducedMotion()

  return (
    <section id="how" className="bg-surface-seam">
      {desktop === null ? (
        <div className="min-h-screen" />
      ) : desktop && !reduce ? (
        <PinnedStory />
      ) : (
        <div className="mx-auto max-w-xl px-6 py-24">
          <div className="mb-12 text-center"><Heading /></div>
          <MobileSteps animate={!reduce} />
        </div>
      )}
    </section>
  )
}
