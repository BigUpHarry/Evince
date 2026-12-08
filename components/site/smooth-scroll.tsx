"use client"

import { useEffect, useLayoutEffect, useRef } from "react"
import { usePathname } from "next/navigation"
import { ReactLenis, useLenis } from "lenis/react"
import "lenis/dist/lenis.css"
import { MotionConfig, useReducedMotion } from "framer-motion"

/**
 * Every new page opens at the top (Harry, 8 Dec 2026).
 * Lenis keeps its own scroll position, so after a page change it would carry the old page's position over
 * and open the new page part way down. On each new page, both Lenis and the window go to the top.
 * Left alone: the browser's Back and Forward buttons (they return to where you were) and links to a section (#doors).
 */
function TopOnNewPage() {
  const pathname = usePathname()
  const lenis = useLenis()
  const fromHistory = useRef(false)
  const lastPath = useRef(pathname)

  useEffect(() => {
    const onPop = () => {
      fromHistory.current = true
    }
    window.addEventListener("popstate", onPop)
    return () => window.removeEventListener("popstate", onPop)
  }, [])

  useLayoutEffect(() => {
    if (lastPath.current === pathname) return
    lastPath.current = pathname
    if (fromHistory.current) {
      fromHistory.current = false
      return
    }
    if (window.location.hash) return
    lenis?.scrollTo(0, { immediate: true, force: true })
    window.scrollTo(0, 0)
  }, [pathname, lenis])

  return null
}

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion()
  return (
    <MotionConfig reducedMotion="user">
      {reduce ? (
        <>{children}</>
      ) : (
        <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
          <TopOnNewPage />
          {children}
        </ReactLenis>
      )}
    </MotionConfig>
  )
}
