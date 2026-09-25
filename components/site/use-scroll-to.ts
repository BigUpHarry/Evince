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
      if (lenis) {
        lenis.scrollTo(el, { offset: -HEADER_OFFSET })
      } else {
        const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
        window.scrollTo({ top, behavior: reduce ? "auto" : "smooth" })
      }
      history.replaceState(null, "", `#${id}`)
    },
    [lenis],
  )
}
