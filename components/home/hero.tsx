"use client"

import { motion, useScroll, useTransform, type Variants } from "framer-motion"
import { HeroBackdrop } from "@/components/home/hero-backdrop"
import { DoorRows } from "@/components/site/two-doors"
import { useRevealed } from "@/components/site/loader/use-revealed"
import { useReducedMotionSafe } from "@/components/site/use-reduced-motion-safe"
import { EASE_OUT } from "@/lib/motion"

export function Hero() {
  const revealed = useRevealed()
  const reduce = useReducedMotionSafe()
  const { scrollY } = useScroll()
  const bgY = useTransform(scrollY, [0, 500], [0, 150])

  const rise: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 22 },
    shown: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.9, delay: i * 0.12, ease: EASE_OUT } }),
  }
  const anim = { variants: rise, initial: "hidden", animate: revealed ? "shown" : "hidden" } as const

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden pt-32 pb-12 md:pb-16">
      <motion.div className="absolute inset-0 z-0" style={{ y: reduce ? 0 : bgY }}>
        <HeroBackdrop className="scale-110" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background" />
      </motion.div>

      {/* Same width and padding as the header, so the headline lines up with the logo. */}
      <div className="relative z-10 mx-auto mt-auto w-full max-w-6xl px-6">
        <motion.h1
          {...anim}
          custom={0}
          className="font-serif text-[clamp(2.1rem,9.8vw,5.25rem)] leading-[1] font-[350] tracking-[-0.02em] text-foreground"
        >
          {/* Three lines at every width. */}
          <span className="block whitespace-nowrap">Listing films from</span>{" "}
          <span className="block whitespace-nowrap">the photos you</span>{" "}
          <em className="block font-light whitespace-nowrap text-primary-deeper">already have.</em>
        </motion.h1>
        <div className="mt-8 grid gap-8 md:mt-12 lg:grid-cols-[1fr_1.1fr] lg:items-end lg:gap-16">
          <motion.p {...anim} custom={1} className="max-w-[36ch] text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl">
            Live in 48 hours. No shoot. Made for New Zealand real estate.
          </motion.p>
          <motion.div {...anim} custom={2}>
            <DoorRows />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
