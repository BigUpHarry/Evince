import type { Metadata } from "next"
import { LegalPage } from "@/components/site/legal-page"
import { CONTACT } from "@/lib/site-nav"

export const metadata: Metadata = { title: "Terms & Conditions | Evince" }

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" updated="25 September 2026">
      <p>
        These terms apply to your use of evincevideos.co.nz and to the property video services provided by Evince.
        By using the site or engaging our services, you agree to them.
      </p>
      <h2>Our services</h2>
      <p>
        Evince creates cinematic property videos, visual enhancements and social media cuts from listing photos and
        floor plans you supply. The scope, price and timeline for each job are confirmed in writing before we start.
      </p>
      <h2>Your materials</h2>
      <p>
        You confirm that you own, or have permission to use, the photos, floor plans and other materials you send us,
        and that we may use them to create your deliverables.
      </p>
      <h2>Deliverables and use</h2>
      <p>
        Once paid for, you may use the delivered videos and images to market the property on listing sites, social
        media, advertising and your own channels. Unless you ask us not to, we may show your deliverables in our
        portfolio and marketing.
      </p>
      <h2>Payment</h2>
      <p>Payment terms are set out in your quote. Deliverables are released once payment has been received.</p>
      <h2>Revisions</h2>
      <p>Each quote includes the number of revision rounds agreed. Additional changes may be charged separately.</p>
      <h2>Liability</h2>
      <p>
        We take care to deliver high-quality work but provide the website &ldquo;as is&rdquo;. To the extent permitted
        by law, including the Consumer Guarantees Act 1993 where it applies, our liability is limited to the amount
        you paid for the relevant service.
      </p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of New Zealand.</p>
      <h2>Contact</h2>
      <p>
        Questions about these terms? Email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
      </p>
    </LegalPage>
  )
}
