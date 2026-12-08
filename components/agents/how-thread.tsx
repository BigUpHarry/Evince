"use client"

import Image from "next/image"
import { ArrowRight, FileText, Plus } from "lucide-react"
import { LogoMark } from "@/components/site/logo"
import { useOrderLink } from "@/components/agents/use-order-link"
import { CONTACT } from "@/lib/site-nav"
import { cn } from "@/lib/utils"

const QUESTIONS = [
  { q: "How fast is it?", a: "48 hours from when we have your photos." },
  { q: "What do I send?", a: "A listing link or a gallery link. Add the floor plan if you have it." },
  { q: "Does it change my property?", a: "No. Nothing in the home is changed. Staged rooms are labelled \"Virtually staged\" for as long as they're on screen." },
  { q: "What if I want a change?", a: "One revision round is included. Just reply with what you'd like changed." },
  { q: "Do I need a contract?", a: "No. You pay per film, by link, when it's delivered. No minimum." },
]

function Us({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={cn("flex items-end gap-2.5", className)}>
      <span aria-hidden className="mb-0.5 grid h-8 w-8 flex-none place-items-center rounded-full bg-surface">
        <LogoMark size={22} />
      </span>
      <div className="max-w-[34rem] rounded-[1.25rem] rounded-bl-md bg-surface px-4 py-3 leading-relaxed text-foreground shadow-[0_1px_0_rgba(26,26,26,.06)]">{children}</div>
    </div>
  )
}

function Tag({ step, children, right }: { step: number; children: React.ReactNode; right?: boolean }) {
  return (
    <p className={cn("mt-6 mb-2 text-sm font-medium text-primary-deeper", right && "text-right")}>
      <span className="sr-only">Step {step}: </span>
      {children}
    </p>
  )
}

/** How it works and the questions, as a message thread (idea C, Harry 7 Dec 2026). */
export function HowThread() {
  const goToOrder = useOrderLink()
  return (
    <section id="how-it-works" className="scroll-mt-24 bg-surface-seam py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-serif text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.04] font-[350] tracking-[-0.02em] text-foreground">
            How it works, <em className="font-light text-primary-deeper">in three messages.</em>
          </h2>
          <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-muted-foreground">
            This is the whole job from your side. Then tap any question underneath to see what we&apos;d tell you.
          </p>
          <ul className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-foreground/75">
            {["One link", "Checked by a person", "Live in 48 hours"].map((f, i) => (
              <li key={f} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden className="h-1 w-1 rounded-full bg-primary" />}
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-8 hidden lg:block">
            <a href="#order" onClick={(e) => goToOrder(e)} className="group inline-flex min-h-11 items-center gap-3.5 text-[1.05rem] font-medium text-foreground">
              Send my listing
              <span aria-hidden className="grid h-11 w-11 place-items-center rounded-full border border-ink transition duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-rotate-45 group-hover:bg-ink group-hover:text-background group-focus-visible:-rotate-45 group-focus-visible:bg-ink group-focus-visible:text-background motion-reduce:transition-none">
                <ArrowRight size="1.125rem" strokeWidth={1.6} />
              </span>
            </a>
            <p className="mt-2 text-[0.95rem] text-muted-foreground">{CONTACT.replyLine}</p>
          </div>
        </div>

        <div role="group" aria-label="How it works, as a message thread" className="rounded-[1.75rem] border border-ink/10 bg-background/60 p-4 sm:p-6">
          <p className="text-center text-xs text-muted-foreground">Monday</p>

          <Tag step={1} right>
            You send the link
          </Tag>
          <div className="flex justify-end">
            <div className="max-w-[30rem] rounded-[1.25rem] rounded-br-md bg-primary-deeper px-4 py-3 leading-relaxed text-white">
              Here&apos;s the new one. Floor plan&apos;s in the gallery too.
              <div aria-hidden className="mt-2.5 flex items-center gap-2.5 rounded-xl bg-white/10 p-1.5 pr-3 text-sm text-white/85">
                <span className="relative h-10 w-14 flex-none overflow-hidden rounded-lg">
                  <Image src="/images/films/bayleys-new-plymouth/still-1.jpg" alt="" fill sizes="(min-width: 1440px) 4vw, 56px" className="object-cover" />
                </span>
                trademe.co.nz/a/property/…
              </div>
            </div>
          </div>

          <Tag step={2}>We make it and check every shot</Tag>
          <Us>
            Got it. We&apos;ll make the film from your photos, and a person checks every shot before it comes to you. Nothing in the
            home is changed.
          </Us>

          <p className="mt-6 text-center text-xs text-muted-foreground">Within 48 hours</p>
          <Tag step={3}>You get the film, the reel and your captions</Tag>
          <Us>
            All done. Here&apos;s your film, the vertical reel and your captions. Pay by link whenever you&apos;re ready.
            <span aria-hidden className="mt-3 flex items-end gap-2">
              <span className="relative aspect-video w-[62%] overflow-hidden rounded-lg">
                <Image src="/images/films/bayleys-new-plymouth-poster.jpg" alt="" fill sizes="(min-width: 1440px) 17vw, 240px" className="object-cover" />
              </span>
              <span className="relative aspect-[9/16] w-[22%] overflow-hidden rounded-lg">
                <Image src="/images/films/22-wharf-road-reel-poster.jpg" alt="" fill sizes="(min-width: 1440px) 7vw, 90px" className="object-cover" />
              </span>
            </span>
            <span className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
              <FileText size="0.9375rem" aria-hidden /> Your captions
            </span>
          </Us>

          <div className="mt-8 border-t border-ink/10 pt-5">
            <p className="text-sm text-muted-foreground">Questions agents ask us</p>
            <div className="mt-3 grid gap-2.5">
              {QUESTIONS.map((x) => (
                <details key={x.q} className="group">
                  <summary className="ml-auto flex w-fit max-w-full cursor-pointer list-none items-center gap-3 rounded-[1.25rem] rounded-br-md border border-primary-deeper/30 bg-background px-4 py-2.5 text-foreground transition-colors hover:border-primary-deeper [&::-webkit-details-marker]:hidden">
                    {x.q}
                    <Plus size="1rem" aria-hidden className="text-primary-deeper transition-transform group-open:rotate-45" />
                  </summary>
                  <Us className="mt-2.5">{x.a}</Us>
                </details>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:hidden">
          <a href="#order" onClick={(e) => goToOrder(e)} className="group inline-flex min-h-11 items-center gap-3.5 text-[1.05rem] font-medium text-foreground">
            Send my listing
            <span aria-hidden className="grid h-11 w-11 place-items-center rounded-full border border-ink transition duration-500 group-hover:-rotate-45 group-hover:bg-ink group-hover:text-background">
              <ArrowRight size="1.125rem" strokeWidth={1.6} />
            </span>
          </a>
          <p className="mt-2 text-[0.95rem] text-muted-foreground">{CONTACT.replyLine}</p>
        </div>
      </div>
    </section>
  )
}
