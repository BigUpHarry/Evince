import type { Metadata } from "next"
import { pageMeta } from "@/lib/page-meta"
import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { CONTACT } from "@/lib/site-nav"
import { cn } from "@/lib/utils"

export const metadata: Metadata = pageMeta("/about", "About Evince | Real Estate Film Makers NZ", "Meet the two founders behind Evince listing films.")

const FOUNDERS = [
  { name: "Harry Wood", photo: "/images/founders/harry.jpg", linkedin: "https://www.linkedin.com/in/harry-wood-a959ab337/" },
  { name: "Andre Cronin-Nwofor", photo: "/images/founders/andre.jpg", linkedin: "https://www.linkedin.com/in/andre-cronin-nwofor-71669a34b/" },
]

// The plan's "Why Evince exists" words (docs/WEBSITE-PLAN.md), as a note from the two of us.
const LETTER = [
  "Evince is a small team based in Auckland, making listing films for agents and photographers across New Zealand.",
  "Most listings never get a video. A shoot costs time and money that many listings can't justify.",
  "So we turn the photos a listing already has into a film that shows how the home feels to move through, with no film crew.",
  "Nothing in the home is changed, and a person watches every film before it goes out.",
]

const PROMISES = [
  { t: "Nothing in the home", em: "is changed.", s: "The film shows the home as it is." },
  { t: "A person watches", em: "every film.", s: "Before it's sent to you." },
  { t: "Staged rooms are", em: "always labelled.", s: "\"Virtually staged\", for as long as they're on screen." },
]

const h2 = "font-serif text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.04] font-[350] tracking-[-0.02em]"
const rowTitle = "font-serif text-[clamp(1.45rem,2.6vw,2.1rem)] leading-tight font-[350] tracking-[-0.015em]"
const ring =
  "grid h-11 w-11 flex-none place-items-center rounded-full border transition duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-rotate-45 group-focus-visible:-rotate-45 motion-reduce:transition-none"

/** /about (idea C, Harry 7 Dec 2026): a short signed note from the founders, the promises, photographers on teal, talk to us. */
export default function AboutPage() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <section className="pt-32 pb-20 md:pt-40 md:pb-28">
          <div className="mx-auto max-w-6xl px-6">
            <h1 className="font-serif text-[clamp(2.6rem,10vw,5.25rem)] leading-[1] font-[350] tracking-[-0.02em]">
              <span className="block">Who makes</span>{" "}
              <em className="block pb-[0.06em] font-light text-primary-deeper">your films.</em>
            </h1>

            <div className="mt-12 grid gap-10 lg:grid-cols-[17.5rem_1fr] lg:gap-20">
              <ul className="flex flex-wrap gap-x-8 gap-y-4 lg:sticky lg:top-28 lg:flex-col lg:self-start">
                {FOUNDERS.map((f) => (
                  <li key={f.name} className="flex items-center gap-3.5">
                    <span className="relative h-[4.5rem] w-[4.5rem] flex-none overflow-hidden rounded-full">
                      <Image src={f.photo} alt={f.name} fill priority sizes="(min-width: 1440px) 5vw, 72px" className="object-cover" />
                    </span>
                    <span>
                      <span className="block font-serif text-xl leading-tight">{f.name}</span>
                      <span className="block text-[0.95rem] text-muted-foreground">Co-founder</span>
                      <a
                        href={f.linkedin}
                        rel="me noopener"
                        target="_blank"
                        aria-label={`${f.name} on LinkedIn`}
                        className="inline-flex min-h-7 items-center gap-1.5 text-sm font-medium text-primary-deeper underline decoration-primary-deeper/35 underline-offset-4 hover:decoration-primary-deeper"
                      >
                        LinkedIn
                      </a>
                    </span>
                  </li>
                ))}
              </ul>

              <div>
                {LETTER.map((p) => (
                  <p key={p} className="mb-[1.375rem] max-w-[34ch] font-serif text-[clamp(1.35rem,2.2vw,1.75rem)] leading-[1.45] font-[350]">
                    {p}
                  </p>
                ))}
                <p className="mt-2 font-serif text-[2rem] leading-none font-light text-primary-deeper italic">Harry &amp; Andre</p>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-white py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className={h2}>
              What we <em className="font-light text-primary-deeper">promise.</em>
            </h2>
            <ul className="mt-10 grid border-t border-ink/15 md:grid-cols-3">
              {PROMISES.map((p, i) => (
                <li key={p.s} className={cn("border-b border-ink/15 py-6 md:border-b-0 md:pr-7", i > 0 && "md:border-l md:pl-7")}>
                  <span className="block font-serif text-[clamp(1.4rem,2.2vw,1.8rem)] leading-[1.15] font-[350]">
                    {p.t} <em className="font-light text-primary-deeper">{p.em}</em>
                  </span>
                  <span className="mt-2 block text-muted-foreground">{p.s}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-primary-deeper py-20 text-background md:py-28">
          <div className="mx-auto grid max-w-6xl gap-9 px-6 md:grid-cols-[0.9fr_1.1fr] md:items-start md:gap-[4.5rem]">
            <h2 className={h2}>
              For <em className="font-light text-[#a8d5cd]">photographers.</em>
            </h2>
            <div className="border-t border-background/20">
              <p className={cn(rowTitle, "border-b border-background/20 py-5")}>
                We never contact <em className="font-light text-[#a8d5cd]">your agents.</em>
              </p>
              <p className={cn(rowTitle, "border-b border-background/20 py-5")}>
                Your photos are used only <em className="font-light text-[#a8d5cd]">for the films you order.</em>
              </p>
              <Link
                href="/photographers"
                className="group flex items-center justify-between gap-6 border-b border-background/20 py-5 transition-[padding] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:pl-3 focus-visible:pl-3 motion-reduce:transition-none"
              >
                <span className={rowTitle}>How the partnership works</span>
                <span
                  aria-hidden
                  className={cn(ring, "border-background group-hover:bg-background group-hover:text-ink group-focus-visible:bg-background group-focus-visible:text-ink")}
                >
                  <ArrowRight size="1.125rem" strokeWidth={1.6} />
                </span>
              </Link>
            </div>
          </div>
        </section>

        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className={h2}>
              Talk to <em className="font-light text-primary-deeper">us.</em>
            </h2>
            <ul className="mt-6 flex flex-col items-start gap-y-2 text-[1.25rem] sm:flex-row sm:items-center sm:gap-x-3">
              <li>
                <a href={`mailto:${CONTACT.email}`} className="underline decoration-primary underline-offset-[0.375rem] hover:decoration-2">
                  {CONTACT.email}
                </a>
              </li>
              <li aria-hidden className="hidden h-1 w-1 rounded-full bg-primary sm:block" />
              <li>
                <a href={CONTACT.phoneHref} className="underline decoration-primary underline-offset-[0.375rem] hover:decoration-2">
                  {CONTACT.phone}
                </a>
              </li>
            </ul>
            <p className="mt-4 text-lg text-muted-foreground">{CONTACT.replyLine}</p>
            <Link href="/#doors" className="group mt-6 inline-flex min-h-11 items-center gap-3.5 text-[1.05rem] font-medium">
              Pick your path
              <span
                aria-hidden
                className={cn(ring, "border-ink group-hover:bg-ink group-hover:text-background group-focus-visible:bg-ink group-focus-visible:text-background")}
              >
                <ArrowRight size="1.125rem" strokeWidth={1.6} />
              </span>
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
