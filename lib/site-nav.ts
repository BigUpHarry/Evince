export type NavLink = { label: string; href: string; sectionId?: string }

export const QUOTE_LABEL = "Get a Quote"
export const QUOTE_HREF = "/get-a-quote"

export const NAV_LINKS: NavLink[] = [
  { label: "How It Works", href: "/#how", sectionId: "how" },
  { label: "What You Get", href: "/#what-you-get", sectionId: "what-you-get" },
  { label: "Recent Work", href: "/recent-work" },
  { label: "About Us", href: "/about" },
]

export const LEGAL_LINKS = [
  { label: "Terms & Conditions", href: "/terms" },
  { label: "Privacy Policy", href: "/privacy" },
]

/** Owner to confirm the email and supply a LinkedIn URL (spec §8). Empty linkedin hides the icon. */
export const CONTACT = {
  email: "evince.help@gmail.com",
  linkedin: "",
}
