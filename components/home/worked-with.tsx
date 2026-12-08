import Image from "next/image"
import { AGENCIES, whiteLogo } from "@/lib/agencies"
import { cn } from "@/lib/utils"

/**
 * "Already rolling for agents at these agencies": agency logos rolling upward like end credits, large, on a band
 * of colour that breaks up the cream (Harry chose deep teal over white, 7 Dec 2026).
 */
export function WorkedWith({ tone = "teal" }: { tone?: "teal" | "white" }) {
  const teal = tone === "teal"
  return (
    <section className={cn("py-20 md:py-28", teal ? "bg-primary-deeper" : "bg-white")}>
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
        <h2
          className={cn(
            "font-serif text-[clamp(2rem,4.6vw,3.5rem)] leading-[1.04] font-[350] tracking-[-0.02em] text-balance",
            teal ? "text-background" : "text-foreground",
          )}
        >
          Already rolling for agents at{" "}
          <em className={cn("font-light", teal ? "text-[#a8d5cd]" : "text-primary-deeper")}>these agencies.</em>
        </h2>
        <div className="credits-window h-[21.25rem] overflow-hidden md:h-[27.5rem]">
          <ul className="credits-roll flex flex-col items-center">
            {[...AGENCIES, ...AGENCIES].map((a, i) => (
              <li
                key={`${a.name}-${i}`}
                aria-hidden={i >= AGENCIES.length || undefined}
                className="flex h-[6.5rem] items-center justify-center md:h-[8rem]"
              >
                <Image
                  src={teal ? whiteLogo(a.logo) : a.logo}
                  alt={i < AGENCIES.length ? a.name : ""}
                  width={a.width}
                  height={a.height}
                  unoptimized
                  // On teal: white logo files; the Waiheke Homes picture is turned white with a filter.
                  className={cn("h-auto w-[min(72vw,calc(var(--w)*0.096875rem))] md:w-[calc(var(--w)*0.11875rem)]", teal && !a.logo.endsWith(".svg") && "brightness-0 invert")}
                  style={{ ["--w" as string]: a.width }}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
