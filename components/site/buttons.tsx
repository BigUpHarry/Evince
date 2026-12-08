"use client"

import Link from "next/link"
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion"
import { cn } from "@/lib/utils"

const MotionLink = motion.create(Link)

/** The one bold CTA: ink, teal glow on hover, gentle magnetic pull (max 6px). */
export function PrimaryCta({
  label,
  href,
  size = "md",
  className,
  onClick,
}: {
  label: string
  href: string
  size?: "md" | "lg"
  className?: string
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void
}) {
  const reduce = useReducedMotion()
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const x = useSpring(mx, { stiffness: 300, damping: 20 })
  const y = useSpring(my, { stiffness: 300, damping: 20 })

  function onMove(e: React.PointerEvent<HTMLAnchorElement>) {
    if (reduce) return
    const r = e.currentTarget.getBoundingClientRect()
    const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2)
    const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2)
    mx.set(Math.max(-1, Math.min(1, dx)) * 6)
    my.set(Math.max(-1, Math.min(1, dy)) * 6)
  }
  function onLeave() {
    mx.set(0)
    my.set(0)
  }

  return (
    <MotionLink
      href={href}
      onClick={onClick}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      style={{ x, y }}
      className={cn(
        "inline-flex items-center justify-center rounded-2xl bg-ink font-bold text-white",
        "shadow-[0_0.875rem_1.875rem_-0.75rem_rgba(26,26,26,.5)] transition-[box-shadow,transform] duration-300",
        "hover:-translate-y-0.5 hover:shadow-[0_1.125rem_2.5rem_-0.625rem_rgba(57,153,142,.65)]",
        size === "lg" ? "px-8 py-4 text-lg" : "px-5 py-2.5 text-sm",
        className,
      )}
    >
      {label}
    </MotionLink>
  )
}

/** Quiet secondary action (e.g. "View More"): outlined, never competes with PrimaryCta. */
export function SecondaryButton({
  href,
  className,
  children,
}: {
  href: string
  className?: string
  children: React.ReactNode
}) {
  return (
    <Link
      href={href}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-ink/80 px-8 py-4",
        "text-lg font-semibold text-ink transition-colors duration-300 hover:bg-secondary hover:border-secondary",
        className,
      )}
    >
      {children}
    </Link>
  )
}
