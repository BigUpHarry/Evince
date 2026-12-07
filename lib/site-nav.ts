export type NavLink = { label: string; href: string; sectionId?: string }

export const NAV_LINKS: NavLink[] = [
  { label: "For Agents", href: "/agents" },
  { label: "For Photographers", href: "/photographers" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
]

export const LEGAL_LINKS: NavLink[] = [
  { label: "Terms", href: "/terms" },
  { label: "Privacy", href: "/privacy" },
]

/** Empty linkedin hides the icon. */
export const CONTACT = {
  email: "evince.help@gmail.com",
  phone: "027 505 7536",
  phoneHref: "tel:+64275057536",
  replyLine: "We reply within 2 hours during business hours.",
  hours: "8am to 6pm, Monday to Friday",
  linkedin: "",
}

/** The path part of an href, without hash or query. */
export function pathOf(href: string): string {
  return href.split("#")[0].split("?")[0] || "/"
}

/** The header's main button for the page being viewed. */
export function navCtaFor(pathname: string): NavLink {
  if (pathname === "/agents") return { label: "Get my first film", href: "/agents#order", sectionId: "order" }
  if (pathname === "/photographers") return { label: "Get my free film", href: "/photographers#order", sectionId: "order" }
  return { label: "Pick your path", href: "/#doors", sectionId: "doors" }
}
