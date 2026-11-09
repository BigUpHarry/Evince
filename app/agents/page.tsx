import { Suspense } from "react"
import type { Metadata } from "next"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { Section } from "@/components/site/section"
import { PageHero } from "@/components/site/page-hero"
import { ClickToPlayFilm } from "@/components/site/film"
import { StagingStrip } from "@/components/site/staging-strip"
import { NumberedSteps } from "@/components/site/numbered-steps"
import { QuestionList } from "@/components/site/question-list"
import { PricingTiers } from "@/components/agents/pricing-tiers"
import { Promises } from "@/components/agents/promises"
import { AgentOrderForm, AgentOrderFormFromUrl } from "@/components/forms/agent-order-form"
import { FEATURED_FILM_ID, getProject } from "@/lib/projects"

export const metadata: Metadata = {
  title: "Listing Films for Agents | Evince",
  description: "A listing film and vertical reel for every listing, from photos you already have. From $249.",
}

const QUESTIONS = [
  { q: "How fast?", a: "48 hours from when we have your photos. Same day is +$99." },
  { q: "What do I send?", a: "A listing link or gallery link. Add the floor plan if you have it." },
  { q: "Does it change my property?", a: "No. Nothing in the home is changed. Staged rooms are labelled." },
  { q: "What if I want a change?", a: "One revision round is included." },
  { q: "Do I need a contract?", a: "No. You pay per film, by link, when it's delivered." },
]

export default function AgentsPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <PageHero
          title="A listing film from the photos you already have."
          sub="A landscape film and a vertical reel for Instagram and TikTok. Live in 48 hours. No shoot, and nothing extra for you to organise."
          ctaLabel="Get my first film"
          ctaHref="/agents#order"
          note="Pay when it's delivered. No contract, no minimum."
        />
        <Section className="pt-0 md:pt-0">
          <ClickToPlayFilm project={getProject(FEATURED_FILM_ID)} className="mx-auto max-w-4xl" />
        </Section>
        <Section className="pt-0 md:pt-0">
          <StagingStrip
            line="Empty room? We can show it furnished. Staged rooms are always labelled Virtually staged."
            link={{ href: "#pricing", label: "See the Staged Film" }}
          />
        </Section>
        <PricingTiers />
        <Promises />
        <NumberedSteps
          heading="How it works"
          steps={[
            "Send the listing or gallery link.",
            "We make the film and check every shot.",
            "You get the film, the reel and your captions.",
          ]}
        />
        <QuestionList heading="Questions" items={QUESTIONS} />
        <Section id="order" heading="Get your first film">
          <div className="mx-auto max-w-2xl">
            <Suspense fallback={<AgentOrderForm tier={null} />}>
              <AgentOrderFormFromUrl />
            </Suspense>
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  )
}
