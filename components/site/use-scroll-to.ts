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
        window.scrollTo({ top, behavior: "smooth" })
      }
      history.replaceState(null, "", `#${id}`)
    },
    [lenis],
  )
}
