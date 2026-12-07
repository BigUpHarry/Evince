"use client"

import { motion, type Variants } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { HeroBackdrop } from "@/components/home/hero-backdrop"
import { useOrderLink } from "@/components/agents/use-order-link"
import { useReducedMotionSafe } from "@/components/site/use-reduced-motion-safe"
import { EASE_OUT } from "@/lib/motion"

const FILM = { src: "/videos/films/72-waiheke-road.mp4", poster: "/images/films/72-waiheke-road-poster.jpg" }

/** /agents hero (idea A, Harry 7 Dec 2026): a listing film behind a cream fade, one ruled row to the order form. */
export function AgentsHero() {
  const reduce = useReducedMotionSafe()
  const goToOrder = useOrderLink()
  const rise: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 22 },
    shown: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.9, delay: i * 0.12, ease: EASE_OUT } }),
  }
  const anim = { variants: rise, initial: "hidden", animate: "shown" } as const

  return (
    <section className="relative flex min-h-[100svh] flex-col overflow-hidden pt-32 pb-12 md:pb-16">
      <div className="absolute inset-0 z-0">
        <HeroBackdrop film={FILM} className="scale-110" />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background" />
      </div>

      <div className="relative z-10 mx-auto mt-auto w-full max-w-6xl px-6">
        <div className="grid gap-6 lg:grid-cols-[1.25fr_1fr] lg:items-end lg:gap-12">
          <motion.h1
            {...anim}
            custom={0}
            className="font-serif text-[clamp(2.75rem,12.4vw,6.5rem)] leading-[1] font-[350] tracking-[-0.02em] text-foreground"
          >
            <span className="block">Your listing,</span>{" "}
            <span className="block">as a film,</span>{" "}
            <em className="block font-light text-primary-deeper">in 48 hours.</em>
          </motion.h1>
          <motion.div {...anim} custom={1}>
            <p className="max-w-[34ch] text-[1.05rem] leading-relaxed text-foreground md:text-xl">
              A landscape film and a vertical reel for Instagram and TikTok, made from the photos you already have. No shoot, and
              nothing for you to organise.
            </p>
            <ul className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-foreground/75 md:text-lg">
              <li>No shoot</li>
              <li aria-hidden className="h-1 w-1 rounded-full bg-primary" />
              <li>Your branding</li>
              <li aria-hidden className="h-1 w-1 rounded-full bg-primary" />
              <li>New Zealand wide</li>
            </ul>
          </motion.div>
        </div>

        <motion.a
          {...anim}
          custom={2}
          href="#order"
          onClick={(e) => goToOrder(e)}
          className="group mt-9 grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 border-y border-ink/15 py-5 transition-[padding] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:pl-3 focus-visible:pl-3 motion-reduce:transition-none lg:mt-7"
        >
          <span className="font-serif text-[1.75rem] leading-tight text-foreground md:text-[2.5rem]">
            Send my <em className="font-light text-primary-deeper">listing</em>
          </span>
          <span className="col-start-1 text-[0.95rem] text-muted-foreground">Pay when it&apos;s delivered. No contract, no minimum.</span>
          <span
            aria-hidden
            className="col-start-2 row-span-2 row-start-1 grid h-12 w-12 place-items-center rounded-full border border-ink text-ink transition duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-rotate-45 group-hover:bg-ink group-hover:text-background group-focus-visible:-rotate-45 group-focus-visible:bg-ink group-focus-visible:text-background motion-reduce:transition-none"
          >
            <ArrowRight size={18} strokeWidth={1.6} />
          </span>
        </motion.a>
      </div>
    </section>
  )
}
