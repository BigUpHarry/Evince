import { Section } from "@/components/site/section"
import { DotGrid } from "@/components/home/dot-grid"
import { dots, getCount, per100 } from "@/lib/listing-count"

/** Our own counts of listings without video, as dot grids. Every number carries its month and how it was taken. */
export function ListingCount() {
  const nz = getCount("New Zealand")
  const auckland = getCount("Auckland")
  const grids = [auckland, nz]

  return (
    <Section className="bg-surface-seam">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:items-end lg:gap-20">
        <div>
          <h2 className="max-w-[14ch] font-serif text-[clamp(2.25rem,5.6vw,4.25rem)] leading-[1.02] font-[350] tracking-[-0.02em] text-balance text-foreground">
            {Math.round(per100(nz) / 10)} in 10 New Zealand listings{" "}
            <em className="font-light text-primary-deeper">have no video.</em>
          </h2>
          <p className="mt-6 max-w-[44ch] text-lg leading-relaxed text-pretty text-muted-foreground">
            We counted these ourselves: {auckland.how} in {auckland.month}, and {nz.how} in {nz.month}. Those are the
            listings Evince is for.
          </p>
        </div>

        <div>
          <div className="grid grid-cols-2 gap-6 sm:gap-10">
            {grids.map((c) => (
              <figure key={c.place} className="m-0">
                <DotGrid
                  filled={dots(c)}
                  label={`${c.place}: ${per100(c)} of every 100 listings had no video (${c.month}).`}
                />
                <figcaption className="mt-3">
                  <span className="block font-serif text-2xl text-foreground md:text-[1.75rem]">{per100(c)} of 100</span>
                  <span className="text-[0.95rem] text-muted-foreground">
                    {c.place}, {c.month}
                  </span>
                </figcaption>
              </figure>
            ))}
          </div>
          <p className="mt-6 flex flex-wrap gap-x-5 gap-y-1 text-sm text-muted-foreground" aria-hidden>
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full border-[1.3px] border-ink/30" />
              No video
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-primary" />
              Had a video
            </span>
          </p>
        </div>
      </div>
    </Section>
  )
}
