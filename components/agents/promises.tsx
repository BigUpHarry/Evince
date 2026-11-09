import { Section } from "@/components/site/section"

const PROMISES = [
  { id: "speed", title: "Live in 48 hours.", body: "From when we have your photos." },
  { id: "payment", title: "Pay on delivery.", body: "You pay by link when the film arrives. No contract, no minimum." },
  {
    id: "accuracy",
    title: "Accuracy promise.",
    body: "Nothing in the home is changed. Staged rooms are labelled for as long as they are on screen. A person watches every film before it is sent. If anything is wrong, we fix it within 12 hours or refund you.",
  },
]

export function Promises() {
  return (
    <Section heading="Our promises" className="bg-surface-seam">
      <div className="grid gap-6 md:grid-cols-3">
        {PROMISES.map((p) => (
          <div key={p.id} id={p.id} className="scroll-mt-24 rounded-3xl border border-border bg-card p-8">
            <h3 className="font-serif text-2xl text-foreground">{p.title}</h3>
            <p className="mt-3 leading-relaxed text-muted-foreground">{p.body}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
