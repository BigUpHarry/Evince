import { Section } from "@/components/site/section"

/** Questions and answers. Native details elements, so they open without JavaScript. */
export function QuestionList({ heading, items }: { heading: string; items: { q: string; a: string }[] }) {
  return (
    <Section heading={heading}>
      <div className="mx-auto max-w-3xl divide-y divide-border rounded-3xl border border-border bg-card">
        {items.map((item) => (
          <details key={item.q} className="group px-6 py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-foreground">
              {item.q}
              <span aria-hidden className="text-xl text-primary transition-transform group-open:rotate-45">+</span>
            </summary>
            <p className="mt-3 leading-relaxed text-muted-foreground">{item.a}</p>
          </details>
        ))}
      </div>
    </Section>
  )
}
