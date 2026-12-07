import type { Metadata } from "next"
import { pageMeta } from "@/lib/page-meta"
import { LegalPage } from "@/components/site/legal-page"
import { CONTACT } from "@/lib/site-nav"

export const metadata: Metadata = pageMeta("/privacy", "Privacy | Evince", "What Evince collects, why, and who it is shared with.")

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy" updated="9 November 2026">
      <p>
        Evince (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy. This policy explains what personal
        information we collect through evincevideos.co.nz, how we use it, and your rights under the New Zealand Privacy
        Act 2020.
      </p>

      <h2>What we collect</h2>
      <ul>
        <li>
          From the agent order form: your name, your phone number or email, the listing or gallery link, and the film
          you picked.
        </li>
        <li>
          From the photographer form: your name, your email or phone number, your business name and a link to a recent
          gallery.
        </li>
        <li>
          Anonymous usage data (pages visited, device type) collected by Vercel Analytics to help us improve the site.
          It does not use cookies to track you across other websites.
        </li>
      </ul>

      <h2>How we use it</h2>
      <p>
        We use your details only to reply to you, make the films you order and keep in touch about them. We
        don&rsquo;t sell your information or share it for marketing. Only our team can see it.
      </p>

      <h2>Who processes it for us</h2>
      <p>
        Form submissions are delivered to us by Web3Forms, and the website is hosted by Vercel. To make your films,
        your photos are processed by third party tools, including AI video and image tools. Some of these providers
        are based overseas, so your information may be stored or processed outside New Zealand. We take reasonable
        steps to make sure they protect it appropriately.
      </p>

      <h2>How long we keep it</h2>
      <p>
        Raw photos are deleted 90 days after delivery. We keep other information only as long as we need it for the
        purposes above or as the law requires, and we take reasonable steps to keep it secure.
      </p>

      <h2>Your rights</h2>
      <p>
        You can ask to see the personal information we hold about you and ask us to correct it. Email us at{" "}
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>. If you&rsquo;re not happy with how we&rsquo;ve handled
        your information, you can contact the Office of the Privacy Commissioner at privacy.org.nz.
      </p>

      <h2>Changes</h2>
      <p>We may update this policy from time to time. The latest version will always be on this page.</p>
    </LegalPage>
  )
}
