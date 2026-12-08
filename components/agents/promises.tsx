"use client"

import { ArrowRight, Plus } from "lucide-react"
import { useOrderLink } from "@/components/agents/use-order-link"
import { CONTACT } from "@/lib/site-nav"
import { cn } from "@/lib/utils"

/**
 * The promises on /agents: six ruled rows, each opening to two short details (idea B, chosen by Harry on 7 Dec 2026
 * over an accuracy-proof version; that one is in docs/redesign/mocks/agents/04-promises.html).
 */

const ring =
  "grid h-11 w-11 flex-none place-items-center rounded-full border border-background transition duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-rotate-45 group-hover:bg-background group-hover:text-ink group-focus-visible:-rotate-45 group-focus-visible:bg-background group-focus-visible:text-ink motion-reduce:transition-none"

function SendLink({ className }: { className?: string }) {
  const goToOrder = useOrderLink()
  return (
    <a href="#order" onClick={(e) => goToOrder(e)} className={cn("group inline-flex min-h-11 items-center gap-3.5 text-[1.05rem] font-medium text-background", className)}>
      Send my listing
      <span aria-hidden className={ring}>
        <ArrowRight size="1.125rem" strokeWidth={1.6} />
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
    <section id="promises" className="scroll-mt-24 bg-primary-deeper py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="font-serif text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.04] font-[350] tracking-[-0.02em] text-background">
          What you can <em className="font-light text-[#a8d5cd]">count on.</em>
        </h2>
        <div className="mt-10 border-t border-background/20">
          {ROWS.map((r) => (
            <details key={r.sub} className="group border-b border-background/20">
              <summary className="grid cursor-pointer list-none grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 py-5 [&::-webkit-details-marker]:hidden">
                <span className="font-serif text-[clamp(1.45rem,2.6vw,2.1rem)] leading-tight text-background">
                  {r.title} <em className="font-light text-[#a8d5cd]">{r.em}</em>
                  {r.after}
                </span>
                <span className="col-start-1 text-[0.95rem] text-background/80">{r.sub}</span>
                <span
                  aria-hidden
                  className="col-start-2 row-span-2 row-start-1 grid h-11 w-11 place-items-center rounded-full border border-background text-background transition duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-open:rotate-45 group-open:bg-background group-open:text-ink motion-reduce:transition-none"
                >
                  <Plus size="1.125rem" strokeWidth={1.6} />
                </span>
              </summary>
              <ul className="grid gap-2 pb-6 text-background/90">
                {r.points.map((p) => (
                  <li key={p} className="flex max-w-[60ch] items-baseline gap-3">
                    <span aria-hidden className="h-[0.3125rem] w-[0.3125rem] flex-none -translate-y-[0.1875rem] rounded-full bg-[#a8d5cd]" />
                    {p}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-background/80">These hold on every film, from your first one.</p>
          <SendLink />
        </div>
      </div>
    </section>
  )
}
