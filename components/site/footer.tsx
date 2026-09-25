import Link from "next/link"
import { Mail, Linkedin } from "lucide-react"
import { NAV_LINKS, LEGAL_LINKS, CONTACT, QUOTE_HREF, QUOTE_LABEL } from "@/lib/site-nav"
import { LogoMark } from "./logo"

export function Footer() {
  const pageLinks = [...NAV_LINKS, { label: QUOTE_LABEL, href: QUOTE_HREF }]
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="flex items-center gap-2.5 font-serif text-2xl text-foreground">
            <LogoMark size={32} />
            Evince
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Cinematic property videos crafted from your listing photos.
          </p>
          <div className="mt-5 flex items-center gap-4">
            <a href={`mailto:${CONTACT.email}`} aria-label="Email us" className="text-muted-foreground transition-colors hover:text-primary">
              <Mail size={18} />
            </a>
            {CONTACT.linkedin && (
              <a href={CONTACT.linkedin} aria-label="Evince on LinkedIn" className="text-muted-foreground transition-colors hover:text-primary">
                <Linkedin size={18} />
              </a>
            )}
          </div>
        </div>
        <nav aria-label="Pages">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Pages</p>
          <ul className="space-y-2.5 text-sm">
            {pageLinks.map((l) => (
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
        <p className="mx-auto max-w-6xl text-sm text-muted-foreground">© 2026 Evince. All rights reserved.</p>
      </div>
    </footer>
  )
}
