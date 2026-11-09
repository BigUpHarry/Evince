import { Section } from "@/components/site/section"
import { LISTING_COUNT, countTotals, withoutVideo } from "@/lib/listing-count"

/** Our own count of current listings without video. Always shown with the month it was taken. */
export function ListingCount() {
  const totals = countTotals(LISTING_COUNT.regions)
  const [first, second] = LISTING_COUNT.regions

  return (
    <Section className="bg-surface-seam">
      <div className="mx-auto max-w-3xl text-center">
        <p className="font-serif text-4xl text-balance text-foreground md:text-6xl">
          {totals.withoutVideo} of {totals.checked} listings had no video.
        </p>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">
          We checked {totals.checked} current listings in {LISTING_COUNT.month}. In {first.region},{" "}
          {withoutVideo(first)} out of {first.checked} had no video. In {second.region}, {withoutVideo(second)} out of{" "}
          {second.checked}. Those are the listings Evince is for.
        </p>
      </div>
    </Section>
  )
}
