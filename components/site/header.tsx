"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"
import { ArrowRight, Menu, X } from "lucide-react"
import { NAV_LINKS, navCtaFor, pathOf, type NavLink } from "@/lib/site-nav"
import { EASE_OUT } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { LogoMark } from "./logo"
import { useScrollTo } from "./use-scroll-to"

export function Header() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  const scrollTo = useScrollTo()
  const reduce = useReducedMotion()
  const cta = navCtaFor(pathname)
  // "Pick your path" -> "Pick your" + "path"; "Get my first film" -> "Get my" + "first film".
  const words = cta.label.split(" ")
  const lead = words.slice(0, 2).join(" ")
  const tail = words.slice(2).join(" ")

  function handleNav(e: React.MouseEvent, link: NavLink) {
    setOpen(false)
    if (link.sectionId && pathname === pathOf(link.href)) {
      e.preventDefault()
      scrollTo(link.sectionId)
    }
  }

  const isActive = (link: NavLink) => pathname === link.href

  return (
    <header className="fixed z-50 w-full bg-card/80 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2.5 font-wordmark text-xl tracking-tight text-foreground">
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
          {/* Idea C (Harry, 7 Dec 2026): a serif link with its last words in teal italic, like the headings. */}
          <Link
            href={cta.href}
            onClick={(e) => handleNav(e, cta)}
            className="border-b border-primary pb-[0.1875rem] font-serif text-lg leading-none font-normal tracking-[-0.01em] text-foreground transition-[border-width] hover:border-b-2"
          >
            {lead} <em className="font-light text-primary-deeper">{tail}</em>
          </Link>
        </nav>

        <button
          onClick={() => setOpen(!open)}
          className="text-foreground md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
        >
          {open ? <X size="1.5rem" /> : <Menu size="1.5rem" />}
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
              {/* Phone menu: a full width deep teal pill (idea B, Harry 7 Dec 2026). */}
              <Link
                href={cta.href}
                onClick={(e) => handleNav(e, cta)}
                className="group mt-2 flex w-full items-center justify-center gap-2 rounded-full bg-primary-deeper px-5 py-3.5 text-[1.05rem] font-medium text-background transition-colors hover:bg-[#174a44]"
              >
                {cta.label}
                <ArrowRight size="1rem" strokeWidth={1.8} aria-hidden className="transition-transform duration-300 group-hover:translate-x-0.5" />
              </Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
