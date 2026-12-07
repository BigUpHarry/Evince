import { cn } from "@/lib/utils"

/** A padded page section with an optional eyebrow and serif heading. */
export function Section({
  id,
  eyebrow,
  heading,
  className,
  children,
}: {
  id?: string
  eyebrow?: string
  heading?: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <section id={id} className={cn("scroll-mt-24 py-20 md:py-28", className)}>
      {/* Padding inside the width limit, like the header, so content lines up with the logo. */}
      <div className="mx-auto max-w-6xl px-6">
        {(eyebrow || heading) && (
          <div className="mx-auto mb-10 max-w-3xl text-center md:mb-14">
            {eyebrow && (
              <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
            )}
            {heading && <h2 className="font-serif text-3xl text-balance text-foreground md:text-5xl">{heading}</h2>}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
