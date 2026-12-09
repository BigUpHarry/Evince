import fs from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"
import robots, { AI_CRAWLERS } from "@/app/robots"
import sitemap from "@/app/sitemap"
import { sitemapText } from "@/app/sitemap.txt/route"
import { PAGES, SITE_URL } from "@/lib/site"
import { pageMeta } from "@/lib/page-meta"
import { structuredData } from "@/components/site/structured-data"
import { MAX_SENDS, MIN_FILL_MS, SEND_WINDOW_MS, overLimit, recentSends, tooFast } from "@/lib/forms/bot-guard"

const ROOT = path.resolve(__dirname, "../..")
const read = (f: string) => fs.readFileSync(path.join(ROOT, f), "utf8")

describe("robots.txt", () => {
  const r = robots()
  const rules = Array.isArray(r.rules) ? r.rules : [r.rules]

  it("lets every crawler in and disallows nothing", () => {
    expect(rules.every((x) => !x.disallow || (Array.isArray(x.disallow) && x.disallow.length === 0))).toBe(true)
    expect(rules.find((x) => x.userAgent === "*")?.allow).toBe("/")
  })

  it("names the AI search and assistant crawlers as allowed", () => {
    for (const bot of ["GPTBot", "OAI-SearchBot", "ClaudeBot", "Claude-SearchBot", "PerplexityBot", "Google-Extended"]) {
      expect(AI_CRAWLERS).toContain(bot)
    }
    expect(rules.find((x) => Array.isArray(x.userAgent))?.allow).toBe("/")
  })

  it("points at the sitemap on the www address", () => {
    expect(r.sitemap).toEqual([`${SITE_URL}/sitemap.xml`, `${SITE_URL}/sitemap.txt`])
    expect(SITE_URL).toBe("https://www.evincevideos.co.nz")
  })
})

describe("sitemap", () => {
  it("sitemap.txt lists the same addresses as sitemap.xml, one per line", () => {
    expect(sitemapText().trim().split("\n")).toEqual(sitemap().map((e) => e.url))
  })

  it("lists every page once, on https www", () => {
    const urls = sitemap().map((e) => e.url)
    expect(urls).toHaveLength(PAGES.length)
    expect(new Set(urls).size).toBe(urls.length)
    for (const u of urls) expect(u.startsWith("https://www.evincevideos.co.nz/")).toBe(true)
  })

  it("covers every page folder in app/", () => {
    const folders = fs
      .readdirSync(path.join(ROOT, "app"), { withFileTypes: true })
      .filter((d) => d.isDirectory() && fs.existsSync(path.join(ROOT, "app", d.name, "page.tsx")))
      .map((d) => `/${d.name}`)
    for (const f of folders) expect(PAGES.map((p) => p.path)).toContain(f)
  })
})

describe("page metadata", () => {
  it("gives each page its own canonical and share preview", () => {
    const m = pageMeta("/agents", "T", "D")
    expect(m.alternates?.canonical).toBe("/agents")
    expect(m.openGraph).toMatchObject({ url: "/agents", title: "T", description: "D", locale: "en_NZ" })
  })

  it("is set on every page, never a canonical in the layout", () => {
    for (const p of PAGES) {
      const file = p.path === "/" ? "app/page.tsx" : `app${p.path}/page.tsx`
      expect(read(file), file).toMatch(new RegExp(`pageMeta\\(\\s*"${p.path.replace("/", "\\/")}"`))
    }
    expect(read("app/layout.tsx")).not.toMatch(/canonical/)
  })
})

describe("structured data", () => {
  const json = JSON.stringify(structuredData())

  it("describes the organisation without an address, ratings or prices", () => {
    expect(json).toContain('"@type":"Organization"')
    expect(json).not.toMatch(/address|aggregateRating|review|priceRange|"price"/i)
  })

  it("names both founders", () => {
    expect(json).toContain("Harry Wood")
    expect(json).toContain("Andre Cronin-Nwofor")
  })
})

describe("llms.txt and security.txt", () => {
  const llms = read("public/llms.txt")
  const sec = read("public/.well-known/security.txt")

  it("llms.txt keeps to the site's own rules", () => {
    expect(llms.startsWith("# Evince")).toBe(true)
    expect(llms).not.toMatch(/\$\d|cinematic|\b(24|30)[ -]?hours?\b|most popular/i)
    expect(llms).toContain("48 hours")
    expect(llms).toContain("Virtually staged")
  })

  it("llms.txt links every main page", () => {
    for (const p of PAGES) expect(llms).toContain(`${SITE_URL}${p.path}`)
  })

  it("security.txt has a contact and hasn't expired (renew 30 days ahead)", () => {
    expect(sec).toMatch(/^Contact: https:\/\/www\.evincevideos\.co\.nz\/contact$/m)
    const expires = Date.parse(sec.match(/^Expires: (.+)$/m)![1])
    expect(expires - Date.now()).toBeGreaterThan(30 * 24 * 60 * 60 * 1000)
  })
})

describe("security headers", () => {
  const config = read("next.config.mjs")

  it("sets the headers on every route", () => {
    for (const h of ["Content-Security-Policy", "Strict-Transport-Security", "X-Content-Type-Options", "X-Frame-Options", "Referrer-Policy", "Permissions-Policy"]) {
      expect(config).toContain(h)
    }
    expect(config).toContain('source: "/(.*)"')
    expect(config).toContain("frame-ancestors 'none'")
    expect(config).toContain("poweredByHeader: false")
  })
})

describe("form bot guard", () => {
  it("treats an instant answer as a bot", () => {
    expect(tooFast(1000, 1000 + MIN_FILL_MS - 1)).toBe(true)
    expect(tooFast(1000, 1000 + MIN_FILL_MS)).toBe(false)
    expect(tooFast(undefined, 5)).toBe(false)
  })

  it("limits repeat sends from one browser, then lets them in again", () => {
    const now = 10_000_000
    const many = Array.from({ length: MAX_SENDS }, (_, i) => now - i * 1000)
    expect(overLimit(many, now)).toBe(true)
    expect(overLimit(many.slice(1), now)).toBe(false)
    expect(overLimit(many, now + SEND_WINDOW_MS + 1)).toBe(false)
    expect(recentSends([now + 5000, Number.NaN, now - 1], now)).toEqual([now - 1])
  })
})
