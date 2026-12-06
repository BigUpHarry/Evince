"use client"

import Image from "next/image"
import { motion, useScroll, useTransform, type Variants } from "framer-motion"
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
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden px-6 pt-32 pb-12 md:pb-16">
      <motion.div className="absolute inset-0 z-0" style={{ y: reduce ? 0 : bgY }}>
        <Image
          src="/images/hero-property.jpg"
          alt="Property interior with warm golden sunlight"
          fill
          priority
          sizes="100vw"
          className="scale-110 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background" />
      </motion.div>

      <div className="relative z-10 mx-auto mt-auto grid w-full max-w-6xl gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-end lg:gap-16">
        <div>
          <motion.h1
            {...anim}
            custom={0}
            className="max-w-[13ch] font-serif text-[clamp(2.75rem,8.4vw,6.25rem)] leading-[0.98] font-[350] tracking-[-0.02em] text-balance text-foreground"
          >
            Listing films from the photos you <em className="font-light text-primary-deeper">already have.</em>
          </motion.h1>
          <motion.p {...anim} custom={1} className="mt-5 max-w-[40ch] text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl">
            Live in 48 hours. No shoot. Made for New Zealand real estate.
          </motion.p>
        </div>
        <motion.div {...anim} custom={2}>
          <DoorRows />
        </motion.div>
      </div>
    </section>
  )
}
