import { PartnerRequestForm } from "@/components/forms/partner-request-form"

/** The form (idea B, Harry 7 Dec 2026): all four fields on one sheet, on the deep teal band. */
export function SendGallery() {
  return (
    <section id="order" className="scroll-mt-24 bg-primary-deeper py-20 text-background md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:grid-cols-[5fr_6fr] md:items-start md:gap-20">
        <div>
          <h2 className="font-serif text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.04] font-[350] tracking-[-0.02em]">
            One gallery. <em className="font-light text-[#a8d5cd]">One free film.</em>
          </h2>
          <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-background/80">
            Send a gallery you&apos;ve delivered recently. We make the listing film and vertical reel in your branding, and send them back
            within 48 hours.
          </p>
          <ul className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-background/85" aria-label="The short version">
            {["Your branding only", "No contract", "No minimum", "We never contact your agents"].map((f, i) => (
              <li key={f} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden className="h-1 w-1 rounded-full bg-[#a8d5cd]" />}
                {f}
              </li>
            ))}
          </ul>
        </div>
        <PartnerRequestForm />
      </div>
    </section>
  )
}
