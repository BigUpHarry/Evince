import type { Metadata } from "next"
import { LegalPage } from "@/components/site/legal-page"
import { CONTACT } from "@/lib/site-nav"

export const metadata: Metadata = { title: "Privacy Policy | Evince" }

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="25 September 2026">
      <p>
        Evince (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy. This policy explains what personal
        information we collect through evincevideos.co.nz, how we use it, and your rights under the New Zealand
        Privacy Act 2020.
      </p>
      <h2>What we collect</h2>
      <ul>
        <li>Details you give us in the Get a Quote form: your name, email, phone number, agency, property address, listing details, links to your photos or floor plans, and any notes.</li>
        <li>Anonymous usage data (pages visited, device type) collected by Vercel Analytics to help us improve the site. It does not use cookies to track you across other websites.</li>
        <li>A small session cookie that remembers whether you&rsquo;ve already seen one of our homepage animations. It contains no personal information and expires when you close your browser.</li>
      </ul>
      <h2>How we use it</h2>
      <p>
        We use your details only to respond to your enquiry, prepare quotes, deliver our services and keep in touch
        about your project. We don&rsquo;t sell your information or share it for marketing.
      </p>
      <h2>Who we share it with</h2>
      <p>
        Quote form submissions are delivered to us by Web3Forms, and the website is hosted by Vercel. These providers
        process information on our behalf and may store it outside New Zealand. We take reasonable steps to make sure
        they protect it appropriately.
      </p>
      <h2>Storage and security</h2>
      <p>
        We keep your information only as long as we need it for the purposes above or as required by law, and we
        take reasonable steps to keep it secure.
      </p>
      <h2>Your rights</h2>
      <p>
        You can ask to see the personal information we hold about you and ask us to correct it. Email us at{" "}
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>. If you&rsquo;re not happy with how we&rsquo;ve
        handled your information, you can contact the Office of the Privacy Commissioner at privacy.org.nz.
      </p>
      <h2>Changes</h2>
      <p>We may update this policy from time to time. The latest version will always be on this page.</p>
    </LegalPage>
  )
}
