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
        {/* Fact strip. On phones the last fact takes its own line, so no dot is left hanging. */}
        <motion.ul
          {...anim}
          custom={1}
          className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-foreground/75 md:text-lg"
        >
          <li>Live in 48 hours</li>
          <li aria-hidden className="h-1 w-1 rounded-full bg-primary" />
          <li>No shoot</li>
          <li aria-hidden className="hidden h-1 w-1 rounded-full bg-primary sm:block" />
          <li className="basis-full sm:basis-auto">Made for New Zealand real estate</li>
        </motion.ul>
        <motion.div {...anim} custom={2} className="mt-10 lg:mt-16">
          <DoorRows className="lg:grid lg:grid-cols-2 lg:gap-x-12" />
        </motion.div>
      </div>
    </section>
  )
}
