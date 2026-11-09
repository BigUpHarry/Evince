"use client"

import { useEffect } from "react"

/**
 * A visit that starts on any page other than Home has no loader, so nothing marks the page revealed.
 * Mark it here, so client navigation to Home later never plays the loader.
 */
export function RevealOffHome() {
  useEffect(() => {
    if (window.location.pathname !== "/") document.documentElement.dataset.revealed = "true"
  }, [])
  return null
}
