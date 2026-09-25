"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { Menu, X } from "lucide-react"
import { NAV_LINKS, type NavLink } from "@/lib/site-nav"
import { EASE_OUT } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { LogoMark } from "./logo"
import { PrimaryCta } from "./buttons"
import { useScrollTo } from "./use-scroll-to"
import { useActiveSection } from "./use-active-section"

const SECTION_IDS = NAV_LINKS.flatMap((l) => (l.sectionId ? [l.sectionId] : []))

export function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const scrollTo = useScrollTo()
  const active = useActiveSection(SECTION_IDS)
  const reduce = useReducedMotion()

  function handleNav(e: React.MouseEvent, link: NavLink) {
    setOpen(false)
    if (link.sectionId && pathname === "/") {
      e.preventDefault()
      scrollTo(link.sectionId)
    }
  }

  const isActive = (link: NavLink) =>
    link.sectionId ? pathname === "/" && active === link.sectionId : pathname === link.href

  return (
    <header className="fixed z-50 w-full bg-card/80 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5 font-serif text-xl tracking-tight text-foreground">
          <LogoMark size={28} />
          Evince
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-medium md:flex" aria-label="Main">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={(e) => handleNav(e, link)}
              aria-current={isActive(link) ? "true" : undefined}
              className={cn(
                "relative transition-colors hover:text-primary",
                isActive(link) ? "text-primary" : "text-muted-foreground",
              )}
            >
              {link.label}
              {isActive(link) &&
                (reduce ? (
                  <span className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary" />
                ) : (
                  <motion.span
                    layoutId="nav-dot"
                    className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary"
                  />
                ))}
            </Link>
          ))}
          <PrimaryCta />
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="text-foreground md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            aria-label="Mobile"
            initial={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            animate={reduce ? { opacity: 1 } : { opacity: 1, height: "auto" }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, height: 0 }}
            transition={reduce ? { duration: 0 } : { duration: 0.35, ease: EASE_OUT }}
            className="overflow-hidden border-t border-border bg-card md:hidden"
          >
            <div className="flex flex-col gap-4 px-6 py-5">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={reduce ? false : { opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={reduce ? { duration: 0 } : { delay: 0.05 * i, ease: EASE_OUT }}
                >
                  <Link
                    href={link.href}
                    onClick={(e) => handleNav(e, link)}
                    className="text-lg text-muted-foreground transition-colors hover:text-primary"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <PrimaryCta size="lg" className="mt-2 w-full" onClick={() => setOpen(false)} />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
