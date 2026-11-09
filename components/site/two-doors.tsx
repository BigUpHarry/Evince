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
