"use client"

import { Check } from "lucide-react"
import { PrimaryCta } from "@/components/site/buttons"
import { Section } from "@/components/site/section"
import { useScrollTo } from "@/components/site/use-scroll-to"
import { ADD_ONS_LINE, GST_LINE, OFFICE_PACK_LINE, TIERS, formatPrice, type TierId } from "@/lib/pricing"
import { cn } from "@/lib/utils"

/** The three agent tiers. Each button remembers its tier in the link and scrolls to the order form. */
export function PricingTiers() {
  const scrollTo = useScrollTo()

  function choose(e: React.MouseEvent<HTMLAnchorElement>, id: TierId) {
    e.preventDefault()
    // Next keeps useSearchParams in sync with the history API, so the form sees the new tier.
    window.history.replaceState(null, "", `/agents?tier=${id}#order`)
    scrollTo("order")
  }

  return (
    <Section id="pricing" heading="Films and prices">
      <div className="grid gap-6 md:grid-cols-3">
        {TIERS.map((tier) => (
          <div
            key={tier.id}
            data-tier={tier.id}
            className={cn(
              "relative flex flex-col rounded-3xl border bg-card p-8",
              tier.recommended ? "border-primary shadow-[0_24px_60px_-30px_rgba(57,153,142,.6)]" : "border-border",
            )}
          >
            {tier.recommended && (
              <span className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-white">
                Recommended
              </span>
            )}
            <h3 className="font-serif text-2xl text-foreground">{tier.name}</h3>
            <p className="mt-2 font-serif text-4xl text-foreground">{formatPrice(tier.price)}</p>
            <p className="mt-3 text-sm text-muted-foreground">{tier.whoFor}</p>
            <ul className="mt-6 flex-1 space-y-2.5 text-sm">
              {tier.includes.map((item) => (
                <li key={item} className="flex gap-2.5 text-foreground">
                  <Check size={16} className="mt-0.5 shrink-0 text-primary" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <PrimaryCta
              label="Get my first film"
              href={`/agents?tier=${tier.id}#order`}
              onClick={(e) => choose(e, tier.id)}
              className="mt-8 w-full"
            />
          </div>
        ))}
      </div>
      <div className="mt-10 space-y-2 text-center text-muted-foreground">
        <p>{ADD_ONS_LINE}</p>
        <p>{OFFICE_PACK_LINE}</p>
        <p className="font-semibold text-foreground">{GST_LINE}</p>
      </div>
    </Section>
  )
}
