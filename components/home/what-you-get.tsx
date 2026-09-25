"use client"

import { useRef } from "react"
import Image from "next/image"
import { useInView } from "framer-motion"
import { ArrowRight, Clapperboard, Smartphone, Sparkles } from "lucide-react"
import { FEATURED_FILM_ID, getProject } from "@/lib/projects"
import { useScrollTo } from "@/components/site/use-scroll-to"
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/landing/scroll-reveal"
import { VimeoPlayer } from "./vimeo-player"
import { BeforeAfterStack } from "./before-after-stack"
import { SocialPhone } from "./social-phone"

const DELIVERABLES = [
  { icon: Clapperboard, title: "Cinematic Film", body: "A cinematic walkthrough of your listing, crafted from your photos.", target: "featured-film" },
  { icon: Sparkles, title: "Visual Enhancement", body: "Empty rooms styled into aspirational living spaces.", target: "visual-enhancement" },
  { icon: Smartphone, title: "Social Cut", body: "A feed-ready cut for Reels, TikTok and Shorts, included free.", target: "social-media" },
]

export function WhatYouGet() {
  const film = getProject(FEATURED_FILM_ID)
  const scrollTo = useScrollTo()
  const filmRef = useRef<HTMLDivElement>(null)
  const near = useInView(filmRef, { once: true, margin: "400px" })

  return (
    <div id="what-you-get">
      <section className="px-6 pt-24 md:pt-32">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal className="mb-12 text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">What You Get</p>
            <h2 className="font-serif text-3xl text-balance text-foreground md:text-5xl">Everything your listing needs to stand out</h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
              One cinematic film, enhanced visuals and a social-ready cut, all from your listing photos.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div id="featured-film" ref={filmRef} className="relative mx-auto aspect-video max-w-5xl overflow-hidden rounded-3xl shadow-2xl">
              {near ? (
                <VimeoPlayer vimeoId={film.vimeoId} poster={film.poster} title={`${film.title} — ${film.location}`} />
              ) : (
                <Image src={film.poster} alt="" fill sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-foreground/80 to-transparent p-6 md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">Featured film</p>
                <h3 className="mt-1 text-xl font-semibold text-card md:text-2xl">{film.title}</h3>
                <p className="mt-1 text-sm text-card/70">{film.location}</p>
              </div>
            </div>
          </ScrollReveal>

          <StaggerContainer className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3" staggerDelay={0.12}>
            {DELIVERABLES.map((d) => (
              <StaggerItem key={d.title}>
                <button
                  type="button"
                  onClick={() => scrollTo(d.target)}
                  className="group h-full w-full rounded-3xl bg-card p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary" aria-hidden="true">
                    <d.icon size={22} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.body}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    See it <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </button>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <BeforeAfterStack />
      <SocialPhone />
    </div>
  )
}
