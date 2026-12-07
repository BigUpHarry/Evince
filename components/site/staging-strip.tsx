"use client"

import { useState } from "react"
import Link from "next/link"
import { BeforeAfterSlider } from "@/components/home/before-after-slider"
import { BEFORE_AFTER_PAIRS } from "@/lib/before-after"

/** One before and after room. Staged rooms always carry the Virtually staged label. */
export function StagingStrip({ line, link }: { line: string; link?: { href: string; label: string } }) {
  const [percent, setPercent] = useState(50)
  const pair = BEFORE_AFTER_PAIRS[0]

  return (
    <div className="mx-auto max-w-3xl">
      <div className="relative aspect-[3/2] overflow-hidden rounded-2xl">
        <BeforeAfterSlider pair={pair} percent={percent} onChange={setPercent} locked={false} />
        <span className="pointer-events-none absolute right-3.5 bottom-3.5 rounded-full bg-ink/75 px-3 py-1.5 text-xs font-semibold text-white">
          Virtually staged
        </span>
      </div>
      <p className="mt-4 text-center leading-relaxed text-muted-foreground">
        {line}
        {link && (
          <>
            {" "}
            <Link href={link.href} className="font-semibold text-primary hover:underline">
              {link.label}
            </Link>
          </>
        )}
      </p>
    </div>
  )
}
