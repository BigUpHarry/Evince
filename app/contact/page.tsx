import type { Metadata } from "next"
import { pageMeta } from "@/lib/page-meta"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { CONTACT } from "@/lib/site-nav"

export const metadata: Metadata = pageMeta("/contact", "Contact Evince | Listing Films NZ", "Talk to Evince about listing films and real estate video, New Zealand wide.")

const DOORS = [
  { href: "/agents", t: "I'm an agent", s: "Send a listing. Live in 48 hours." },
  { href: "/photographers", t: "I'm a photographer", s: "Your first film is free, in your branding." },
]

/** /contact (idea B, Harry 7 Dec 2026): the email as the headline, Harry's face, then the two doors on the teal band. */
export default function ContactPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <section className="pt-32 pb-20 md:pt-40 md:pb-28">
          <div className="mx-auto max-w-6xl px-6">
            <h1 className="font-serif text-[clamp(2rem,5vw,3.5rem)] leading-[1.04] font-[350] tracking-[-0.02em]">
              Talk to <em className="font-light text-primary-deeper">us.</em>
            </h1>
            <div className="mt-9">
              <a
                href={`mailto:${CONTACT.email}`}
                className="block font-serif text-[clamp(2rem,8.4vw,5.5rem)] leading-[1.02] font-[350] tracking-[-0.025em] break-words decoration-primary decoration-2 underline-offset-[0.625rem] hover:underline"
              >
                {CONTACT.email}
              </a>
              <a
                href={CONTACT.phoneHref}
                className="mt-2.5 inline-block font-serif text-[clamp(1.6rem,4vw,2.6rem)] leading-[1.1] font-[350] decoration-primary decoration-2 underline-offset-8 hover:underline"
              >
                {CONTACT.phone}
              </a>
            </div>
            <div className="mt-7 flex items-center gap-3.5">
              <span className="relative h-14 w-14 flex-none overflow-hidden rounded-full">
                <Image src="/images/founders/harry.jpg" alt="" fill sizes="(min-width: 1440px) 4vw, 56px" className="object-cover" />
              </span>
              <span className="text-muted-foreground">
                <span className="block font-serif text-lg leading-tight text-foreground">You&apos;ll talk to Harry.</span>
                {CONTACT.replyLine}
              </span>
            </div>
            <ul className="mt-6 flex flex-col gap-1 text-[1.05rem] text-foreground/75 sm:flex-row sm:items-center sm:gap-3">
              <li>{CONTACT.hours}</li>
              <li aria-hidden className="hidden h-1 w-1 rounded-full bg-primary sm:block" />
              <li>New Zealand wide</li>
            </ul>
          </div>
        </section>

        <section className="bg-primary-deeper py-20 text-background md:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="font-serif text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.04] font-[350] tracking-[-0.02em]">
              Here to <em className="font-light text-[#a8d5cd]">order?</em>
            </h2>
            <div className="mt-10 grid md:grid-cols-2">
              {DOORS.map((d, i) => (
                <Link
                  key={d.href}
                  href={d.href}
                  className={`group block border-t border-background/20 py-7 md:pr-10 ${i ? "md:border-l md:pl-10" : ""}`}
                >
                  <span className="flex items-center justify-between gap-4 font-serif text-[clamp(1.7rem,3.4vw,2.6rem)] leading-[1.1] font-[350]">
                    {d.t}
                    <span
                      aria-hidden
                      className="grid h-12 w-12 flex-none place-items-center rounded-full border border-background transition duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-rotate-45 group-hover:bg-background group-hover:text-ink group-focus-visible:-rotate-45 group-focus-visible:bg-background group-focus-visible:text-ink motion-reduce:transition-none"
                    >
                      <ArrowRight size="1.125rem" strokeWidth={1.6} />
                    </span>
                  </span>
                  <span className="mt-2 block text-background/80">{d.s}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
