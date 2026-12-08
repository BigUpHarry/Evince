import fs from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"

/**
 * The site's copy rules (docs/WEBSITE-PLAN.md §2 and §3), checked against the source.
 * A failure names the file and the rule it breaks.
 */
const ROOT = path.resolve(__dirname, "../..")
const SCAN_DIRS = ["app", "components", "lib"]

// shadcn kit, plus files parked for phase 2 (/how-it-works). They are not imported anywhere.
const SKIP = [
  "components/ui/",
  "components/home/how-it-works/",
  "components/home/social-phone.tsx",
  "lib/how-it-works-timeline.ts",
  "lib/session-flag.ts",
]
// robots.ts names the AI crawlers it lets in; it is read by crawlers, not people.
const AI_ALLOWED = ["app/terms/page.tsx", "app/privacy/page.tsx", "app/robots.ts"]
// Harry, 6 Dec 2026: no pricing on the site for now. Home, /agents and /photographers are clear.
const HOME_FILES = ["app/page.tsx", "components/home/", "components/site/"]
const AGENT_FILES = ["app/agents/", "components/agents/", "components/forms/agent-order-steps.tsx", "lib/agent-films.ts"]
const PHOTOGRAPHER_FILES = ["app/photographers/", "components/photographers/", "components/forms/partner-request-form.tsx", "lib/partner-spots.ts"]

const BANNED: [RegExp, string][] = [
  [/cinematic/i, "'Cinematic' is dropped"],
  [/\b(24|30)[ -]?hours?\b/i, "the only speed claim is 48 hours"],
  [/Get a Quote/, "the old CTA is gone"],
  [/get-a-quote/, "the old quote route is gone"],
  [/request-a-job/, "the old quote route is gone"],
  [/hello@evince\.video/, "the email is evince.help@gmail.com"],
  [/most popular/i, "no 'Most popular' without order data"],
  [/\$129|\$109|\+\$49/, "the wholesale rate never appears on the site"],
]
const AI_WORDS: RegExp[] = [/\bAI\b/, /artificial intelligence/i]

function sourceFiles(): string[] {
  return SCAN_DIRS.flatMap((dir) =>
    (fs.readdirSync(path.join(ROOT, dir), { recursive: true }) as string[])
      .map((f) => `${dir}/${f.split(path.sep).join("/")}`)
      .filter((f) => /\.(ts|tsx)$/.test(f) && !SKIP.some((s) => f.startsWith(s))),
  )
}

const files = sourceFiles().map((f) => ({ file: f, text: fs.readFileSync(path.join(ROOT, f), "utf8") }))

describe("copy rules", () => {
  it("finds the source files", () => {
    expect(files.map((f) => f.file)).toContain("app/agents/page.tsx")
  })

  it("never uses banned wording", () => {
    const hits = files.flatMap(({ file, text }) =>
      BANNED.filter(([re]) => re.test(text)).map(([, why]) => `${file}: ${why}`),
    )
    expect(hits).toEqual([])
  })

  it("mentions AI only on the terms and privacy pages", () => {
    const hits = files
      .filter(({ file }) => !AI_ALLOWED.includes(file))
      .filter(({ text }) => AI_WORDS.some((re) => re.test(text)))
      .map(({ file }) => file)
    expect(hits).toEqual([])
  })

  it("offers agents no free film", () => {
    const hits = files
      .filter(({ file }) => AGENT_FILES.some((a) => file.startsWith(a)))
      .filter(({ text }) => /\bfree\b/i.test(text))
      .map(({ file }) => file)
    expect(hits).toEqual([])
  })

  it("shows no prices on Home, /agents or /photographers", () => {
    const hits = files
      .filter(({ file }) => [...HOME_FILES, ...AGENT_FILES, ...PHOTOGRAPHER_FILES].some((h) => file.startsWith(h)))
      .filter(({ text }) => /\$\d|formatPrice|FROM_PRICE|GST_LINE/.test(text))
      .map(({ file }) => file)
    expect(hits).toEqual([])
  })
})
