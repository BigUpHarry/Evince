"use client"

import { PrimaryCta } from "@/components/site/buttons"
import { useScrollTo } from "@/components/site/use-scroll-to"

/**
 * Hero for the funnel pages. Shows straight away: these pages have no loader.
 * The button scrolls within the page, so a ?tier= from an outreach link is kept.
 */
export function PageHero({
  title,
  sub,
  ctaLabel,
  ctaSectionId,
  note,
}: {
  title: string
  sub: string
  ctaLabel: string
  ctaSectionId: string
  note: string
}) {
  const scrollTo = useScrollTo()

  return (
    <section className="px-6 pt-36 pb-16 md:pt-44 md:pb-24">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="font-serif text-4xl leading-tight text-balance text-foreground md:text-6xl">{title}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl">{sub}</p>
        <div className="mt-10">
          <PrimaryCta
            size="lg"
            label={ctaLabel}
            href={`#${ctaSectionId}`}
            onClick={(e) => {
              e.preventDefault()
              scrollTo(ctaSectionId)
            }}
          />
        </div>
        <p className="mt-5 text-sm text-muted-foreground">{note}</p>
      </div>
    </section>
  )
}
