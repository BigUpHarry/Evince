"use client"

import { useCallback } from "react"
import { useScrollTo } from "@/components/site/use-scroll-to"
import { orderHref, type OrderChoiceId } from "@/lib/agent-films"

/**
 * Takes the agent to the order form, remembering which film they picked in the address (?tier=, ?extra=).
 * Next keeps useSearchParams in sync with the history API, so the form sees the choice straight away.
 */
export function useOrderLink() {
  const scrollTo = useScrollTo()
  return useCallback(
    (e: React.MouseEvent<HTMLAnchorElement> | null, choice?: OrderChoiceId | null, extraRooms = false) => {
      e?.preventDefault()
      if (choice !== undefined) window.history.replaceState(null, "", orderHref(choice, extraRooms))
      scrollTo("order")
    },
    [scrollTo],
  )
}
