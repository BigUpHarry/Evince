import type { Metadata } from "next"
import { pageMeta } from "@/lib/page-meta"
import { LegalPage } from "@/components/site/legal-page"
import { CONTACT } from "@/lib/site-nav"

export const metadata: Metadata = pageMeta("/terms", "Terms | Evince", "The terms for ordering listing films from Evince.")

export default function TermsPage() {
  return (
    <LegalPage title="Terms" updated="9 November 2026">
      <p>
        These terms apply to your use of evincevideos.co.nz and to the listing films Evince makes. By using the site or
        ordering a film, you agree to them.
      </p>

      <h2>How films are made</h2>
      <p>
        Films are made from your photos using AI video tools. A person checks every shot and watches every film before
        it is delivered.
      </p>

      <h2>What you get</h2>
      <ul>
        <li>Listing Film: a 60 to 90 second film, a vertical reel, your branding, captions and music.</li>
        <li>Staged Film: everything in the Listing Film, plus up to 4 empty rooms shown furnished.</li>
        <li>
          Campaign Pack: everything in the Staged Film, plus 4 reels across the sale, 3 short ad cuts and same day
          delivery.
        </li>
        <li>Every film includes 1 revision round. Further changes are by agreement.</li>
      </ul>

      <h2>Free film for photography businesses</h2>
      <p>
        We make one free film per photography business, from a recent shoot, in your branding. You have 14 days from
        delivery to try it with your agents before we talk about paid terms. Not available to real estate agents or
        agencies.
      </p>

      <h2>Accuracy promise</h2>
      <p>
        Nothing in the home is changed. Staged rooms are labelled &ldquo;Virtually staged&rdquo; for as long as they are
        on screen. If anything in a film is wrong, tell us and we will fix it within 12 hours or refund you.
      </p>

      <h2>Your photos</h2>
      <p>
        Whoever sends us photos confirms they are allowed to use them for marketing the listing, and that we may use
        them to make the films ordered. We use photos only for the films you order.
      </p>

      <h2>Payment</h2>
      <ul>
        <li>Agents pay by payment link when the film is delivered.</li>
        <li>Photography partners are invoiced monthly, on 7 day terms.</li>
        <li>Office packs are paid upfront.</li>
        <li>Prices include GST.</li>
      </ul>

      <h2>Your data</h2>
      <p>Raw photos are deleted 90 days after delivery.</p>

      <h2>Liability</h2>
      <p>
        To the extent permitted by law, including the Consumer Guarantees Act 1993 where it applies, our liability is
        limited to the amount you paid for the relevant film.
      </p>

      <h2>Governing law</h2>
      <p>These terms are governed by the laws of New Zealand.</p>

      <h2>Contact</h2>
      <p>
        Questions about these terms? Email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a> or call{" "}
        <a href={CONTACT.phoneHref}>{CONTACT.phone}</a>.
      </p>
    </LegalPage>
  )
}
