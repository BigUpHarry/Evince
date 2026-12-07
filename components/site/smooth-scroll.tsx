"use client"

import { ReactLenis } from "lenis/react"
import "lenis/dist/lenis.css"
import { MotionConfig, useReducedMotion } from "framer-motion"

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion()
  return (
    <MotionConfig reducedMotion="user">
      {reduce ? (
        <>{children}</>
      ) : (
        <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
          {children}
        </ReactLenis>
      )}
    </MotionConfig>
  )
}
