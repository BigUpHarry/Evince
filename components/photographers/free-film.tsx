"use client"

import { ArrowRight, Check } from "lucide-react"
import { useToOrder } from "@/components/photographers/use-to-order"
import { PARTNER_SPOTS, spotsLeft } from "@/lib/partner-spots"
import { cn } from "@/lib/utils"

const BIG = [
  ["No", "minimums."],
  ["No", "contract."],
  ["Cancel", "any time."],
]

const OFFER = [
  "One film and its vertical reel, from a recent gallery, in your branding",
  "A one page sheet you can send your agents",
  "14 days to try it with them",
  "Show three agents, and we'll call you in a week to ask what they said",
]

const CLAUSES = [
  ["Your photos", "They're yours. You license them to us only to make the films you order."],
  ["Your branding only", "Every film carries your branding. Ours doesn't appear."],
  ["Your agents", "We never contact your agents. Your clients stay yours."],
  ["Payment", "We invoice you monthly for the films you ordered."],
  ["Deleting data", "We delete raw photos 90 days after delivery."],
]

/** The partner spots: an honest count from lib/partner-spots.ts, made hard to miss. */
function Spots() {
  const toOrder = useToOrder()
  const { total } = PARTNER_SPOTS
  const left = spotsLeft()
  const full = left === 0

  return (
    <div className="mt-16 grid gap-7 rounded-md border border-accent bg-accent/[0.08] px-6 py-8 md:grid-cols-[1.4fr_1fr] md:items-center md:gap-x-16 md:px-12 md:py-11">
      <div>
        <p className="font-serif text-[clamp(2.2rem,6vw,3.75rem)] leading-[1.04] font-[350] tracking-[-0.02em] text-background">
          {full ? (
            <>
              All {total} partner spots <em className="font-light text-accent">taken.</em>
            </>
          ) : (
            <>
              <span className="text-accent">{left}</span> of {total} partner spots <em className="font-light text-accent">left.</em>
            </>
          )}
        </p>
        <p className="mt-3.5 max-w-[46ch] text-background/85">
          {full
            ? "We've taken our five photography partners for this summer. Send us a gallery anyway and we'll tell you when a spot opens."
            : "We're taking five photography partners this summer, so every film gets made with care. The free film is for those five. When the spots are gone, the offer closes."}
        </p>
      </div>
      <ol aria-label={`${total - left} of ${total} partner spots taken`} className="grid grid-cols-[repeat(5,minmax(0,4rem))] gap-2.5">
        {Array.from({ length: total }, (_, i) => {
          const isTaken = i < total - left
          return (
            <li
              key={i}
              className={cn(
                "grid aspect-square place-items-center rounded-full border-[1.5px] border-accent",
                isTaken ? "bg-accent text-primary-deeper" : "animate-[spot-breathe_1.6s_cubic-bezier(.22,1,.36,1)_infinite_alternate] motion-reduce:animate-none",
              )}
              style={isTaken ? undefined : { animationDelay: `${(i - (total - left)) * 0.3}s` }}
            >
              <span className="sr-only">{isTaken ? "Taken" : "Open"}</span>
              {isTaken && <Check size="1.25rem" strokeWidth={2} aria-hidden />}
            </li>
          )
        })}
      </ol>
      <a
        href="#order"
        onClick={toOrder}
        className="group flex items-center justify-between gap-4 border-t border-accent/40 pt-5 font-serif text-[clamp(1.45rem,3vw,2.1rem)] leading-tight font-[350] text-background md:col-span-2"
      >
        <span>
          {full ? "Ask about the next spot." : "Claim a spot."} <em className="font-light text-accent">Send my gallery.</em>
        </span>
        <span
          aria-hidden
          className="grid h-12 w-12 flex-none place-items-center rounded-full border border-accent text-background transition duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-rotate-45 group-hover:bg-accent group-hover:text-ink group-focus-visible:-rotate-45 group-focus-visible:bg-accent group-focus-visible:text-ink motion-reduce:transition-none"
        >
          <ArrowRight size="1.125rem" strokeWidth={1.6} />
        </span>
      </a>
    </div>
  )
}

/** Your free film and the one page agreement (idea C, Harry 7 Dec 2026), on the page's deep teal band. */
export function FreeFilm() {
  return (
    <section id="free-film" className="scroll-mt-24 bg-primary-deeper py-20 text-background md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <h2 className="font-serif text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.04] font-[350] tracking-[-0.02em]">
          Try one film. <em className="font-light text-[#a8d5cd]">Read one page.</em>
        </h2>
        <p className="mt-4 max-w-[48ch] text-lg leading-relaxed text-background/85">
          Your first film is free. If you carry on, the whole agreement fits on a single page, and you can read it before you send anything.
        </p>

        <div className="mt-12 grid gap-12 md:grid-cols-[0.9fr_1.1fr] md:items-start md:gap-[4.5rem]">
          <div>
            <ul className="border-t border-background/20">
              {BIG.map(([a, b]) => (
                <li key={b} className="border-b border-background/20 py-[1.125rem] font-serif text-[clamp(1.6rem,3vw,2.3rem)] leading-[1.1] font-[350]">
                  {a} <em className="font-light text-[#a8d5cd]">{b}</em>
                </li>
              ))}
            </ul>
            <h3 className="mt-9 font-serif text-2xl leading-tight">Your free film</h3>
            <ul className="mt-3.5 grid gap-2 text-background/90">
              {OFFER.map((o) => (
                <li key={o} className="flex items-baseline gap-3">
                  <span aria-hidden className="h-[0.3125rem] w-[0.3125rem] flex-none -translate-y-[0.1875rem] rounded-full bg-[#a8d5cd]" />
                  {o}
                </li>
              ))}
            </ul>
          </div>

          <article aria-labelledby="agreement-h" className="rounded-[0.1875rem] bg-surface px-[1.375rem] pt-7 pb-[1.375rem] text-foreground shadow-[0_1.875rem_3.75rem_-1.875rem_rgba(0,0,0,.55)] md:px-11 md:pt-11 md:pb-8">
            <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-ink pb-3.5">
              <h3 id="agreement-h" className="font-serif text-[1.55rem] leading-tight">
                Partner agreement
              </h3>
              <span className="text-sm text-muted-foreground">One page. Five things.</span>
            </div>
            <ol>
              {CLAUSES.map(([b, s], i) => (
                <li key={b} className="grid grid-cols-[1.8rem_1fr] gap-x-2.5 gap-y-0.5 border-b border-ink/15 py-4">
                  <span aria-hidden className="row-span-2 font-serif text-xl leading-snug font-light text-primary-deeper italic">
                    {i + 1}.
                  </span>
                  <b className="font-serif text-xl leading-snug font-normal">{b}</b>
                  <span className="text-muted-foreground">{s}</span>
                </li>
              ))}
            </ol>
            <div aria-hidden className="mt-6 grid grid-cols-2 gap-5 text-[0.8rem] text-muted-foreground">
              <div className="border-t border-ink pt-1.5">Your studio</div>
              <div className="border-t border-ink pt-1.5">Evince</div>
            </div>
            <p className="mt-4 text-sm text-muted-foreground">A plain-words summary of the one page agreement.</p>
          </article>
        </div>

        <Spots />
      </div>
    </section>
  )
}
