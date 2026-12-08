"use client"

import Image from "next/image"
import { ArrowRight } from "lucide-react"
import { LoopVideo } from "@/components/site/loop-video"
import { useToOrder } from "@/components/photographers/use-to-order"
import { CONTACT } from "@/lib/site-nav"
import { WORK, WORK_REEL } from "@/lib/work"
import { cn } from "@/lib/utils"

const FILM = WORK.find((f) => f.slug === "22-wharf-road")!

/** Who hands what to whom. "You" is always the filled pill. */
function Route({ from, to, label }: { from: string; to: string; label: string }) {
  const pill = (who: string) => (
    <span
      className={cn(
        "rounded-full border px-2.5 py-0.5",
        who === "You" ? "border-primary-deeper bg-primary-deeper text-background" : "border-primary-deeper/35",
      )}
    >
      {who}
    </span>
  )
  return (
    <p aria-label={label} className="mt-4 inline-flex items-center gap-2 text-[0.85rem] font-medium text-primary-deeper">
      {pill(from)}
      <ArrowRight size="0.875rem" strokeWidth={1.8} aria-hidden />
      {pill(to)}
    </p>
  )
}

function Step({ n, title, em, body, route, children }: { n: number; title: string; em: string; body: string; route: React.ReactNode; children: React.ReactNode }) {
  return (
    <li className="grid gap-6 border-b border-ink/15 pt-8 pb-9 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:items-center md:gap-9">
      <div>
        <span aria-hidden className="mb-2 block font-serif text-primary">
          {n}
        </span>
        <h3 className="font-serif text-[clamp(1.5rem,2.4vw,1.95rem)] leading-[1.1] font-[350] text-foreground">
          {title} <em className="font-light text-primary-deeper">{em}</em>
        </h3>
        <p className="mt-2.5 max-w-[38ch] leading-relaxed text-muted-foreground">{body}</p>
        {route}
      </div>
      <div aria-hidden>{children}</div>
    </li>
  )
}

const FAN = [
  { src: "/images/films/22-wharf-road/still-3.jpg", cls: "left-0 top-10 -rotate-[8deg]" },
  { src: "/images/films/22-wharf-road/still-1.jpg", cls: "left-[22%] top-2 -rotate-[1.5deg] z-[1]" },
  { src: "/images/films/22-wharf-road/still-5.jpg", cls: "left-[44%] top-11 rotate-[7deg]" },
]

const EARN = [
  { b: "You set the price.", s: "Charge what suits your market and your agents." },
  { b: "It goes inside your bundle.", s: "Video on every shoot, without another booking." },
  { b: "No time on site. No editing.", s: "You shoot the stills you already shoot." },
  { b: "Your partner rate comes with your free film.", s: "See the work first, then the rate." },
]

