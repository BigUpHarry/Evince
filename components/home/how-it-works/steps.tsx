"use client"

import { motion, type MotionValue } from "framer-motion"
import { cn } from "@/lib/utils"

export const HOW_STEPS = [
  { number: "01", title: "Send Your Assets", body: "Share your listing photos and floor plan. That's all we need." },
  { number: "02", title: "We Create the Magic", body: "We bring your still photos to life as a cinematic film that makes buyers feel the space." },
  { number: "03", title: "Publish & Impress", body: "Get a premium film ready for your listing page, socials and ads." },
]

export function StepNumber({ number, state }: { number: string; state: "on" | "done" | "off" }) {
  return (
    <div
      className={cn(
        "grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 text-xs font-bold transition-all duration-400",
        state === "on" && "border-primary bg-primary text-white shadow-[0_0_0_0.375rem_rgba(57,153,142,.15)]",
        state === "done" && "border-secondary bg-secondary text-ink",
        state === "off" && "border-muted bg-white text-ink",
      )}
    >
      {number}
    </div>
  )
}

/** Desktop step list with a teal→butter rail that fills with scroll progress. */
export function Steps({ active, progress }: { active: number; progress: MotionValue<number> }) {
  return (
    <div className="relative">
      <div className="absolute top-2 bottom-2 left-[0.9375rem] w-0.5 overflow-hidden rounded bg-muted">
        <motion.i className="block h-full w-full origin-top [background:linear-gradient(#39998e,#ffdc7c)]" style={{ scaleY: progress }} />
      </div>
      {HOW_STEPS.map((step, i) => {
        const state = i === active ? "on" : i < active ? "done" : "off"
        return (
          <div key={step.number} className={cn("relative flex gap-3.5 pb-8 transition-all duration-400", i === active ? "translate-x-1 opacity-100" : "opacity-60")}>
            <StepNumber number={step.number} state={state} />
            <div>
              <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
