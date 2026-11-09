import { PrimaryCta } from "@/components/site/buttons"
import { ScrollReveal } from "@/components/landing/scroll-reveal"

export function Cta() {
  return (
    <section className="relative overflow-hidden px-6 py-24 md:py-32">
      <div aria-hidden className="cta-aurora" />
      <div className="relative mx-auto max-w-3xl text-center">
        <ScrollReveal>
          <h2 className="font-serif text-3xl text-balance text-foreground md:text-5xl">
            Ready to make an unforgettable impression?
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
            {"Let's create a cinematic experience that sells your listing before the first showing."}
          </p>
          <div className="mt-10">
            <PrimaryCta size="lg" label="Pick your path" href="/#doors" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
