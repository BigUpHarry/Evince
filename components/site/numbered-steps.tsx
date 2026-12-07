import { Section } from "@/components/site/section"

export function NumberedSteps({ heading, steps, note }: { heading: string; steps: string[]; note?: string }) {
  return (
    <Section heading={heading}>
      <ol className="mx-auto grid max-w-5xl gap-6 md:auto-cols-fr md:grid-flow-col">
        {steps.map((step, i) => (
          <li key={step} className="rounded-3xl border border-border bg-card p-7">
            <span className="font-serif text-4xl text-primary">{i + 1}</span>
            <p className="mt-3 leading-relaxed text-foreground">{step}</p>
          </li>
        ))}
      </ol>
      {note && <p className="mt-8 text-center text-lg font-semibold text-foreground">{note}</p>}
    </Section>
  )
}