/** How the partnership works (idea D, Harry 7 Dec 2026): one listing through four hand-offs, then what it earns you. */
export function PartnershipSteps() {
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
      <p className="mt-2 text-[0.95rem] text-muted-foreground">{CONTACT.replyLine}</p>
    </>
  )

  return (
    <section id="how-it-works" className="scroll-mt-24 bg-white py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.28fr)] lg:gap-16">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-serif text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.04] font-[350] tracking-[-0.02em] text-foreground">
            How the partnership <em className="font-light text-primary-deeper">works.</em>
          </h2>
          <p className="mt-4 max-w-[34ch] text-lg leading-relaxed text-muted-foreground">
            You keep shooting. We make the film. Your agents only ever see your name.
          </p>
          <ul className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-base text-foreground/75">
            {["No contract", "No minimum", "Cancel any time"].map((f, i) => (
              <li key={f} className="flex items-center gap-3">
                {i > 0 && <span aria-hidden className="h-1 w-1 rounded-full bg-primary" />}
                {f}
              </li>
            ))}
          </ul>
          <div className="mt-8 hidden lg:block">{cta}</div>
        </div>

        <div>
          <ol className="border-t border-ink">
            <Step
              n={1}
              title="You send us"
              em="a gallery."
              body="A link, or forward the gallery email you already send your agent. That's the whole order."
              route={<Route from="You" to="Evince" label="From you to Evince" />}
            >
              <div className="relative h-[11.875rem]">
                {FAN.map((f) => (
                  <figure key={f.src} className={cn("absolute m-0 aspect-[3/2] w-[56%] rounded-md bg-white p-1 shadow-[0_0.625rem_1.5rem_-0.75rem_rgba(26,26,26,.35)]", f.cls)}>
                    <span className="relative block h-full w-full overflow-hidden rounded-[0.1875rem]">
                      <Image src={f.src} alt="" fill sizes="(min-width: 1440px) 19vw, 260px" className="object-cover" />
                    </span>
                  </figure>
                ))}
                <span className="absolute right-0 bottom-0 z-[2] rounded-full border border-ink/15 bg-surface px-2.5 py-0.5 text-[0.8rem] text-muted-foreground">
                  Your delivered gallery
                </span>
              </div>
            </Step>

            <Step
              n={2}
              title="We deliver it in your branding"
              em="within 48 hours."
              body="The listing film and vertical reel, as files. Your branding, no sign of us. A person watches every film before it's sent."
              route={<Route from="Evince" to="You" label="From Evince to you" />}
            >
              <div className="grid grid-cols-[minmax(0,1fr)_27%] items-end gap-2.5">
                <div className="relative aspect-video overflow-hidden rounded-lg">
                  <LoopVideo src={FILM.src} poster={FILM.poster} sizes="(min-width: 1440px) 27vw, (min-width: 1024px) 380px, 70vw" />
                  <span className="absolute bottom-2 left-2 rounded-md bg-surface/95 px-2 py-1 font-serif text-xs text-foreground">Your Studio</span>
                </div>
                <div className="relative aspect-[9/16] overflow-hidden rounded-lg">
                  <LoopVideo src={WORK_REEL.src} poster={WORK_REEL.poster} sizes="(min-width: 1440px) 10vw, 140px" />
                  <span className="absolute inset-x-1.5 bottom-1.5 rounded-md bg-surface/95 px-1 py-0.5 text-center font-serif text-[0.625rem] text-foreground">
                    Your Studio
                  </span>
                </div>
              </div>
            </Step>

            <Step
              n={3}
              title="You offer it to your agents"
              em="at your price."
              body="On its own, or inside your bundle. It goes out from you, the same way your photos do."
              route={<Route from="You" to="Your agent" label="From you to your agent" />}
            >
              <div className="overflow-hidden rounded-xl border border-ink/15 bg-surface text-[0.9rem]">
                <div className="grid gap-0.5 border-b border-ink/15 px-4 py-3 text-[0.8rem] text-muted-foreground">
                  <span>
                    From <b className="font-medium text-foreground">Your Studio</b>
                  </span>
                  <span>
                    To <b className="font-medium text-foreground">your agent</b>
                  </span>
                  <span>
                    Re <b className="font-medium text-foreground">22 Wharf Road, photos and film</b>
                  </span>
                </div>
                <div className="px-4 pt-3.5 pb-4 leading-relaxed text-foreground">
                  Gallery, listing film and reel for Wharf Road are ready. Added to your package as usual.
                  <span className="mt-3 flex flex-wrap gap-1.5">
                    {["Gallery link", "Listing film", "Vertical reel"].map((a) => (
                      <span key={a} className="rounded-full border border-ink/15 bg-background px-2.5 py-0.5 text-[0.78rem] text-muted-foreground">
                        {a}
                      </span>
                    ))}
                  </span>
                </div>
              </div>
            </Step>

            <Step
              n={4}
              title="We invoice you"
              em="monthly."
              body="One invoice to your business for the month's films. Nothing goes to your agents."
              route={<Route from="Evince" to="You" label="From Evince to you" />}
            >
              <dl className="rounded-xl border border-ink/15 bg-surface px-4 py-1.5 text-[0.9rem]">
                {[
                  ["Invoice to", "Your Studio"],
                  ["For", "This month's films"],
                ].map(([k, v]) => (
                  <div key={k} className="flex justify-between gap-3 border-b border-ink/10 py-2.5">
                    <dt className="text-muted-foreground">{k}</dt>
                    <dd className="text-right">{v}</dd>
                  </div>
                ))}
                <div className="flex justify-between gap-3 py-2.5">
                  <dt className="text-muted-foreground">Sent to agents</dt>
                  <dd className="font-serif text-lg text-primary-deeper italic">Never</dd>
                </div>
              </dl>
            </Step>
          </ol>

          <div className="grid gap-4 border-b border-ink py-9 md:grid-cols-[minmax(0,1fr)_minmax(0,1.05fr)] md:items-center md:gap-9">
            <p className="font-serif text-[clamp(1.7rem,3.2vw,2.4rem)] leading-[1.1] font-light tracking-[-0.015em] text-foreground">
              We never contact your agents. <em className="text-primary-deeper">Your clients stay yours.</em>
            </p>
            <div>
              <p aria-label="Evince to your agents: never" className="relative inline-flex items-center gap-2 text-[0.85rem] font-medium text-muted-foreground">
                <span className="rounded-full border border-ink/15 px-2.5 py-0.5">Evince</span>
                <ArrowRight size="0.875rem" strokeWidth={1.8} aria-hidden />
                <span className="rounded-full border border-ink/15 px-2.5 py-0.5">Your agents</span>
                <span aria-hidden className="absolute inset-x-[-0.25rem] top-1/2 h-0.5 bg-ink" />
              </p>
              <p className="mt-2 text-[0.85rem] text-muted-foreground">The one hand-off that never happens. It&apos;s in the one page agreement.</p>
            </div>
          </div>

          <div className="mt-14">
            <h3 className="font-serif text-[clamp(1.5rem,2.6vw,2rem)] leading-tight font-[350] text-foreground">
              What it <em className="font-light text-primary-deeper">earns you.</em>
            </h3>
            <ul className="mt-4 border-t border-ink/15 md:grid md:grid-cols-2 md:gap-x-8">
              {EARN.map((e) => (
                <li key={e.b} className="grid gap-0.5 border-b border-ink/15 py-3.5">
                  <b className="font-medium text-foreground">{e.b}</b>
                  <span className="text-[0.95rem] text-muted-foreground">{e.s}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 lg:hidden">{cta}</div>
        </div>
      </div>
    </section>
  )
}
