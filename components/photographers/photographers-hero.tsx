"use client"

import { motion, type Variants } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { HeroBackdrop } from "@/components/home/hero-backdrop"
import { useToOrder } from "@/components/photographers/use-to-order"
import { useReducedMotionSafe } from "@/components/site/use-reduced-motion-safe"
import { EASE_OUT } from "@/lib/motion"

const FILM = { src: "/videos/films/40-tralee-terrace.mp4", poster: "/images/films/40-tralee-terrace-poster.jpg" }

/** /photographers hero (idea D, Harry 7 Dec 2026): a listing film behind the cream fade, as on Home and /agents. */
export function PhotographersHero() {
  const reduce = useReducedMotionSafe()
  const toOrder = useToOrder()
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
        <motion.h1
          {...anim}
          custom={0}
          className="font-serif text-[clamp(2.3rem,9.8vw,5.25rem)] leading-[1] font-[350] tracking-[-0.02em] text-foreground"
        >
          {/* Three lines at every width. */}
          <span className="block whitespace-nowrap">Add video to</span>{" "}
          <span className="block whitespace-nowrap">every shoot.</span>{" "}
          <em className="block pb-[0.06em] font-light whitespace-nowrap text-primary-deeper">Without filming it.</em>
        </motion.h1>
        <motion.div {...anim} custom={1} className="mt-6 grid gap-1 lg:grid-cols-[auto_1fr] lg:items-end lg:gap-12">
          <p className="max-w-[34ch] text-[1.05rem] leading-relaxed text-foreground md:text-xl">
            We turn your delivered gallery into a listing film and vertical reel in your branding, in 48 hours. You sell it to your agents. We
            make it.
          </p>
          {/* On phones the last fact takes its own line, so no dot is left hanging. */}
          <ul className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-foreground/75 md:text-lg lg:justify-end">
            <li>Your branding only</li>
            <li aria-hidden className="h-1 w-1 rounded-full bg-primary" />
            <li>No time on site</li>
            <li aria-hidden className="hidden h-1 w-1 rounded-full bg-primary sm:block" />
            <li className="basis-full sm:basis-auto">New Zealand wide</li>
          </ul>
        </motion.div>

        <motion.a
          {...anim}
          custom={2}
          href="#order"
          onClick={toOrder}
          className="group mt-9 grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 border-y border-ink/15 py-5 transition-[padding] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:pl-3 focus-visible:pl-3 motion-reduce:transition-none lg:mt-7"
        >
          <span className="font-serif text-[1.75rem] leading-tight text-foreground md:text-[2.5rem]">
            Get my <em className="font-light text-primary-deeper">free film</em>
          </span>
          <span className="col-start-1 text-[0.95rem] text-muted-foreground">1 free film from a recent shoot. No contract, no minimum.</span>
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
