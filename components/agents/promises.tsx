"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowRight, Plus } from "lucide-react"
import { useOrderLink } from "@/components/agents/use-order-link"
import { CONTACT } from "@/lib/site-nav"
import { cn } from "@/lib/utils"

/**
 * The promises on /agents. Harry is choosing between two designs (7 Dec 2026), so both are here:
 * PromiseRows (idea B) and PromiseProof (idea C). app/agents/page.tsx picks one.
 */

const ring =
  "grid h-11 w-11 flex-none place-items-center rounded-full border border-ink transition duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-rotate-45 group-hover:bg-ink group-hover:text-background group-focus-visible:-rotate-45 group-focus-visible:bg-ink group-focus-visible:text-background motion-reduce:transition-none"

function SendLink({ className }: { className?: string }) {
  const goToOrder = useOrderLink()
  return (
    <a href="#order" onClick={(e) => goToOrder(e)} className={cn("group inline-flex min-h-11 items-center gap-3.5 text-[1.05rem] font-medium text-foreground", className)}>
      Send my listing
      <span aria-hidden className={ring}>
        <ArrowRight size={18} strokeWidth={1.6} />
      </span>
    </a>
  )
}

const ROWS: { title: string; em: string; after?: string; sub: string; points: string[] }[] = [
  { title: "Live in", em: "48 hours.", sub: "From when we have your photos.", points: ["Send a listing or gallery link. Add the floor plan if you have it.", "You get the landscape film, the vertical reel and your captions together."] },
  { title: "Pay when it", em: "arrives.", sub: "No contract, no minimum.", points: ["We send a payment link with the finished film.", "You pay per film. Order one, then decide."] },
  { title: "Nothing in the home", em: "is changed.", sub: "The film shows the home as it is.", points: ["Walls, views, fittings and finishes stay exactly as your photos show them.", "The only addition is furniture in empty rooms, and only on the Staged Film."] },
  { title: "Staged rooms are", em: "always labelled.", sub: "For as long as they're on screen.", points: ["A \"Virtually staged\" label sits on every furnished shot, in the film and the reel.", "Buyers never have to guess what's real."] },
  { title: "A person watches", em: "every film.", sub: "Before it's sent to you.", points: ["Every shot is checked against your listing photos.", "One revision round is included if you want something different."] },
  { title: "Something wrong?", em: "Fixed in 12 hours,", after: " or refunded.", sub: "Tell us and we put it right.", points: [`Email ${CONTACT.email} or call ${CONTACT.phone}.`, CONTACT.replyLine] },
]

