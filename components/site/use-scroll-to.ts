"use client"

import { useCallback } from "react"
import { useLenis } from "lenis/react"
import { HEADER_OFFSET } from "@/lib/motion"

export function useScrollTo() {
  const lenis = useLenis()
  return useCallback(
    (id: string) => {
      const el = document.getElementById(id)
      if (!el) return
      // Target from the real window.scrollY: Lenis's own position can lag a native scroll by a frame.
      const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
      if (lenis) {
        lenis.scrollTo(top)
      } else {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" })
      }
      history.replaceState(null, "", `#${id}`)
    },
    [lenis],
  )
}
