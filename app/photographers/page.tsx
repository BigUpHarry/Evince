import type { Metadata } from "next"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { Section } from "@/components/site/section"
import { PageHero } from "@/components/site/page-hero"
import { ClickToPlayFilm } from "@/components/site/film"
import { StagingStrip } from "@/components/site/staging-strip"
import { NumberedSteps } from "@/components/site/numbered-steps"
import { QuestionList } from "@/components/site/question-list"
import { PartnerRequestForm } from "@/components/forms/partner-request-form"
import { FEATURED_FILM_ID, getProject } from "@/lib/projects"
import { GST_LINE } from "@/lib/pricing"

export const metadata: Metadata = {
  title: "Real Estate Video for Photographers | Evince",
  description:
    "Add property video to every shoot without filming it. White label listing films for NZ photographers.",
}

const QUESTIONS = [
  {
    q: "Will agents know it's Evince?",
    a: "No. Films carry your branding only, they're hosted on a neutral web address, and we never contact your agents.",
  },
  {
    q: "Whose photos are they?",
    a: "Yours. You license them to us only to make the films you order. We delete raw photos 90 days after delivery.",
  },
  { q: "What if an agent wants a change?", a: "Send it to us. One revision round is included." },
  { q: "How fast?", a: "48 hours from the gallery." },
  { q: "What do I need to do?", a: "Send a gallery link, or forward the gallery email. That's the whole order." },
]

function TextBlock({ children }: { children: React.ReactNode }) {
  return <div className="mx-auto max-w-2xl space-y-4 text-center text-lg leading-relaxed text-muted-foreground">{children}</div>
}

export default function PhotographersPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <PageHero
          title="Add video to every shoot. Without filming it."
          sub="We turn your delivered gallery into a listing film and vertical reel in your branding, in 48 hours. You sell it to your agents. We make it."
          ctaLabel="Get my free film"
          ctaHref="/photographers#order"
          note="1 free film from a recent shoot. For photography businesses. No contract, no minimum."
        />
        <Section className="pt-0 md:pt-0">
          <ClickToPlayFilm project={getProject(FEATURED_FILM_ID)} className="mx-auto max-w-4xl" />
          <div className="mt-12">
            <StagingStrip line="Staged rooms are always labelled Virtually staged." />
          </div>
        </Section>
        <NumberedSteps
          heading="How the partnership works"
          steps={[
            "You send us a gallery.",
            "We deliver the film and reel in your branding within 48 hours.",
            "You offer it to your agents at your price.",
            "We invoice you monthly.",
          ]}
          note="We never contact your agents. Your clients stay yours."
        />
        <Section heading="What it earns you" className="bg-surface-seam">
          <TextBlock>
            <p>
              Suggested resale: <span className="font-semibold text-foreground">$229 to $279 a film</span>, inside your
              bundle. You set the price. No time on site and no editing. We share your partner rate with your free film.
            </p>
            <p className="font-semibold text-foreground">{GST_LINE}</p>
          </TextBlock>
        </Section>
        <Section heading="Your free film">
          <TextBlock>
            <p>
              One film from a recent gallery, in your branding, plus a one page sheet you can send your agents. You have
              14 days to try it with them. Show it to three agents and we&apos;ll call you in a week to ask what they said.
            </p>
            <p className="font-semibold text-foreground">We&apos;re taking 5 partners this summer.</p>
          </TextBlock>
        </Section>
        <Section heading="Terms in plain words" className="bg-surface-seam">
          <TextBlock>
            <p>
              No minimums. No contract. Cancel any time. A one page agreement covers your photo licence, white
              labelling, no direct contact with your agents, payment terms and data deletion.
            </p>
          </TextBlock>
        </Section>
        <QuestionList heading="Questions" items={QUESTIONS} />
        <Section id="order" heading="Get your free film">
          <div className="mx-auto max-w-2xl">
            <PartnerRequestForm />
          </div>
        </Section>
      </main>
      <Footer />
    </div>
  )
}