/** Idea B: six ruled rows, each opening to two short details. */
export function PromiseRows() {
  return (
    <section id="promises" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="font-serif text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.04] font-[350] tracking-[-0.02em] text-foreground">
          What you can <em className="font-light text-primary-deeper">count on.</em>
        </h2>
        <div className="mt-10 border-t border-ink/15">
          {ROWS.map((r) => (
            <details key={r.sub} className="group border-b border-ink/15">
              <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 [&::-webkit-details-marker]:hidden">
                <span className="font-serif text-[clamp(1.45rem,2.6vw,2.1rem)] leading-tight text-foreground">
                  {r.title} <em className="font-light text-primary-deeper">{r.em}</em>
                  {r.after}
                </span>
                <span className="col-start-1 text-[0.95rem] text-muted-foreground">{r.sub}</span>
                <span
                  aria-hidden
                  className="col-start-2 row-span-2 row-start-1 grid h-11 w-11 place-items-center rounded-full border border-ink transition duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-open:rotate-45 group-open:bg-ink group-open:text-background motion-reduce:transition-none"
                >
                  <Plus size={18} strokeWidth={1.6} />
                </span>
              </summary>
              <ul className="grid gap-2 pb-6 text-foreground/85">
                {r.points.map((p) => (
                  <li key={p} className="flex max-w-[60ch] items-baseline gap-3">
                    <span aria-hidden className="h-[5px] w-[5px] flex-none -translate-y-[3px] rounded-full bg-primary" />
                    {p}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-muted-foreground">These hold on every film, from your first one.</p>
          <SendLink />
        </div>
      </div>
    </section>
  )
}

/** Idea C: the accuracy promise first, shown on a real staged room, then what happens if something's wrong. */
export function PromiseProof() {
  const [staged, setStaged] = useState(true)
  return (
    <section id="promises" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid items-center gap-10 md:grid-cols-[0.9fr_1.1fr] md:gap-14">
          <div>
            <h2 className="font-serif text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.04] font-[350] tracking-[-0.02em] text-foreground">
              Your client&apos;s home, <em className="font-light text-primary-deeper">shown as it is.</em>
            </h2>
            <p className="mt-4 text-lg text-muted-foreground">Our accuracy promise, on every film.</p>
            <ul className="mt-6 grid gap-3 text-lg text-foreground">
              {["Nothing in the home is changed.", "Staged rooms are labelled for as long as they're on screen.", "A person watches every film before it's sent."].map((p) => (
                <li key={p} className="flex items-baseline gap-3">
                  <span aria-hidden className="h-1.5 w-1.5 flex-none -translate-y-[3px] rounded-full bg-primary" />
                  {p}
                </li>
              ))}
            </ul>
          </div>
          <figure className="m-0">
            <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
              <Image
                src={staged ? "/images/after-staging.jpg" : "/images/before-staging.jpg"}
                alt={staged ? "A living room shown virtually staged with furniture" : "The same living room, empty, as in the listing photo"}
                fill
                sizes="(min-width: 768px) 620px, 100vw"
                className="object-cover"
              />
              {staged && (
                <span className="absolute top-3.5 left-3.5 rounded-full bg-ink/75 px-3 py-1.5 text-xs font-semibold text-white">Virtually staged</span>
              )}
              <div role="group" aria-label="Show the room" className="absolute right-3.5 bottom-3.5 flex rounded-full bg-surface/95 p-1 text-sm">
                {[
                  { label: "Listing photo", on: !staged, set: false },
                  { label: "In the film", on: staged, set: true },
                ].map((b) => (
                  <button
                    key={b.label}
                    type="button"
                    aria-pressed={b.on}
                    onClick={() => setStaged(b.set)}
                    className={cn("min-h-9 rounded-full px-3.5", b.on ? "bg-ink text-background" : "text-foreground")}
                  >
                    {b.label}
                  </button>
                ))}
              </div>
            </div>
            <figcaption className="mt-3 text-sm text-muted-foreground">
              The room itself is untouched. Only furniture is added, and the label stays on screen the whole time.
            </figcaption>
          </figure>
        </div>

        <div className="mt-16 border-t border-ink/15 pt-10">
          <h3 className="font-serif text-[clamp(1.6rem,2.8vw,2.25rem)] font-[350] text-foreground">
            And if something&apos;s <em className="font-light text-primary-deeper">wrong?</em>
          </h3>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {[
              { when: "Any time", title: "You tell us.", body: `Email ${CONTACT.email} or call ${CONTACT.phone}.` },
              { when: "Within 12 hours", title: "We fix it.", body: "A corrected film and reel, checked again by a person." },
              { when: "Or, if you'd rather", title: "We refund you.", body: "If a fix isn't right for you, you get your money back." },
            ].map((s) => (
              <li key={s.title} className="border-t-2 border-primary pt-4">
                <p className="text-sm font-medium text-primary-deeper">{s.when}</p>
                <p className="mt-1 font-serif text-2xl text-foreground">{s.title}</p>
                <p className="mt-1.5 leading-relaxed text-muted-foreground">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>

        <ul className="mt-12 flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-foreground/75 md:text-lg" aria-label="More promises">
          {["Live in 48 hours", "Pay on delivery, by link", "No contract", "No minimum"].map((f, i) => (
            <li key={f} className="flex items-center gap-3">
              {i > 0 && <span aria-hidden className="h-1 w-1 rounded-full bg-primary" />}
              {f}
            </li>
          ))}
        </ul>
        <SendLink className="mt-8" />
      </div>
    </section>
  )
}
