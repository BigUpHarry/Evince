"use client"

import { useEffect, useState } from "react"
import { useReducedMotion } from "framer-motion"

/**
 * Like framer-motion's `useReducedMotion()`, but hydration-safe.
 *
 * `useReducedMotion()` returns `null` on the server and on the very first client
 * render, then the real boolean once framer-motion has checked the media query.
 * Any markup, class or initial-style that branches on that value will therefore
 * mismatch between server and client. This hook always returns `false` on the
 * server and on the first client render, then swaps to the real value after
 * mount — matching what React actually rendered during hydration.
 */
export function useReducedMotionSafe(): boolean {
  const reduce = useReducedMotion()
  const [safe, setSafe] = useState(false)

  useEffect(() => {
    setSafe(!!reduce)
  }, [reduce])

  return safe
}
