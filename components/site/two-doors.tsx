import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { PrimaryCta, SecondaryButton } from "@/components/site/buttons"
import { Section } from "@/components/site/section"
import { cn } from "@/lib/utils"

/** The two doors as buttons: agents and photographers. */
export function DoorButtons({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-col items-center justify-center gap-4 sm:flex-row", className)}>
      <PrimaryCta size="lg" label="I'm an agent" href="/agents" />
      <PrimaryCta size="lg" label="I'm a photographer" href="/photographers" />
    </div>
  )
}

const DOOR_ROWS = [
  { title: "For photographers", line: "Add video to every shoot. Without filming it.", href: "/photographers" },
  { title: "For agents", line: "A film for every listing that doesn't get one.", href: "/agents" },
]

/** The two doors as large ruled rows (hero). Photographers come first. */
export function DoorRows({ className }: { className?: string }) {
  return (
    <nav aria-label="Choose your path" className={cn("border-t border-ink/15", className)}>
      {DOOR_ROWS.map((d) => (
        <Link
          key={d.href}
          href={d.href}
          className="group grid grid-cols-[1fr_auto] items-center gap-x-6 gap-y-1 border-b border-ink/15 py-5 transition-[padding] duration-500 ease-[cubic-bezier(.22,1,.36,1)] hover:pl-3 focus-visible:pl-3 motion-reduce:transition-none"
        >
          <span className="font-serif text-[1.75rem] leading-tight text-foreground md:text-[2.5rem]">{d.title}</span>
          <span className="col-start-1 text-[0.95rem] text-muted-foreground">{d.line}</span>
          <span
            aria-hidden
            className="col-start-2 row-span-2 row-start-1 grid h-12 w-12 place-items-center rounded-full border border-ink text-ink transition duration-500 ease-[cubic-bezier(.22,1,.36,1)] group-hover:-rotate-45 group-hover:bg-ink group-hover:text-background group-focus-visible:-rotate-45 group-focus-visible:bg-ink group-focus-visible:text-background motion-reduce:transition-none"
          >
            <ArrowRight size="1.125rem" strokeWidth={1.6} />
          </span>
        </Link>
      ))}
    </nav>
  )
}

const DOORS = [
  {
    title: "For agents",
    body: "A film for every listing that doesn't get one. A landscape film and a vertical reel, made from your listing photos.",
    label: "See films and prices",
    href: "/agents",
  },
  {
    title: "For photographers",
    body: "Add video to every shoot. Without filming it. Films in your branding that you sell to your agents.",
    label: "Become a partner",
    href: "/photographers",
  },
]

/** The two doors as cards. "Pick your path" links scroll here. */
export function TwoDoors() {
  return (
    <Section id="doors" heading="Pick your path">
      <div className="grid gap-6 md:grid-cols-2">
        {DOORS.map((d) => (
          <div key={d.href} className="flex flex-col rounded-3xl border border-border bg-card p-8 md:p-10">
            <h3 className="font-serif text-2xl text-foreground md:text-3xl">{d.title}</h3>
            <p className="mt-4 flex-1 leading-relaxed text-muted-foreground">{d.body}</p>
            <SecondaryButton href={d.href} className="mt-8 self-start">
              {d.label}
            </SecondaryButton>
          </div>
        ))}
      </div>
    </Section>
  )
}
