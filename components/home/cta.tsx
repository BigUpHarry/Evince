import { ScrollReveal } from "@/components/landing/scroll-reveal"
import { DoorButtons } from "@/components/site/two-doors"

/** The closing split: one heading and the two doors. */
export function Cta() {
  return (
    <section className="relative overflow-hidden px-6 py-24 md:py-32">
      <div aria-hidden className="cta-aurora" />
      <div className="relative mx-auto max-w-3xl text-center">
        <ScrollReveal>
          <h2 className="font-serif text-3xl text-balance text-foreground md:text-5xl">Ready to start?</h2>
          <DoorButtons className="mt-10" />
        </ScrollReveal>
      </div>
    </section>
  )
}
