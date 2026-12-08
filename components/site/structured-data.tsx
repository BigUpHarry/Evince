import { CONTACT } from "@/lib/site-nav"
import { SITE_URL } from "@/lib/site"

/**
 * Who Evince is, in schema.org terms, so search engines and assistants read the facts the same way the page states them.
 * Organization, not LocalBusiness: Evince has no storefront address to publish (a service area business).
 * Only facts the site already states. No ratings or reviews until real ones exist.
 */
export function structuredData() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "Evince",
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/web-app-manifest-512x512.png`,
        description:
          "Listing films for New Zealand real estate, made from the photos a listing already has. Live in 48 hours. No shoot.",
        areaServed: { "@type": "Country", name: "New Zealand" },
        founder: [
          { "@type": "Person", name: "Harry Wood", sameAs: "https://www.linkedin.com/in/harry-wood-a959ab337/" },
          { "@type": "Person", name: "Andre Cronin-Nwofor", sameAs: "https://www.linkedin.com/in/andre-cronin-nwofor-71669a34b/" },
        ],
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer service",
          telephone: CONTACT.phoneHref.replace("tel:", ""),
          url: `${SITE_URL}/contact`,
          areaServed: "NZ",
          availableLanguage: "en",
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: "Evince",
        inLanguage: "en-NZ",
        publisher: { "@id": `${SITE_URL}/#organization` },
      },
    ],
  }
}

export function StructuredData() {
  // JSON.stringify output contains no "<" from our own constants, but escape it anyway so the script tag can't be closed early.
  const json = JSON.stringify(structuredData()).replace(/</g, "\\u003c")
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />
}
