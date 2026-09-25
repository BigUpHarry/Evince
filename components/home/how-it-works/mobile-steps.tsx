"use client"

import { STEP_RANGES } from "@/lib/how-it-works-timeline"
import { ScrollReveal } from "@/components/landing/scroll-reveal"
import { HOW_STEPS, StepNumber } from "./steps"
import { Scene } from "./scene"

/** <1024px and reduced motion: stacked steps, each with its own looping (or static) mini scene. */
export function MobileSteps({ animate }: { animate: boolean }) {
  return (
    <div className="space-y-14">
      {HOW_STEPS.map((step, i) => (
        <ScrollReveal key={step.number}>
          <div className="mb-5 flex gap-3.5">
            <StepNumber number={step.number} state="on" />
            <div>
              <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl bg-background p-3">
            <Scene
              source={
                animate
                  ? { kind: "loop", range: STEP_RANGES[i], periodMs: 3500 }
                  : { kind: "static", p: STEP_RANGES[i][1] }
              }
            />
          </div>
        </ScrollReveal>
      ))}
    </div>
  )
}
