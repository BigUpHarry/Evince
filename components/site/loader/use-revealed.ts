"use client"

import { useEffect, useState } from "react"

const REVEAL_EVENT = "evince:reveal"

/** Called by the loader when the wipe uncovers the page. */
export function markRevealed() {
  document.documentElement.dataset.revealed = "true"
  window.dispatchEvent(new Event(REVEAL_EVENT))
}

/** True once the loader has revealed the page (and immediately on later client navigations). */
export function useRevealed() {
  const [revealed, setRevealed] = useState(false)
  useEffect(() => {
    if (document.documentElement.dataset.revealed === "true") {
      setRevealed(true)
      return
    }
    const on = () => setRevealed(true)
    window.addEventListener(REVEAL_EVENT, on)
    return () => window.removeEventListener(REVEAL_EVENT, on)
  }, [])
  return revealed
}
