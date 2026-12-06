import Link from "next/link"
import { Mail, Linkedin, Phone } from "lucide-react"
import { NAV_LINKS, LEGAL_LINKS, CONTACT } from "@/lib/site-nav"
import { LogoMark } from "./logo"

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="flex items-center gap-2.5 font-wordmark text-2xl text-foreground">
            <LogoMark size={32} />
            Evince
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Listing films from the photos you already have.
          </p>
          <ul className="mt-5 space-y-2.5 text-sm">
            <li>
              <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary">
                <Mail size={16} aria-hidden />
                {CONTACT.email}
              </a>
            </li>
            <li>
              <a href={CONTACT.phoneHref} className="inline-flex items-center gap-2 text-muted-foreground transition-colors hover:text-primary">
                <Phone size={16} aria-hidden />
                {CONTACT.phone}
              </a>
            </li>
            {CONTACT.linkedin && (
              <li>
                <a href={CONTACT.linkedin} aria-label="Evince on LinkedIn" className="text-muted-foreground transition-colors hover:text-primary">
                  <Linkedin size={16} />
                </a>
              </li>
            )}
          </ul>
        </div>
        <nav aria-label="Pages">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Pages</p>
          <ul className="space-y-2.5 text-sm">
            {NAV_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted-foreground transition-colors hover:text-primary">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Legal">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Legal</p>
          <ul className="space-y-2.5 text-sm">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted-foreground transition-colors hover:text-primary">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-border px-6 py-6">
        <div className="mx-auto flex max-w-6xl flex-col gap-1 text-sm text-muted-foreground md:flex-row md:justify-between">
          <p>Made in New Zealand. Serving New Zealand wide.</p>
          <p>© 2026 Evince.</p>
        </div>
      </div>
    </footer>
  )
}
