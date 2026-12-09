import { PAGES, pageUrl } from "@/lib/site"

/**
 * /sitemap.txt: the same pages as /sitemap.xml, one address per line (Harry's list, 9 Dec 2026).
 * Google and Bing accept a plain text sitemap; it's also easy to read by eye.
 */
export const dynamic = "force-static"

export function sitemapText() {
  return PAGES.map((p) => pageUrl(p.path)).join("\n") + "\n"
}

export function GET() {
  return new Response(sitemapText(), { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
