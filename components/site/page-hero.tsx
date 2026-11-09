import { PrimaryCta } from "@/components/site/buttons"

/** Hero for the funnel pages. Shows straight away: these pages have no loader. */
export function PageHero({
  title,
  sub,
  ctaLabel,
  ctaHref,
  note,
}: {
  title: string
  sub: string
  ctaLabel: string
  ctaHref: string
  note: string
}) {
  return (
    <section className="px-6 pt-36 pb-16 md:pt-44 md:pb-24">
      <div className="mx-auto max-w-4xl text-center">
        <h1 className="font-serif text-4xl leading-tight text-balance text-foreground md:text-6xl">{title}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl">{sub}</p>
        <div className="mt-10">
          <PrimaryCta size="lg" label={ctaLabel} href={ctaHref} />
        </div>
        <p className="mt-5 text-sm text-muted-foreground">{note}</p>
      </div>
    </section>
  )
}
