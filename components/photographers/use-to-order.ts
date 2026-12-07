"use client"

import { useCallback } from "react"
import { useScrollTo } from "@/components/site/use-scroll-to"

/** Every button on /photographers goes to the form (#order). */
export function useToOrder() {
  const scrollTo = useScrollTo()
  return useCallback(
    (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault()
      scrollTo("order")
    },
    [scrollTo],
  )
}
