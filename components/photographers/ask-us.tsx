"use client"

import Image from "next/image"
import { ArrowRight, Plus } from "lucide-react"
import { useToOrder } from "@/components/photographers/use-to-order"
import { CONTACT } from "@/lib/site-nav"
import { cn } from "@/lib/utils"

type Who = "Harry" | "Andre"
const PHOTO: Record<Who, string> = { Harry: "/images/founders/harry.jpg", Andre: "/images/founders/andre.jpg" }

const QUESTIONS: { q: string; a: { who: Who; text: React.ReactNode }[] }[] = [
  { q: "Will my agents know it's Evince?", a: [{ who: "Harry", text: "No. Films carry your branding only, and we never contact your agents. Your clients stay yours." }] },
  {
    q: "Whose photos are they?",
    a: [
      { who: "Harry", text: "Yours. You license them to us only to make the films you order." },
      { who: "Andre", text: "And we delete the raw photos 90 days after delivery." },
    ],
  },
  { q: "What if an agent wants a change?", a: [{ who: "Harry", text: "Send it to us. One revision round is included." }] },
  { q: "How fast?", a: [{ who: "Harry", text: "48 hours from the gallery. The film and the reel arrive together." }] },
  { q: "What do I need to do?", a: [{ who: "Harry", text: "Send a gallery link, or forward the gallery email. That's the whole order." }] },
  {
    q: "Is it good enough to put my name on?",
    a: [
      {
        who: "Andre",
        text: (
          <>
            Nothing in the home is changed. Staged rooms carry a{" "}
            <span className="rounded-full bg-ink/80 px-2 py-px align-[1px] text-[0.78rem] text-background">Virtually staged</span> label for as
            long as they&apos;re on screen.
          </>
        ),
      },
      { who: "Harry", text: "And a person watches every film before it's sent. Your first one is free, so you can judge for yourself." },
    ],
  },
]

function Avatar({ who, size }: { who: Who; size: number }) {
  return (
    <span className="relative flex-none overflow-hidden rounded-full" style={{ width: `${size / 16}rem`, height: `${size / 16}rem` }}>
      <Image src={PHOTO[who]} alt="" fill sizes={`(min-width: 1440px) ${Math.ceil(size / 14.4)}vw, ${size}px`} className="object-cover" />
    </span>
  )
}

function Reply({ who, children }: { who: Who; children: React.ReactNode }) {
  return (
    <div className="mt-2.5 flex items-end gap-2.5">
      <Avatar who={who} size={34} />
      <div className="max-w-[34rem] rounded-[1.25rem] rounded-bl-md bg-surface px-4 py-3 leading-relaxed text-foreground shadow-[0_1px_0_rgba(26,26,26,.06)]">
        <span className="mb-0.5 block text-[0.8rem] font-medium text-primary-deeper">{who}</span>
        {children}
      </div>
    </div>
  )
}

/** Questions, answered by the two of us (idea C, Harry 7 Dec 2026). */
export function AskUs() {
  const toOrder = useToOrder()
  const cta = (
    <>
      <a href="#order" onClick={toOrder} className="group inline-flex min-h-11 items-center gap-3.5 text-[1.05rem] font-medium text-foreground">
        Send my gallery
        <span
          aria-hidden
          className="grid h-11 w-11 place-items-center rounded-full border border-ink transition duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-rotate-45 group-hover:bg-ink group-hover:text-background group-focus-visible:-rotate-45 group-focus-visible:bg-ink group-focus-visible:text-background motion-reduce:transition-none"
        >
          <ArrowRight size="1.125rem" strokeWidth={1.6} />
        </span>
      </a>
      <p className="mt-2 text-[0.95rem] text-muted-foreground">
        {CONTACT.replyLine} Or email us:{" "}
        <a href={`mailto:${CONTACT.email}`} className="text-foreground underline decoration-primary underline-offset-4">
          {CONTACT.email}
        </a>
      </p>
    </>
  )

  return (
    <section id="questions" className="scroll-mt-24 py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-serif text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.04] font-[350] tracking-[-0.02em] text-foreground">
            Questions? <em className="font-light text-primary-deeper">Ask the two of us.</em>
          </h2>
          <p className="mt-4 max-w-[40ch] text-lg leading-relaxed text-muted-foreground">
            Evince is two people. Tap a question and you&apos;ll see what we&apos;d tell you on the phone.
          </p>
          <div className="mt-8 grid gap-4">
            {[
              { who: "Harry" as const, role: "Co-founder" },
              { who: "Andre" as const, role: "Co-founder" },
            ].map((p) => (
              <div key={p.who} className="flex items-center gap-3.5">
                <Avatar who={p.who} size={56} />
                <div>
                  <b className="block font-serif text-lg font-normal text-foreground">{p.who}</b>
                  <span className="text-[0.95rem] text-muted-foreground">{p.role}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 hidden lg:block">{cta}</div>
        </div>

        <div role="group" aria-label="Questions photographers ask, as a message thread" className="rounded-[1.75rem] border border-ink/10 bg-background/60 p-4 sm:p-6">
          <p className="text-center text-xs text-muted-foreground">Questions photographers ask us</p>
          <div className="mt-2">
            {QUESTIONS.map((x, i) => (
              <details key={x.q} open={i === 0} className="group mt-4">
                <summary
                  className={cn(
                    "ml-auto flex w-fit max-w-[94%] cursor-pointer list-none items-center gap-3 rounded-[1.25rem] rounded-br-md border px-4 py-2.5 leading-snug transition-colors sm:max-w-[88%] [&::-webkit-details-marker]:hidden",
                    "border-primary-deeper/30 bg-background text-foreground hover:border-primary-deeper",
                    "group-open:border-primary-deeper group-open:bg-primary-deeper group-open:text-white",
                  )}
                >
                  {x.q}
                  <Plus size="1rem" aria-hidden className="flex-none transition-transform group-open:rotate-45" />
                </summary>
                {x.a.map((r, j) => (
                  <Reply key={j} who={r.who}>
                    {r.text}
                  </Reply>
                ))}
              </details>
            ))}
          </div>

          <div className="mt-7 border-t border-ink/10 pt-4">
            <p className="text-sm text-muted-foreground">On every film</p>
            <ul className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.95rem] text-foreground/75">
              {["Nothing in the home is changed", "Staged rooms labelled", "A person watches every film"].map((f, i) => (
                <li key={f} className="flex items-center gap-3">
                  {i > 0 && <span aria-hidden className="h-1 w-1 rounded-full bg-primary" />}
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="lg:hidden">{cta}</div>
      </div>
    </section>
  )
}
