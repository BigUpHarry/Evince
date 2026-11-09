import type { Metadata } from "next"
import Link from "next/link"
import { Mail, Phone } from "lucide-react"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { DoorButtons } from "@/components/site/two-doors"
import { CONTACT } from "@/lib/site-nav"

export const metadata: Metadata = {
  title: "Contact Evince | Listing Films NZ",
  description: "Talk to Evince about listing films and real estate video, New Zealand wide.",
}

export default function ContactPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main className="px-6 pt-36 pb-24 md:pt-44">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="font-serif text-4xl text-balance md:text-6xl">Contact us</h1>
          <div className="mt-8 space-y-2 text-lg leading-relaxed text-muted-foreground">
            <p>
              Ordering a film? Go to{" "}
              <Link href="/agents" className="font-semibold text-primary hover:underline">For Agents</Link>.
            </p>
            <p>
              Partnering as a photographer? Go to{" "}
              <Link href="/photographers" className="font-semibold text-primary hover:underline">For Photographers</Link>.
            </p>
            <p>Anything else:</p>
          </div>
          <ul className="mx-auto mt-6 max-w-md space-y-3 rounded-3xl border border-border bg-card p-8 text-left">
            <li>
              <a href={`mailto:${CONTACT.email}`} className="inline-flex items-center gap-3 font-semibold text-foreground hover:text-primary">
                <Mail size={18} className="text-primary" aria-hidden />
                {CONTACT.email}
              </a>
            </li>
            <li>
              <a href={CONTACT.phoneHref} className="inline-flex items-center gap-3 font-semibold text-foreground hover:text-primary">
                <Phone size={18} className="text-primary" aria-hidden />
                {CONTACT.phone} (Harry)
              </a>
            </li>
            <li className="pt-2 text-sm text-muted-foreground">
              {CONTACT.replyLine} Business hours are {CONTACT.hours}.
            </li>
          </ul>
          <DoorButtons className="mt-12" />
        </div>
      </main>
      <Footer />
    </div>
  )
}
