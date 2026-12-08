/** The site's one public address. The apex domain redirects here. */
export const SITE_URL = "https://www.evincevideos.co.nz"

/** Every public page, for the sitemap and llms.txt. Add new pages here. */
export const PAGES: { path: string; title: string; summary: string; priority: number }[] = [
  { path: "/", title: "Home", summary: "What Evince is and the two ways in.", priority: 1 },
  { path: "/agents", title: "For agents", summary: "The three films, the promises and the order form.", priority: 0.9 },
  { path: "/photographers", title: "For photographers", summary: "The white label partnership and the free first film.", priority: 0.9 },
  { path: "/about", title: "About", summary: "The two founders, Harry Wood and Andre Cronin-Nwofor.", priority: 0.6 },
  { path: "/contact", title: "Contact", summary: "Email, phone and hours.", priority: 0.5 },
  { path: "/terms", title: "Terms", summary: "Terms of service.", priority: 0.2 },
  { path: "/privacy", title: "Privacy", summary: "Privacy statement.", priority: 0.2 },
]

export const pageUrl = (path: string) => `${SITE_URL}${path}`
