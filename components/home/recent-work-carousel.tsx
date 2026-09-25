"use client"

import { useState } from "react"
import Image from "next/image"
import { LayoutGroup, motion, useReducedMotion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { PROJECTS } from "@/lib/projects"
import { pillOrder, slotFor, stepIndex, type Slot } from "@/lib/carousel"
import { EASE_IN_OUT } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { SecondaryButton } from "@/components/site/buttons"
import { ScrollReveal } from "@/components/landing/scroll-reveal"
import { VimeoPlayer } from "./vimeo-player"

const SLOT_STYLE: Record<Slot, { x: string; scale: number; rotateY: number; zIndex: number; filter: string }> = {
  center: { x: "0%", scale: 1, rotateY: 0, zIndex: 3, filter: "brightness(1) saturate(1)" },
  left: { x: "-62%", scale: 0.7, rotateY: 18, zIndex: 1, filter: "brightness(0.55) saturate(0.8)" },
  right: { x: "62%", scale: 0.7, rotateY: -18, zIndex: 1, filter: "brightness(0.55) saturate(0.8)" },
}

export function RecentWorkCarousel() {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const count = PROJECTS.length
  const go = (dir: 1 | -1) => setActive((a) => stepIndex(a, dir, count))

  return (
    <section id="work" className="overflow-hidden px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal className="mb-16 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Recent Work</p>
          <h2 className="font-serif text-3xl text-balance text-foreground md:text-5xl">Live it before you arrive</h2>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Recent work films. Use the left and right arrow keys to change film."
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") { e.preventDefault(); go(-1) }
              if (e.key === "ArrowRight") { e.preventDefault(); go(1) }
            }}
            className="relative mx-auto max-w-4xl rounded-3xl outline-none [perspective:1600px] focus-visible:ring-2 focus-visible:ring-primary"
          >
            <motion.div
              className="relative aspect-video"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) go(1)
                else if (info.offset.x > 60) go(-1)
              }}
            >
              {PROJECTS.map((project, i) => {
                const slot = slotFor(i, active, count)
                return (
                  <motion.div
                    key={project.id}
                    initial={false}
                    animate={SLOT_STYLE[slot]}
                    transition={{ duration: reduce ? 0 : 0.8, ease: EASE_IN_OUT }}
                    className="absolute inset-0 overflow-hidden rounded-3xl shadow-2xl"
                  >
                    {slot === "center" ? (
                      <>
                        <VimeoPlayer
                          key={project.id}
                          vimeoId={project.vimeoId}
                          poster={project.poster}
                          title={`${project.title} — ${project.location}`}
                        />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-foreground/80 to-transparent p-6 md:p-8">
                          <h3 className="text-xl font-semibold text-card md:text-2xl">{project.title}</h3>
                          <p className="mt-1 text-sm text-card/70">{project.location}</p>
                        </div>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActive(i)}
                        aria-label={`Show ${project.title}`}
                        className="absolute inset-0 cursor-pointer"
                      >
                        <Image src={project.poster} alt="" fill sizes="600px" className="object-cover" />
                      </button>
                    )}
                  </motion.div>
                )
              })}
            </motion.div>
          </div>

          <LayoutGroup>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {pillOrder(active, count).map((i) => (
                <motion.button
                  layout
                  key={PROJECTS[i].id}
                  type="button"
                  onClick={() => setActive(i)}
                  transition={{ duration: reduce ? 0 : 0.6, ease: EASE_IN_OUT }}
                  aria-pressed={i === active}
                  className={cn(
                    "rounded-xl px-4 py-2 text-sm font-medium transition-colors",
                    i === active
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-card text-muted-foreground hover:text-foreground",
                  )}
                >
                  {PROJECTS[i].title}
                </motion.button>
              ))}
            </div>
          </LayoutGroup>

          <div className="mt-12 text-center">
            <SecondaryButton href="/recent-work">
              View More <ArrowRight size={18} />
            </SecondaryButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
