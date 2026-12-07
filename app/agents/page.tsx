import { Suspense } from "react"
import type { Metadata } from "next"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { AgentsHero } from "@/components/agents/agents-hero"
import { WhatYouGet } from "@/components/agents/what-you-get"
import { FilmChooser } from "@/components/agents/film-chooser"
import { PromiseProof, PromiseRows } from "@/components/agents/promises"
import { HowThread } from "@/components/agents/how-thread"
import { AgentOrderSteps, AgentOrderStepsFromUrl } from "@/components/forms/agent-order-steps"

export const metadata: Metadata = {
  title: "Listing Films for Agents | Evince",
  description: "A listing film and vertical reel for every listing, from photos you already have. Live in 48 hours. No shoot.",
}

// Harry is choosing between two promises designs: ?promise=c shows idea C, otherwise idea B. Remove once he picks.
export default async function AgentsPage({ searchParams }: { searchParams: Promise<{ promise?: string }> }) {
  const { promise } = await searchParams
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <AgentsHero />
        <WhatYouGet />
        <FilmChooser />
        {promise === "c" ? <PromiseProof /> : <PromiseRows />}
        <HowThread />
        <section id="order" className="scroll-mt-24 py-20 md:py-28">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="font-serif text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.04] font-[350] tracking-[-0.02em] text-foreground">
              Three quick <em className="font-light text-primary-deeper">questions.</em>
            </h2>
            <p className="mt-4 mb-8 text-lg text-muted-foreground">That&apos;s all we need to make your film.</p>
            <Suspense fallback={<AgentOrderSteps tier={null} extras="" />}>
              <AgentOrderStepsFromUrl />
            </Suspense>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
