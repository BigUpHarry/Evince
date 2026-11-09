"use client"

import Image from "next/image"
import { motion, useScroll, useTransform, type Variants } from "framer-motion"
import { PrimaryCta } from "@/components/site/buttons"
import { useRevealed } from "@/components/site/loader/use-revealed"
import { useReducedMotionSafe } from "@/components/site/use-reduced-motion-safe"
import { useScrollTo } from "@/components/site/use-scroll-to"
import { EASE_OUT } from "@/lib/motion"

export function Hero() {
  const revealed = useRevealed()
  const reduce = useReducedMotionSafe()
  const scrollTo = useScrollTo()
  const { scrollY } = useScroll()
  const bgY = useTransform(scrollY, [0, 500], [0, 150])

  const rise: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 22 },
    shown: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.8, delay: i * 0.1, ease: EASE_OUT } }),
  }
  const anim = { variants: rise, initial: "hidden", animate: revealed ? "shown" : "hidden" } as const

  return (
    <section className="relative flex min-h-[92svh] items-center overflow-hidden px-6 pt-32 pb-28">
      <motion.div className="absolute inset-0 z-0" style={{ y: reduce ? 0 : bgY }}>
        <Image
          src="/images/hero-property.jpg"
          alt="Luxury property interior with warm golden sunlight"
          fill
          priority
          sizes="100vw"
          className="scale-110 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.p {...anim} custom={0} className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          Cinematic Property Videos
        </motion.p>
        <motion.h1 {...anim} custom={1} className="font-serif text-4xl leading-tight text-balance text-foreground md:text-6xl lg:text-7xl">
          First impressions become emotional connections
        </motion.h1>
        <motion.p {...anim} custom={2} className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl">
          Cinematic property videos crafted from your listing photos. Let buyers feel the space before they step inside.
        </motion.p>
        <motion.div {...anim} custom={3} className="mt-10">
          <PrimaryCta size="lg" label="Pick your path" href="/#doors" />
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <motion.button {...anim} custom={6} type="button" onClick={() => scrollTo("work")} aria-label="Scroll to recent work" className="p-2">
          <span className="scroll-cue" />
        </motion.button>
      </div>
    </section>
  )
}
