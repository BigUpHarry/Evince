import Link from "next/link"
import { NAV_LINKS, LEGAL_LINKS, CONTACT } from "@/lib/site-nav"
import { FooterWordmark } from "./footer-wordmark"

/**
 * Site footer: links and contact up top, then "Evince" set large across the bottom on white. The dot of the "i"
 * bounces into place once per page load (Harry, 7 Dec 2026).
 */
export function Footer() {
  return (
    <footer className="overflow-hidden border-t border-border bg-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-8 pt-14 md:grid-cols-[1fr_auto_auto] md:gap-16">
          <p className="max-w-[18ch] font-serif text-[1.6rem] leading-tight text-foreground">
            Listing films from the photos <em className="font-light text-primary-deeper">you already have.</em>
          </p>
          <nav aria-label="Pages">
            <ul className="space-y-2.5 text-[0.95rem]">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="transition-colors hover:text-primary">{l.label}</Link>
                </li>
              ))}
            </ul>
          </nav>
          <ul className="space-y-2.5 text-[0.95rem]">
            <li><a href={`mailto:${CONTACT.email}`} className="transition-colors hover:text-primary">{CONTACT.email}</a></li>
            <li><a href={CONTACT.phoneHref} className="transition-colors hover:text-primary">{CONTACT.phone}</a></li>
            <li className="text-muted-foreground">
              <nav aria-label="Legal" className="inline">
                {LEGAL_LINKS.map((l, i) => (
                  <span key={l.href}>
                    {i ? " · " : ""}
                    <Link href={l.href} className="transition-colors hover:text-primary">{l.label}</Link>
                  </span>
                ))}
              </nav>
            </li>
          </ul>
        </div>
        <FooterWordmark animated className="mt-6 mb-4 text-[clamp(5.5rem,24vw,20rem)]" />
        <div className="flex flex-wrap justify-between gap-1.5 border-t border-border py-5 text-[0.8rem] text-muted-foreground">
          <span>Made in New Zealand. Serving New Zealand wide.</span>
          <span>© 2026 Evince</span>
        </div>
      </div>
    </footer>
  )
}
