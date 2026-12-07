# Home Page Remodel Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the evincevideos.co.nz home page (plus the site-wide loader, nav, footer, route rename and legal pages) exactly as specified in `docs/superpowers/specs/2026-09-25-home-page-remodel-design.md`.

**Architecture:** This is the existing Next.js 16 App Router site on branch `remodel/home-page`. Motion and scroll choreography use framer-motion 11 (`useScroll`, `useTransform`, `useAnimate`, springs) plus Lenis for smooth scrolling. The rAF-heavy scenes (leaf gust, How It Works stage) write styles imperatively to refs; the maths behind them lives in pure, unit-tested `lib/*.ts` modules. Each home section is one focused component in `components/home/`, and site chrome lives in `components/site/`.

**Tech Stack:** Next.js 16.1.6, React 19.2.4, TypeScript 5.7, Tailwind CSS 4, framer-motion ^11.18, lenis, @vimeo/player, Vitest (unit), Playwright (e2e), pnpm 9.

**The approved prototypes are the motion reference.** Open these in a browser whenever a task says "match the prototype": `docs/superpowers/specs/prototypes/{loader-leaves,how-it-works,before-after-stack,social-phone}.html`.

## Global Constraints

- Package manager: **pnpm 9** (lockfile is `lockfileVersion: '9.0'`). Don't use npm or yarn to add packages.
- Don't upgrade `next`, `react`, `react-dom`, `framer-motion` or `tailwindcss`. Only add `lenis`, `@vimeo/player`, `vitest`, `@playwright/test`.
- Colours are exactly: cream `#f6f1e8`, surface `#fffdf9`, ink `#1a1a1a`, teal `#39998e`, deep teal `#2d7a71`, deeper teal `#1f5f58`, sage `#7fbfb5`, butter `#ffdc7c`, amber `#e8b04a`.
- Fonts stay DM Serif Display (`font-serif`) for headings and DM Sans (`font-sans`) for body.
- The primary CTA label is always exactly **"Get a Quote"** and links to **`/get-a-quote`**. No link in the codebase may point to `/request-a-job` except the redirect in `next.config.mjs`.
- Easings: entrances `[0.22, 1, 0.36, 1]`; swaps and turns `[0.65, 0, 0.35, 1]`; phone glide `[0.45, 0.05, 0.25, 1]`.
- Every animated component must respect `prefers-reduced-motion` (framer-motion `useReducedMotion()`), falling back to simple fades or final states.
- Existing copy that the spec says to keep must be kept **verbatim**. Draft copy strings are given in full in the tasks below.
- The header offset for anchor scrolling is `88` px.
- The session cookie name is `evince_social_played`.
- Contact email in the footer: `evince.help@gmail.com`. This matches the contact page and form; the owner still needs to confirm it (spec §8). The footer shows the LinkedIn icon only when `CONTACT.linkedin` is non-empty, and it is empty for now.
- `pnpm lint` does not work in this repo: its `eslint .` script exists, but ESLint was never installed. Installing and configuring ESLint is out of scope, so **`pnpm typecheck` replaces lint** as the static check (spec §9's "lint passes" is satisfied by typecheck plus build). Leave the `lint` script as is.
- Commit after every task, ending each commit message with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Never push unless the user says so.

## File Map

```
app/
  layout.tsx                         MODIFY  SmoothScroll + GrainOverlay + Loader + noscript
  page.tsx                           MODIFY  new section order
  globals.css                        MODIFY  new tokens, grain, loader CSS, vimeo fill
  get-a-quote/page.tsx               MOVE    from app/request-a-job/page.tsx
  recent-work/page.tsx               CREATE  coming-soon stub
  about/page.tsx                     CREATE  coming-soon stub
  privacy/page.tsx                   CREATE  NZ privacy policy
  terms/page.tsx                     CREATE  terms of use
  pricing/page.tsx                   MODIFY  use new site header/footer
next.config.mjs                      MODIFY  308 redirect
vitest.config.ts                     CREATE
playwright.config.ts                 CREATE
scripts/fetch-vimeo-posters.mjs      CREATE  downloads carousel posters
lib/
  motion.ts                          CREATE  easings + clamp/segment/lerp/ease fns
  site-nav.ts                        CREATE  nav/legal/contact config
  leaf-physics.ts                    CREATE  leaf spawn/step/wipe maths
  projects.ts                        CREATE  films, featured film, social video
  carousel.ts                        CREATE  slot/order maths
  how-it-works-timeline.ts           CREATE  pinned scene maths
  before-after.ts                    CREATE  slider + pair data
  session-flag.ts                    CREATE  session cookie helpers
  quote-request-schema.ts            MOVE    from lib/job-request-schema.ts
  quote-request-submit.ts            MOVE    from lib/job-request-submit.ts
components/
  site/grain-overlay.tsx             CREATE
  site/smooth-scroll.tsx             CREATE
  site/use-scroll-to.ts              CREATE
  site/use-active-section.ts         CREATE
  site/logo.tsx                      CREATE  placeholder mark
  site/buttons.tsx                   CREATE  PrimaryCta + SecondaryButton
  site/header.tsx                    CREATE
  site/footer.tsx                    CREATE
  site/coming-soon.tsx               CREATE
  site/legal-page.tsx                CREATE
  site/loader/loader.tsx             CREATE
  site/loader/leaf-gust.tsx          CREATE
  site/loader/use-revealed.ts        CREATE
  home/hero.tsx                      CREATE
  home/vimeo-player.tsx              CREATE
  home/recent-work-carousel.tsx      CREATE
  home/how-it-works/placeholder-scene.tsx  CREATE
  home/how-it-works/scene.tsx        CREATE
  home/how-it-works/steps.tsx        CREATE
  home/how-it-works/mobile-steps.tsx CREATE
  home/how-it-works/how-it-works.tsx CREATE
  home/use-media-query.ts            CREATE
  home/before-after-slider.tsx       CREATE
  home/before-after-stack.tsx        CREATE
  home/social-phone.tsx              CREATE
  home/what-you-get.tsx              CREATE
  home/our-story.tsx                 CREATE
  home/cta.tsx                       CREATE
  landing/quote-request-form.tsx     MOVE    from landing/job-request-form.tsx
  landing/{header,footer,hero,recent-work,how-it-works,how-it-works-animation,
           before-after,social-media-ready,why-evince,homepage-cta,nn}   DELETE
tests/unit/*.test.ts                 CREATE  Vitest
tests/e2e/*.spec.ts                  CREATE  Playwright
```

---

### Task 1: Tooling (pnpm, dependencies, Vitest, typecheck)

**Files:**
- Modify: `package.json`
- Create: `vitest.config.ts`, `tests/unit/smoke.test.ts`

**Interfaces:**
- Produces: scripts `pnpm test` (Vitest, run once), `pnpm typecheck` (`tsc --noEmit`). Unit tests live in `tests/unit/**/*.test.ts` and can import with the `@/` alias.

- [ ] **Step 1: Install pnpm 9 and the existing dependencies**

Run:
```bash
npm install -g pnpm@9.15.0
pnpm install
```
Expected: `node_modules/` is created and there are no lockfile errors.

- [ ] **Step 2: Add the new dependencies**

Run:
```bash
pnpm add lenis@^1.3.0 @vimeo/player@^2.25.0
pnpm add -D vitest@^3.2.0 @types/vimeo__player@^2.18.0
```
Expected: `package.json` lists them and `pnpm-lock.yaml` is updated.

- [ ] **Step 3: Add scripts to `package.json`**

Replace the `"scripts"` block with:
```json
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:e2e": "playwright test",
    "vercel-build": "next build"
  },
```

- [ ] **Step 4: Create `vitest.config.ts`**

```ts
import { defineConfig } from "vitest/config"
import path from "node:path"

export default defineConfig({
  resolve: {
    alias: { "@": path.resolve(__dirname, ".") },
  },
  test: {
    include: ["tests/unit/**/*.test.ts"],
    environment: "node",
  },
})
```

- [ ] **Step 5: Write a smoke test**

`tests/unit/smoke.test.ts`:
```ts
import { describe, expect, it } from "vitest"

describe("vitest setup", () => {
  it("runs", () => {
    expect(1 + 1).toBe(2)
  })
})
```

- [ ] **Step 6: Run the tests and the type-check**

Run: `pnpm test`
Expected: 1 passed.

Run: `pnpm typecheck`
Expected: exits 0. If existing files have errors, record them in the commit message. Don't fix unrelated files: `next.config.mjs` has `ignoreBuildErrors: true` and it stays that way for this phase. New files must type-check cleanly.

- [ ] **Step 7: Commit**

```bash
git add package.json pnpm-lock.yaml vitest.config.ts tests/unit/smoke.test.ts
git commit -m "chore: add lenis, vimeo player, vitest and typecheck script

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 2: Theme tokens, motion helpers, grain overlay

**Files:**
- Create: `lib/motion.ts`, `tests/unit/motion.test.ts`, `components/site/grain-overlay.tsx`
- Modify: `app/globals.css`

**Interfaces:**
- Produces (from `lib/motion.ts`):
  - `type Bezier = [number, number, number, number]`
  - `EASE_OUT: Bezier`, `EASE_IN_OUT: Bezier`, `EASE_GLIDE: Bezier`
  - `clamp01(x: number): number`
  - `segment(p: number, start: number, end: number): number`
  - `lerp(a: number, b: number, t: number): number`
  - `easeOutCubic(t: number): number`, `easeInOutCubic(t: number): number`
  - `easeOutBack(t: number, overshoot?: number): number`
  - `HEADER_OFFSET = 88`
- Produces Tailwind colour utilities: `bg-surface`, `text-ink`, `bg-ink`, `bg-primary-deep`, `bg-primary-deeper`, `bg-sage`, `bg-amber` (plus `text-`/`border-` variants)
- Produces `<GrainOverlay />`

- [ ] **Step 1: Write the failing test**

`tests/unit/motion.test.ts`:
```ts
import { describe, expect, it } from "vitest"
import {
  clamp01, segment, lerp, easeOutCubic, easeInOutCubic, easeOutBack,
  EASE_OUT, EASE_IN_OUT, EASE_GLIDE, HEADER_OFFSET,
} from "@/lib/motion"

describe("motion helpers", () => {
  it("clamps to 0..1", () => {
    expect(clamp01(-2)).toBe(0)
    expect(clamp01(0.4)).toBe(0.4)
    expect(clamp01(3)).toBe(1)
  })
  it("maps a progress window with segment", () => {
    expect(segment(0.1, 0.2, 0.4)).toBe(0)
    expect(segment(0.3, 0.2, 0.4)).toBeCloseTo(0.5)
    expect(segment(0.9, 0.2, 0.4)).toBe(1)
  })
  it("lerps", () => {
    expect(lerp(10, 20, 0.25)).toBe(12.5)
  })
  it("eases hit their endpoints", () => {
    for (const f of [easeOutCubic, easeInOutCubic, easeOutBack]) {
      expect(f(0)).toBeCloseTo(0)
      expect(f(1)).toBeCloseTo(1)
    }
    expect(easeInOutCubic(0.5)).toBeCloseTo(0.5)
  })
  it("easeOutBack overshoots before settling", () => {
    expect(easeOutBack(0.75)).toBeGreaterThan(1)
  })
  it("exposes the spec easings and header offset", () => {
    expect(EASE_OUT).toEqual([0.22, 1, 0.36, 1])
    expect(EASE_IN_OUT).toEqual([0.65, 0, 0.35, 1])
    expect(EASE_GLIDE).toEqual([0.45, 0.05, 0.25, 1])
    expect(HEADER_OFFSET).toBe(88)
  })
})
```

- [ ] **Step 2: Run it and confirm it fails**

Run: `pnpm test tests/unit/motion.test.ts`
Expected: FAIL, "Failed to resolve import @/lib/motion".

- [ ] **Step 3: Implement `lib/motion.ts`**

```ts
export type Bezier = [number, number, number, number]

/** Entrances and reveals. */
export const EASE_OUT: Bezier = [0.22, 1, 0.36, 1]
/** Swaps, turns, rotations. */
export const EASE_IN_OUT: Bezier = [0.65, 0, 0.35, 1]
/** The social phone's glide into its column. */
export const EASE_GLIDE: Bezier = [0.45, 0.05, 0.25, 1]

/** Fixed header height used when scrolling to anchors. */
export const HEADER_OFFSET = 88

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x))

/** Maps p within [start, end] to 0..1 (clamped). */
export const segment = (p: number, start: number, end: number) =>
  clamp01((p - start) / (end - start))

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t

export const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

export const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

/** Springy overshoot used for "pop" moments. */
export const easeOutBack = (t: number, overshoot = 1.9) => {
  if (t <= 0) return 0
  const c3 = overshoot + 1
  return 1 + c3 * Math.pow(t - 1, 3) + overshoot * Math.pow(t - 1, 2)
}
```

- [ ] **Step 4: Run the test and confirm it passes**

Run: `pnpm test tests/unit/motion.test.ts`
Expected: 6 passed.

- [ ] **Step 5: Add the theme tokens to `app/globals.css`**

In the `:root { ... }` block, after `--sidebar-ring: #39998e;`, add:
```css
  --surface: #fffdf9;
  --ink: #1a1a1a;
  --primary-deep: #2d7a71;
  --primary-deeper: #1f5f58;
  --sage: #7fbfb5;
  --amber: #e8b04a;
```

In the `@theme inline { ... }` block, after `--color-sidebar-ring: var(--sidebar-ring);`, add:
```css
  --color-surface: var(--surface);
  --color-ink: var(--ink);
  --color-primary-deep: var(--primary-deep);
  --color-primary-deeper: var(--primary-deeper);
  --color-sage: var(--sage);
  --color-amber: var(--amber);
```

At the end of the file, append:
```css
/* ---------- Premium layer ---------- */
.grain-overlay {
  position: fixed;
  inset: 0;
  z-index: 60;
  pointer-events: none;
  opacity: 0.04;
  background-image: url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'><filter id='n'><feTurbulence type='fractalNoise' baseFrequency='.85' numOctaves='3' stitchTiles='stitch'/></filter><rect width='100%' height='100%' filter='url(%23n)'/></svg>");
}

/* Gradient seam: surface sections blend into the cream page instead of hard edges */
.bg-surface-seam { background: linear-gradient(to bottom, var(--background), var(--surface) 160px, var(--surface) calc(100% - 160px), var(--background)); }

:focus-visible { outline: 2px solid var(--primary); outline-offset: 3px; }
```

- [ ] **Step 6: Create `components/site/grain-overlay.tsx`**

```tsx
export function GrainOverlay() {
  return <div aria-hidden className="grain-overlay" />
}
```

- [ ] **Step 7: Mount the grain in `app/layout.tsx`**

Add the import `import { GrainOverlay } from "@/components/site/grain-overlay"` and render `<GrainOverlay />` immediately after `{children}` inside `<body>`.

- [ ] **Step 8: Verify the build and look at the page**

Run: `pnpm build`
Expected: the build succeeds.

Run `pnpm dev`, open http://localhost:3000 and check there's a barely-visible film grain over the page. It should not tint the colours.

- [ ] **Step 9: Commit**

```bash
git add lib/motion.ts tests/unit/motion.test.ts app/globals.css components/site/grain-overlay.tsx app/layout.tsx
git commit -m "feat: add theme depth tokens, motion helpers and film grain

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 3: Rename `/request-a-job` to `/get-a-quote`

**Files:**
- Move: `app/request-a-job/page.tsx` → `app/get-a-quote/page.tsx`
- Move: `components/landing/job-request-form.tsx` → `components/landing/quote-request-form.tsx`
- Move: `lib/job-request-schema.ts` → `lib/quote-request-schema.ts`
- Move: `lib/job-request-submit.ts` → `lib/quote-request-submit.ts`
- Modify: `next.config.mjs`, `components/landing/agency-partnerships-section.tsx`, `components/landing/agent-plans-section.tsx`, `components/landing/header.tsx`, `components/landing/footer.tsx`
- Create: `tests/unit/quote-request.test.ts`

**Interfaces:**
- Produces:
  - `quoteRequestSchema`, `type QuoteRequestValues` and `QUOTE_REQUEST_DEFAULT_VALUES` from `@/lib/quote-request-schema`
  - `submitQuoteRequest(values: QuoteRequestValues): Promise<SubmitQuoteRequestResult>` from `@/lib/quote-request-submit`
  - `QuoteRequestForm` from `@/components/landing/quote-request-form`
  - Route `/get-a-quote`, and a 308 redirect from `/request-a-job`

- [ ] **Step 1: Write the failing test**

`tests/unit/quote-request.test.ts`:
```ts
import { describe, expect, it } from "vitest"
import { quoteRequestSchema, QUOTE_REQUEST_DEFAULT_VALUES } from "@/lib/quote-request-schema"
import nextConfig from "@/next.config.mjs"

const valid = {
  ...QUOTE_REQUEST_DEFAULT_VALUES,
  fullName: "Jane Agent",
  email: "jane@example.com",
  phone: "0211234567",
  address: "Mount Maunganui",
  listingType: "residential",
  serviceInterest: "single-listing",
  timeline: "flexible",
}

describe("quote request", () => {
  it("accepts a valid request", () => {
    expect(quoteRequestSchema.safeParse(valid).success).toBe(true)
  })
  it("rejects a bad email", () => {
    expect(quoteRequestSchema.safeParse({ ...valid, email: "nope" }).success).toBe(false)
  })
  it("permanently redirects the old route", async () => {
    const redirects = await nextConfig.redirects()
    expect(redirects).toContainEqual({
      source: "/request-a-job",
      destination: "/get-a-quote",
      permanent: true,
    })
  })
})
```

- [ ] **Step 2: Run it and confirm it fails**

Run: `pnpm test tests/unit/quote-request.test.ts`
Expected: FAIL, "Failed to resolve import @/lib/quote-request-schema".

- [ ] **Step 3: Move the files with git**

```bash
mkdir -p app/get-a-quote
git mv app/request-a-job/page.tsx app/get-a-quote/page.tsx
git mv components/landing/job-request-form.tsx components/landing/quote-request-form.tsx
git mv lib/job-request-schema.ts lib/quote-request-schema.ts
git mv lib/job-request-submit.ts lib/quote-request-submit.ts
```

- [ ] **Step 4: Rename the identifiers in the moved files**

```bash
sed -i \
  -e 's/jobRequestSchema/quoteRequestSchema/g' \
  -e 's/JobRequestValues/QuoteRequestValues/g' \
  -e 's/JOB_REQUEST_DEFAULT_VALUES/QUOTE_REQUEST_DEFAULT_VALUES/g' \
  -e 's/SubmitJobRequestResult/SubmitQuoteRequestResult/g' \
  -e 's/submitJobRequest/submitQuoteRequest/g' \
  -e 's/JobRequestForm/QuoteRequestForm/g' \
  -e 's#@/lib/job-request-schema#@/lib/quote-request-schema#g' \
  -e 's#@/lib/job-request-submit#@/lib/quote-request-submit#g' \
  -e 's#@/components/landing/job-request-form#@/components/landing/quote-request-form#g' \
  -e 's/New Job Request — Evince/New Quote Request — Evince/' \
  lib/quote-request-schema.ts lib/quote-request-submit.ts \
  components/landing/quote-request-form.tsx app/get-a-quote/page.tsx
```

- [ ] **Step 5: Update the page copy in `app/get-a-quote/page.tsx`**

Change:
- `title: "Request a Job | Evince"` → `title: "Get a Quote | Evince"`
- `export default function RequestAJobPage()` → `export default function GetAQuotePage()`
- The eyebrow text `Request a Job` → `Get a Quote`

- [ ] **Step 6: Point every link at the new route**

```bash
grep -rl "/request-a-job" app components lib | xargs sed -i 's#/request-a-job#/get-a-quote#g'
```

- [ ] **Step 7: Add the redirect in `next.config.mjs`**

Replace the file with:
```js
/** @type {import('next').NextConfig} */
const nextConfig = {
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      { source: "/request-a-job", destination: "/get-a-quote", permanent: true },
    ]
  },
}

export default nextConfig
```

- [ ] **Step 8: Run the tests and grep**

Run: `pnpm test tests/unit/quote-request.test.ts`
Expected: 3 passed.

Run: `grep -rn "request-a-job\|job-request\|JobRequest" app components lib next.config.mjs`
Expected: only the `source: "/request-a-job"` line in `next.config.mjs`.

- [ ] **Step 9: Check it manually**

Run `pnpm dev`, then open http://localhost:3000/request-a-job. It should land on `/get-a-quote` with the eyebrow "Get a Quote". Fill in the form with test data, but **don't submit** unless the user agrees (it emails the business).

- [ ] **Step 10: Commit**

```bash
git add -A app components lib next.config.mjs tests/unit/quote-request.test.ts
git commit -m "feat: rename request-a-job to get-a-quote with permanent redirect

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 4: Site shell (smooth scroll, logo, buttons, header, footer)

**Files:**
- Create: `lib/site-nav.ts`, `tests/unit/site-nav.test.ts`, `components/site/smooth-scroll.tsx`, `components/site/use-scroll-to.ts`, `components/site/use-active-section.ts`, `components/site/logo.tsx`, `components/site/buttons.tsx`, `components/site/header.tsx`, `components/site/footer.tsx`
- Modify: `app/layout.tsx`, `app/page.tsx`, `app/pricing/page.tsx`, `app/get-a-quote/page.tsx`
- Delete: `components/landing/header.tsx`, `components/landing/footer.tsx`

**Interfaces:**
- Consumes: `HEADER_OFFSET`, `EASE_OUT` from `@/lib/motion`
- Produces:
  - `NAV_LINKS: NavLink[]` (`{ label: string; href: string; sectionId?: string }`), `QUOTE_HREF = "/get-a-quote"`, `QUOTE_LABEL = "Get a Quote"`, `LEGAL_LINKS`, `CONTACT` (`{ email: string; linkedin: string }`)
  - `useScrollTo(): (id: string) => void`, which smooth-scrolls to `#id` with the header offset (Lenis when active, native otherwise)
  - `useActiveSection(ids: string[]): string | null`
  - `<LogoMark size?: number className?: string />` (placeholder SVG, `viewBox="0 0 40 40"`)
  - `<PrimaryCta size?: "md" | "lg" className?: string href?: string>` (label is always "Get a Quote") and `<SecondaryButton href: string className?: string>{children}</SecondaryButton>`
  - `<Header />`, `<Footer />`, `<SmoothScroll>{children}</SmoothScroll>`

- [ ] **Step 1: Write the failing test**

`tests/unit/site-nav.test.ts`:
```ts
import { describe, expect, it } from "vitest"
import { NAV_LINKS, QUOTE_HREF, QUOTE_LABEL, LEGAL_LINKS, CONTACT } from "@/lib/site-nav"

describe("site nav config", () => {
  it("has the four nav links in order", () => {
    expect(NAV_LINKS.map((l) => [l.label, l.href])).toEqual([
      ["How It Works", "/#how"],
      ["What You Get", "/#what-you-get"],
      ["Recent Work", "/recent-work"],
      ["About Us", "/about"],
    ])
  })
  it("anchors know their section ids", () => {
    expect(NAV_LINKS[0].sectionId).toBe("how")
    expect(NAV_LINKS[1].sectionId).toBe("what-you-get")
  })
  it("uses the single CTA wording and route", () => {
    expect(QUOTE_LABEL).toBe("Get a Quote")
    expect(QUOTE_HREF).toBe("/get-a-quote")
  })
  it("links the legal pages", () => {
    expect(LEGAL_LINKS).toEqual([
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
    ])
  })
  it("has a contact email", () => {
    expect(CONTACT.email).toBe("evince.help@gmail.com")
  })
})
```

- [ ] **Step 2: Run it and confirm it fails**

Run: `pnpm test tests/unit/site-nav.test.ts`
Expected: FAIL, "Failed to resolve import @/lib/site-nav".

- [ ] **Step 3: Implement `lib/site-nav.ts`**

```ts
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
```

- [ ] **Step 4: Run the test and confirm it passes**

Run: `pnpm test tests/unit/site-nav.test.ts`
Expected: 5 passed.

- [ ] **Step 5: Create `components/site/smooth-scroll.tsx`**

```tsx
"use client"

import { ReactLenis } from "lenis/react"
import "lenis/dist/lenis.css"
import { useReducedMotion } from "framer-motion"

export function SmoothScroll({ children }: { children: React.ReactNode }) {
  const reduce = useReducedMotion()
  if (reduce) return <>{children}</>
  return (
    <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
      {children}
    </ReactLenis>
  )
}
```

- [ ] **Step 6: Create `components/site/use-scroll-to.ts`**

```ts
"use client"

import { useCallback } from "react"
import { useLenis } from "lenis/react"
import { HEADER_OFFSET } from "@/lib/motion"

export function useScrollTo() {
  const lenis = useLenis()
  return useCallback(
    (id: string) => {
      const el = document.getElementById(id)
      if (!el) return
      if (lenis) {
        lenis.scrollTo(el, { offset: -HEADER_OFFSET })
      } else {
        const top = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET
        window.scrollTo({ top, behavior: "smooth" })
      }
      history.replaceState(null, "", `#${id}`)
    },
    [lenis],
  )
}
```

- [ ] **Step 7: Create `components/site/use-active-section.ts`**

```ts
"use client"

import { useEffect, useState } from "react"

/** Returns the id of the section currently crossing the upper-middle of the viewport. */
export function useActiveSection(ids: string[]) {
  const [active, setActive] = useState<string | null>(null)
  const key = ids.join(",")

  useEffect(() => {
    const els = key.split(",").map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[]
    if (els.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.id
          if (entry.isIntersecting) setActive(id)
          else setActive((prev) => (prev === id ? null : prev))
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])

  return active
}
```

- [ ] **Step 8: Create `components/site/logo.tsx` (placeholder until the owner's SVG arrives)**

```tsx
/**
 * PLACEHOLDER mark: swap the two paths for the real logo SVG when supplied (spec §8).
 * The loader animates these same two shapes (ring + mark), so keep that structure.
 */
export const LOGO_RING = { cx: 20, cy: 20, r: 17 }
export const LOGO_MARK_PATH = "M26 13H15v14h11M15 20h9"

export function LogoMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden>
      <circle {...LOGO_RING} fill="none" stroke="var(--primary)" strokeWidth={3} />
      <path d={LOGO_MARK_PATH} fill="none" stroke="var(--ink)" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
```

- [ ] **Step 9: Create `components/site/buttons.tsx`**

```tsx
"use client"

import Link from "next/link"
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion"
import { QUOTE_HREF, QUOTE_LABEL } from "@/lib/site-nav"
import { cn } from "@/lib/utils"

const MotionLink = motion.create(Link)

/** The one bold CTA: ink, teal glow on hover, gentle magnetic pull (max 6px). */
export function PrimaryCta({
  size = "md",
  className,
  href = QUOTE_HREF,
  onClick,
}: {
  size?: "md" | "lg"
  className?: string
  href?: string
  onClick?: () => void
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
        "shadow-[0_14px_30px_-12px_rgba(26,26,26,.5)] transition-[box-shadow,transform] duration-300",
        "hover:-translate-y-0.5 hover:shadow-[0_18px_40px_-10px_rgba(57,153,142,.65)]",
        size === "lg" ? "px-8 py-4 text-lg" : "px-5 py-2.5 text-sm",
        className,
      )}
    >
      {QUOTE_LABEL}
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
```

- [ ] **Step 10: Create `components/site/header.tsx`**

```tsx
"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { AnimatePresence, motion } from "framer-motion"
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
              {isActive(link) && (
                <motion.span
                  layoutId="nav-dot"
                  className="absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-primary"
                />
              )}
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
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: EASE_OUT }}
            className="overflow-hidden border-t border-border bg-card md:hidden"
          >
            <div className="flex flex-col gap-4 px-6 py-5">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, ease: EASE_OUT }}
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
```

- [ ] **Step 11: Create `components/site/footer.tsx`**

```tsx
import Link from "next/link"
import { Mail, Linkedin } from "lucide-react"
import { NAV_LINKS, LEGAL_LINKS, CONTACT, QUOTE_HREF, QUOTE_LABEL } from "@/lib/site-nav"
import { LogoMark } from "./logo"

export function Footer() {
  const pageLinks = [...NAV_LINKS, { label: QUOTE_LABEL, href: QUOTE_HREF }]
  return (
    <footer className="border-t border-border bg-card">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Link href="/" className="flex items-center gap-2.5 font-serif text-2xl text-foreground">
            <LogoMark size={32} />
            Evince
          </Link>
          <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
            Cinematic property videos crafted from your listing photos.
          </p>
          <div className="mt-5 flex items-center gap-4">
            <a href={`mailto:${CONTACT.email}`} aria-label="Email us" className="text-muted-foreground transition-colors hover:text-primary">
              <Mail size={18} />
            </a>
            {CONTACT.linkedin && (
              <a href={CONTACT.linkedin} aria-label="Evince on LinkedIn" className="text-muted-foreground transition-colors hover:text-primary">
                <Linkedin size={18} />
              </a>
            )}
          </div>
        </div>
        <nav aria-label="Pages">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Pages</p>
          <ul className="space-y-2.5 text-sm">
            {pageLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted-foreground transition-colors hover:text-primary">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Legal">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-primary">Legal</p>
          <ul className="space-y-2.5 text-sm">
            {LEGAL_LINKS.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-muted-foreground transition-colors hover:text-primary">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-border px-6 py-6">
        <p className="mx-auto max-w-6xl text-sm text-muted-foreground">© 2026 Evince. All rights reserved.</p>
      </div>
    </footer>
  )
}
```

- [ ] **Step 12: Wire in the shell and swap the old header/footer**

In `app/layout.tsx`, import `SmoothScroll` and wrap the body content:
```tsx
      <body className="font-sans antialiased" suppressHydrationWarning>
        <SmoothScroll>{children}</SmoothScroll>
        <GrainOverlay />
        <Analytics />
      </body>
```

In `app/page.tsx`, `app/pricing/page.tsx` and `app/get-a-quote/page.tsx`, replace the two imports:
```ts
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
```

Then delete the old files:
```bash
git rm components/landing/header.tsx components/landing/footer.tsx
```

- [ ] **Step 13: Type-check, test and look at it**

Run: `pnpm typecheck && pnpm test`
Expected: no errors in the new files, and all tests pass.

Run `pnpm dev` and check at 1280px and 375px wide:
- The logo mark is left of "Evince".
- The links read How It Works · What You Get · Recent Work · About Us, followed by a bold ink **Get a Quote** that glows teal and drifts slightly toward the cursor.
- On `/`, clicking "How It Works" smooth-scrolls to the old `#how` section, and the teal dot appears under the link.
- The mobile menu animates open, and its links work.
- The footer shows the logo, Pages, Legal and © 2026.

- [ ] **Step 14: Commit**

```bash
git add -A lib/site-nav.ts tests/unit/site-nav.test.ts components/site app components/landing
git commit -m "feat: new site shell with Lenis, logo slot, header nav and footer

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 5: Coming-soon stubs and legal pages

**Files:**
- Create: `components/site/coming-soon.tsx`, `components/site/legal-page.tsx`, `app/recent-work/page.tsx`, `app/about/page.tsx`, `app/privacy/page.tsx`, `app/terms/page.tsx`

**Interfaces:**
- Consumes: `Header`, `Footer`, `PrimaryCta`, `CONTACT`
- Produces: `<ComingSoon eyebrow: string title: string body: string />`, `<LegalPage title: string updated: string>{children}</LegalPage>`

- [ ] **Step 1: Create `components/site/coming-soon.tsx`**

```tsx
import { Header } from "./header"
import { Footer } from "./footer"
import { PrimaryCta } from "./buttons"

export function ComingSoon({ eyebrow, title, body }: { eyebrow: string; title: string; body: string }) {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main className="flex min-h-[80vh] items-center px-6 pt-32 pb-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-primary">{eyebrow}</p>
          <h1 className="font-serif text-4xl text-balance md:text-6xl">{title}</h1>
          <p className="mx-auto mt-5 max-w-xl leading-relaxed text-muted-foreground">{body}</p>
          <div className="mt-10">
            <PrimaryCta size="lg" />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  )
}
```

- [ ] **Step 2: Create the two stub pages**

`app/recent-work/page.tsx`:
```tsx
import type { Metadata } from "next"
import { ComingSoon } from "@/components/site/coming-soon"

export const metadata: Metadata = { title: "Recent Work | Evince" }

export default function RecentWorkPage() {
  return (
    <ComingSoon
      eyebrow="Recent Work"
      title="More films are on their way"
      body="We're putting together a full gallery of our latest property films. In the meantime, tell us about your listing."
    />
  )
}
```

`app/about/page.tsx`:
```tsx
import type { Metadata } from "next"
import { ComingSoon } from "@/components/site/coming-soon"

export const metadata: Metadata = { title: "About Us | Evince" }

export default function AboutPage() {
  return (
    <ComingSoon
      eyebrow="About Us"
      title="The team behind Evince"
      body="Our story, our team and why we do what we do. This page is coming soon."
    />
  )
}
```

- [ ] **Step 3: Create `components/site/legal-page.tsx`**

```tsx
import { Header } from "./header"
import { Footer } from "./footer"

export function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main className="px-6 pt-32 pb-24 md:pt-40">
        <article className="mx-auto max-w-3xl [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:font-serif [&_h2]:text-2xl [&_p]:mb-4 [&_p]:leading-relaxed [&_p]:text-muted-foreground [&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mb-1.5 [&_li]:text-muted-foreground [&_a]:text-primary [&_a]:underline">
          <p className="!mb-4 text-sm font-semibold uppercase tracking-[0.2em] !text-primary">Legal</p>
          <h1 className="font-serif text-4xl md:text-5xl">{title}</h1>
          <p className="mt-3 text-sm">Last updated: {updated}</p>
          {children}
        </article>
      </main>
      <Footer />
    </div>
  )
}
```

- [ ] **Step 4: Create `app/privacy/page.tsx` (draft for owner review)**

```tsx
import type { Metadata } from "next"
import { LegalPage } from "@/components/site/legal-page"
import { CONTACT } from "@/lib/site-nav"

export const metadata: Metadata = { title: "Privacy Policy | Evince" }

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="25 September 2026">
      <p>
        Evince (&ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your privacy. This policy explains what personal
        information we collect through evincevideos.co.nz, how we use it, and your rights under the New Zealand
        Privacy Act 2020.
      </p>
      <h2>What we collect</h2>
      <ul>
        <li>Details you give us in the Get a Quote form: your name, email, phone number, agency, property address, listing details, links to your photos or floor plans, and any notes.</li>
        <li>Anonymous usage data (pages visited, device type) collected by Vercel Analytics to help us improve the site. It does not use cookies to track you across other websites.</li>
        <li>A small session cookie that remembers whether you&rsquo;ve already seen one of our homepage animations. It contains no personal information and expires when you close your browser.</li>
      </ul>
      <h2>How we use it</h2>
      <p>
        We use your details only to respond to your enquiry, prepare quotes, deliver our services and keep in touch
        about your project. We don&rsquo;t sell your information or share it for marketing.
      </p>
      <h2>Who we share it with</h2>
      <p>
        Quote form submissions are delivered to us by Web3Forms, and the website is hosted by Vercel. These providers
        process information on our behalf and may store it outside New Zealand. We take reasonable steps to make sure
        they protect it appropriately.
      </p>
      <h2>Storage and security</h2>
      <p>
        We keep your information only as long as we need it for the purposes above or as required by law, and we
        take reasonable steps to keep it secure.
      </p>
      <h2>Your rights</h2>
      <p>
        You can ask to see the personal information we hold about you and ask us to correct it. Email us at{" "}
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>. If you&rsquo;re not happy with how we&rsquo;ve
        handled your information, you can contact the Office of the Privacy Commissioner at privacy.org.nz.
      </p>
      <h2>Changes</h2>
      <p>We may update this policy from time to time. The latest version will always be on this page.</p>
    </LegalPage>
  )
}
```

- [ ] **Step 5: Create `app/terms/page.tsx` (draft for owner review)**

```tsx
import type { Metadata } from "next"
import { LegalPage } from "@/components/site/legal-page"
import { CONTACT } from "@/lib/site-nav"

export const metadata: Metadata = { title: "Terms & Conditions | Evince" }

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" updated="25 September 2026">
      <p>
        These terms apply to your use of evincevideos.co.nz and to the property video services provided by Evince.
        By using the site or engaging our services, you agree to them.
      </p>
      <h2>Our services</h2>
      <p>
        Evince creates cinematic property videos, visual enhancements and social media cuts from listing photos and
        floor plans you supply. The scope, price and timeline for each job are confirmed in writing before we start.
      </p>
      <h2>Your materials</h2>
      <p>
        You confirm that you own, or have permission to use, the photos, floor plans and other materials you send us,
        and that we may use them to create your deliverables.
      </p>
      <h2>Deliverables and use</h2>
      <p>
        Once paid for, you may use the delivered videos and images to market the property on listing sites, social
        media, advertising and your own channels. Unless you ask us not to, we may show your deliverables in our
        portfolio and marketing.
      </p>
      <h2>Payment</h2>
      <p>Payment terms are set out in your quote. Deliverables are released once payment has been received.</p>
      <h2>Revisions</h2>
      <p>Each quote includes the number of revision rounds agreed. Additional changes may be charged separately.</p>
      <h2>Liability</h2>
      <p>
        We take care to deliver high-quality work but provide the website &ldquo;as is&rdquo;. To the extent permitted
        by law, including the Consumer Guarantees Act 1993 where it applies, our liability is limited to the amount
        you paid for the relevant service.
      </p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of New Zealand.</p>
      <h2>Contact</h2>
      <p>
        Questions about these terms? Email <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>.
      </p>
    </LegalPage>
  )
}
```

- [ ] **Step 6: Build and check**

Run: `pnpm typecheck && pnpm build`
Expected: the build succeeds and lists `/recent-work`, `/about`, `/privacy`, `/terms` and `/get-a-quote`.

Run `pnpm dev` and visit each of the four new routes. Each should show the shared header and footer, styled headings, and a working Get a Quote button on the stubs.

- [ ] **Step 7: Commit**

```bash
git add components/site/coming-soon.tsx components/site/legal-page.tsx app/recent-work app/about app/privacy app/terms
git commit -m "feat: add coming-soon stubs and draft privacy and terms pages

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 6: Loader + leaf gust

Reference: `docs/superpowers/specs/prototypes/loader-leaves.html` (spec §4.1).

**Files:**
- Create: `lib/leaf-physics.ts`, `tests/unit/leaf-physics.test.ts`, `components/site/loader/use-revealed.ts`, `components/site/loader/leaf-gust.tsx`, `components/site/loader/loader.tsx`
- Modify: `app/globals.css`, `app/layout.tsx`

**Interfaces:**
- Consumes: `segment`, `easeInOutCubic` (`@/lib/motion`), `LOGO_RING`, `LOGO_MARK_PATH` (`@/components/site/logo`)
- Produces:
  - From `lib/leaf-physics.ts`: `Leaf`, `LEAF_COLORS`, `BASE_WIDTH`, `GUST_START_S = 2`, `REVEAL_AT = 0.45`, `GUST_MAX_S = 3`, `leafCountFor(width)`, `spawnLeaves(count, width, height, rng?)`, `stepLeaf(leaf, t, dt, scale)`, `isLeafGone(leaf, width, height)`, `wipeProgress(t)`, `wipeMask(progress)`, `scaleFor(width)`
  - `useRevealed(): boolean`, which becomes true once the loader has revealed the page (immediately on later client navigations). Also `markRevealed()`.
  - `<Loader />`, whose overlay has `data-loader` (used by e2e tests)

- [ ] **Step 1: Write the failing test**

`tests/unit/leaf-physics.test.ts`:
```ts
import { describe, expect, it } from "vitest"
import {
  spawnLeaves, stepLeaf, isLeafGone, wipeProgress, wipeMask, leafCountFor, scaleFor,
  GUST_START_S, REVEAL_AT, GUST_MAX_S,
} from "@/lib/leaf-physics"

// Deterministic RNG so the physics is reproducible.
function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function simulate(width: number, height: number, seed: number, seconds: number) {
  const leaves = spawnLeaves(leafCountFor(width), width, height, mulberry32(seed))
  const scale = scaleFor(width)
  const dt = 1 / 60
  for (let t = dt; t <= seconds; t += dt) leaves.forEach((l) => stepLeaf(l, t, dt, scale))
  return leaves
}

describe("leaf physics", () => {
  it("uses the spec timings", () => {
    expect(GUST_START_S).toBe(2)
    expect(REVEAL_AT).toBe(0.45)
    expect(GUST_MAX_S).toBe(3)
  })

  it("spawns fewer leaves on small screens", () => {
    expect(leafCountFor(375)).toBe(40)
    expect(leafCountFor(1280)).toBe(70)
  })

  it("spawns every leaf off-screen beyond the top or right edge", () => {
    const leaves = spawnLeaves(70, 1280, 800, mulberry32(1))
    expect(leaves).toHaveLength(70)
    for (const l of leaves) expect(l.y < 0 || l.x > 1280).toBe(true)
  })

  it("blows leaves toward the bottom-left", () => {
    const start = spawnLeaves(70, 1280, 800, mulberry32(7))
    const end = simulate(1280, 800, 7, 1)
    const movedLeft = end.filter((l, i) => l.x < start[i].x).length
    const movedDown = end.filter((l, i) => l.y > start[i].y).length
    expect(movedLeft).toBe(70)
    expect(movedDown).toBe(70)
  })

  it.each([[375, 812], [1280, 800], [1920, 1080], [2560, 1440]])(
    "clears the screen within 2.6s at %ix%i",
    (w, h) => {
      for (const seed of [1, 7, 42]) {
        const leaves = simulate(w, h, seed, 2.6)
        expect(leaves.every((l) => isLeafGone(l, w, h))).toBe(true)
      }
    },
  )

  it("wipes the loader from 0.18s to 1.23s into the gust", () => {
    expect(wipeProgress(0)).toBe(0)
    expect(wipeProgress(0.18)).toBe(0)
    expect(wipeProgress(0.705)).toBeCloseTo(0.5, 2)
    expect(wipeProgress(1.23)).toBe(1)
  })

  it("builds a diagonal top-right to bottom-left mask", () => {
    expect(wipeMask(0)).toBe("linear-gradient(to bottom left, transparent -15%, #000 -1%)")
    expect(wipeMask(1)).toBe("linear-gradient(to bottom left, transparent 120%, #000 134%)")
  })
})
```

- [ ] **Step 2: Run it and confirm it fails**

Run: `pnpm test tests/unit/leaf-physics.test.ts`
Expected: FAIL, "Failed to resolve import @/lib/leaf-physics".

- [ ] **Step 3: Implement `lib/leaf-physics.ts`**

```ts
import { easeInOutCubic, segment } from "./motion"

/** Front/back colour pairs from the Evince palette. */
export const LEAF_COLORS: ReadonlyArray<readonly [string, string]> = [
  ["#39998e", "#2d7a71"],
  ["#2d7a71", "#1f5f58"],
  ["#7fbfb5", "#5fa79c"],
  ["#ffdc7c", "#e8b94f"],
  ["#e8b04a", "#c98f2c"],
  ["#a8d5cd", "#86bdb3"],
]

const WIND = { x: -1150, y: 560, drag: 2.6, gravity: 260 }
/** The prototype was tuned on a 900px-wide stage; forces scale with viewport width. */
export const BASE_WIDTH = 900
export const GUST_START_S = 2
export const REVEAL_AT = 0.45
export const GUST_MAX_S = 3
const WIPE_START_S = 0.18
const WIPE_DURATION_S = 1.05

export type Leaf = {
  x: number; y: number; vx: number; vy: number
  rot: number; spin: number; flip: number; flipSpeed: number
  size: number; color: number; delay: number; seed: number; flutter: number; curl: number
}

export const scaleFor = (width: number) => Math.max(0.8, Math.min(1.6, width / BASE_WIDTH))

export const leafCountFor = (width: number) => (width < 768 ? 40 : 70)

export function spawnLeaves(count: number, width: number, height: number, rng: () => number = Math.random): Leaf[] {
  const r = (a: number, b: number) => a + rng() * (b - a)
  const scale = scaleFor(width)
  return Array.from({ length: count }, () => {
    const onTop = rng() < 0.55
    const x = onTop ? r(width * 0.25, width + 120) : width + r(30, 220)
    const y = onTop ? -r(30, 220) : r(-120, height * 0.75)
    // Leaves nearest the top-right corner launch first.
    const dist = width - x + y
    return {
      x, y,
      vx: r(-500, -300) * scale,
      vy: r(100, 250) * scale,
      rot: r(0, Math.PI * 2),
      spin: r(-7, 7),
      flip: r(0, Math.PI * 2),
      flipSpeed: r(6, 14),
      size: r(9, 20) * scale,
      color: Math.floor(rng() * LEAF_COLORS.length),
      delay: Math.max(0, dist / 1400) + r(0, 0.25),
      seed: r(0, 100),
      flutter: r(40, 140) * scale,
      curl: r(-0.35, 0.35),
    }
  })
}

const gustFactor = (t: number) => 1 + 0.35 * Math.sin(t * 3.1) + 0.2 * Math.sin(t * 7.3)

/** Advances one leaf by dt seconds at gust time t (mutates). */
export function stepLeaf(leaf: Leaf, t: number, dt: number, scale: number) {
  if (t < leaf.delay) return
  const g = gustFactor(t)
  const k = WIND.drag * dt
  leaf.vx += (WIND.x * g * scale - leaf.vx) * k
  leaf.vy += (WIND.y * g * scale - leaf.vy) * k + WIND.gravity * scale * dt
  const flutter = Math.sin(t * 9 + leaf.seed) * leaf.flutter
  leaf.x += (leaf.vx + flutter * 0.55) * dt
  leaf.y += (leaf.vy + flutter) * dt
  leaf.rot += (leaf.spin + Math.sin(t * 5 + leaf.seed) * 3) * dt
  leaf.flip += leaf.flipSpeed * dt
}

/** A leaf is gone once it has left through the left or bottom edge. */
export const isLeafGone = (leaf: Leaf, _width: number, height: number) =>
  leaf.x < -80 || leaf.y > height + 80

export const wipeProgress = (t: number) =>
  easeInOutCubic(segment(t, WIPE_START_S, WIPE_START_S + WIPE_DURATION_S))

export function wipeMask(progress: number) {
  const f = Math.round((-15 + progress * 135) * 100) / 100
  return `linear-gradient(to bottom left, transparent ${f}%, #000 ${f + 14}%)`
}
```

- [ ] **Step 4: Run the test and confirm it passes**

Run: `pnpm test tests/unit/leaf-physics.test.ts`
Expected: all pass. The clearing check was pre-simulated for these sizes: the worst case clears at about 2.3s.

- [ ] **Step 5: Create `components/site/loader/use-revealed.ts`**

```ts
"use client"

import { useEffect, useState } from "react"

const REVEAL_EVENT = "evince:reveal"

/** Called by the loader when the wipe uncovers the page. */
export function markRevealed() {
  document.documentElement.dataset.revealed = "true"
  window.dispatchEvent(new Event(REVEAL_EVENT))
}

/** True once the loader has revealed the page (and immediately on later client navigations). */
export function useRevealed() {
  const [revealed, setRevealed] = useState(false)
  useEffect(() => {
    if (document.documentElement.dataset.revealed === "true") {
      setRevealed(true)
      return
    }
    const on = () => setRevealed(true)
    window.addEventListener(REVEAL_EVENT, on)
    return () => window.removeEventListener(REVEAL_EVENT, on)
  }, [])
  return revealed
}
```

- [ ] **Step 6: Create `components/site/loader/leaf-gust.tsx`**

```tsx
"use client"

import { useEffect, useRef } from "react"
import {
  LEAF_COLORS, GUST_MAX_S, type Leaf,
  spawnLeaves, stepLeaf, isLeafGone, wipeProgress, leafCountFor, scaleFor,
} from "@/lib/leaf-physics"

function drawLeaf(ctx: CanvasRenderingContext2D, leaf: Leaf) {
  const face = Math.cos(leaf.flip)
  const [front, back] = LEAF_COLORS[leaf.color]
  const s = leaf.size
  ctx.save()
  ctx.translate(leaf.x, leaf.y)
  ctx.rotate(leaf.rot)
  ctx.scale(1, Math.max(0.08, Math.abs(face))) // 3D flip
  ctx.beginPath()
  ctx.moveTo(-s, 0)
  ctx.bezierCurveTo(-s * 0.5, -s * (0.55 + leaf.curl * 0.2), s * 0.45, -s * 0.6, s, 0)
  ctx.bezierCurveTo(s * 0.45, s * 0.6, -s * 0.5, s * (0.55 - leaf.curl * 0.2), -s, 0)
  ctx.closePath()
  ctx.fillStyle = face > 0 ? front : back
  ctx.fill()
  ctx.strokeStyle = `rgba(255,255,255,${face > 0 ? 0.35 : 0.15})` // midrib
  ctx.lineWidth = 0.9
  ctx.beginPath()
  ctx.moveTo(-s * 0.85, 0)
  ctx.lineTo(s * 0.9, 0)
  ctx.stroke()
  ctx.strokeStyle = back // stem
  ctx.lineWidth = 1.2
  ctx.beginPath()
  ctx.moveTo(-s, 0)
  ctx.lineTo(-s * 1.35, s * 0.12)
  ctx.stroke()
  ctx.restore()
}

export function LeafGust({ onWipe, onDone }: { onWipe: (progress: number) => void; onDone: () => void }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const onWipeRef = useRef(onWipe)
  const onDoneRef = useRef(onDone)
  onWipeRef.current = onWipe
  onDoneRef.current = onDone

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas?.getContext("2d")
    if (!canvas || !ctx) {
      onDoneRef.current()
      return
    }
    const W = window.innerWidth
    const H = window.innerHeight
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    canvas.width = W * dpr
    canvas.height = H * dpr
    ctx.scale(dpr, dpr)

    const scale = scaleFor(W)
    const leaves = spawnLeaves(leafCountFor(W), W, H)
    const start = performance.now()
    let last = start
    let raf = 0

    const frame = (now: number) => {
      const t = (now - start) / 1000
      const dt = Math.min(0.033, (now - last) / 1000)
      last = now
      ctx.clearRect(0, 0, W, H)
      let alive = 0
      for (const leaf of leaves) {
        stepLeaf(leaf, t, dt, scale)
        if (!isLeafGone(leaf, W, H)) {
          alive++
          if (t >= leaf.delay) drawLeaf(ctx, leaf)
        }
      }
      const wipe = wipeProgress(t)
      onWipeRef.current(wipe)
      if (t < GUST_MAX_S && (alive > 0 || wipe < 1)) raf = requestAnimationFrame(frame)
      else onDoneRef.current()
    }
    raf = requestAnimationFrame(frame)
    return () => cancelAnimationFrame(raf)
  }, [])

  return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-[101] h-full w-full" />
}
```

- [ ] **Step 7: Add the loader CSS to the end of `app/globals.css`**

```css
/* ---------- Loader (spec §4.1) ---------- */
.site-loader {
  position: fixed; inset: 0; z-index: 100;
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 18px;
  background: radial-gradient(600px 300px at 50% 45%, #fffaf0, var(--background));
}
.site-loader .loader-ring,
.site-loader .loader-mark {
  stroke-dasharray: 1; stroke-dashoffset: 1;
  animation: loader-draw 1s cubic-bezier(.65,0,.35,1) forwards;
}
.site-loader .loader-mark { animation-delay: .25s; animation-duration: .8s; }
@keyframes loader-draw { to { stroke-dashoffset: 0; } }
.loader-word { display: flex; overflow: hidden; font-family: var(--font-dm-serif), Georgia, serif; font-size: 46px; line-height: 1.15; color: var(--ink); }
.loader-word span { display: inline-block; transform: translateY(110%); animation: loader-rise .5s cubic-bezier(.65,0,.35,1) forwards; }
@keyframes loader-rise { to { transform: none; } }
.loader-bar { width: 140px; height: 2px; border-radius: 2px; background: var(--border); overflow: hidden; }
.loader-bar i { display: block; height: 100%; background: linear-gradient(90deg, var(--primary), var(--secondary)); transform-origin: left; transform: scaleX(0); animation: loader-fill 2s linear forwards; }
@keyframes loader-fill { to { transform: scaleX(1); } }
.site-loader.is-fading { transition: opacity .4s ease; opacity: 0; }
@media (prefers-reduced-motion: reduce) {
  .site-loader * { animation-duration: .01s !important; animation-delay: 0s !important; }
}
```

- [ ] **Step 8: Create `components/site/loader/loader.tsx`**

```tsx
"use client"

import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "framer-motion"
import { useLenis } from "lenis/react"
import { GUST_START_S, REVEAL_AT, wipeMask } from "@/lib/leaf-physics"
import { LOGO_RING, LOGO_MARK_PATH } from "@/components/site/logo"
import { LeafGust } from "./leaf-gust"
import { markRevealed } from "./use-revealed"

type Phase = "loading" | "gust" | "fade" | "done"

/**
 * Plays on every full document load (first visit and reload). It lives in the root layout,
 * so client-side navigation never remounts it, and it never replays there.
 */
export function Loader() {
  const [phase, setPhase] = useState<Phase>("loading")
  const overlayRef = useRef<HTMLDivElement>(null)
  const revealedRef = useRef(false)
  const reduce = useReducedMotion()
  const reduceRef = useRef(reduce)
  reduceRef.current = reduce
  const lenis = useLenis()

  // Lock scrolling while the loader is up (≤ 2s).
  useEffect(() => {
    if (phase !== "loading") return
    const html = document.documentElement
    html.style.overflow = "hidden"
    lenis?.stop()
    return () => {
      html.style.overflow = ""
      lenis?.start()
    }
  }, [phase, lenis])

  // CSS animations started at first paint; start the gust 2s after navigation start.
  useEffect(() => {
    const wait = Math.max(0, GUST_START_S * 1000 - performance.now())
    const id = window.setTimeout(() => {
      if (reduceRef.current) {
        markRevealed()
        setPhase("fade")
        window.setTimeout(() => setPhase("done"), 400)
      } else {
        setPhase("gust")
      }
    }, wait)
    return () => window.clearTimeout(id)
  }, [])

  function handleWipe(progress: number) {
    const el = overlayRef.current
    if (el) {
      const mask = wipeMask(progress)
      el.style.maskImage = mask
      el.style.setProperty("-webkit-mask-image", mask)
    }
    if (!revealedRef.current && progress >= REVEAL_AT) {
      revealedRef.current = true
      markRevealed()
    }
  }

  if (phase === "done") return null

  return (
    <>
      <div ref={overlayRef} data-loader aria-hidden className={`site-loader${phase === "fade" ? " is-fading" : ""}`}>
        <div className="flex items-center gap-3.5">
          <svg width="58" height="58" viewBox="0 0 40 40">
            <circle className="loader-ring" pathLength={1} {...LOGO_RING} fill="none" stroke="var(--primary)" strokeWidth={2.4} strokeLinecap="round" transform="rotate(-90 20 20)" />
            <path className="loader-mark" pathLength={1} d={LOGO_MARK_PATH} fill="none" stroke="var(--ink)" strokeWidth={2.4} strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="loader-word">
            {"Evince".split("").map((ch, i) => (
              <span key={i} style={{ animationDelay: `${0.55 + i * 0.07}s` }}>{ch}</span>
            ))}
          </div>
        </div>
        <div className="loader-bar"><i /></div>
      </div>
      {phase === "gust" && <LeafGust onWipe={handleWipe} onDone={() => setPhase("done")} />}
    </>
  )
}
```

- [ ] **Step 9: Mount it in `app/layout.tsx`**

Import `Loader` from `@/components/site/loader/loader` and make the body:
```tsx
      <body className="font-sans antialiased" suppressHydrationWarning>
        <noscript>
          <style>{".site-loader{display:none}"}</style>
        </noscript>
        <SmoothScroll>
          {children}
          <Loader />
        </SmoothScroll>
        <GrainOverlay />
        <Analytics />
      </body>
```

- [ ] **Step 10: Check it against the prototype**

Run: `pnpm typecheck && pnpm test`
Expected: everything passes.

Run `pnpm dev` and open http://localhost:3000. Compare side by side with `prototypes/loader-leaves.html`:
- On cream, the ring draws, then the mark, then "Evince" rises letter by letter while the teal→butter line fills over 2s.
- At about 2s, leaves blow from the top-right to the bottom-left, fluttering and flipping, and the loader is wiped diagonally behind them.
- You can't scroll until the gust starts.
- Reload the page: it plays again.
- Click "Recent Work" in the nav, then the logo: it does **not** play.
- In DevTools, emulate `prefers-reduced-motion: reduce` and reload: there are no leaves, and the loader fades out after 2s.
- At 375px wide the gust is lighter (40 leaves).

- [ ] **Step 11: Commit**

```bash
git add lib/leaf-physics.ts tests/unit/leaf-physics.test.ts components/site/loader app/globals.css app/layout.tsx
git commit -m "feat: add loader with physics-driven leaf gust reveal

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 7: Hero

Reference: the hero in `prototypes/loader-leaves.html` (spec §5.1).

**Files:**
- Create: `components/home/hero.tsx`
- Modify: `app/globals.css`, `app/page.tsx`

**Interfaces:**
- Consumes: `useRevealed` (Task 6), `PrimaryCta` and `useScrollTo` (Task 4), `EASE_OUT` (Task 2)
- Produces: `<Hero />`. Its scroll cue targets the section with `id="work"` (Task 8 keeps that id).

- [ ] **Step 1: Add the scroll-cue CSS at the end of `app/globals.css`**

```css
/* ---------- Hero scroll cue ---------- */
.scroll-cue { position: relative; display: block; width: 22px; height: 34px; border: 2px solid #b9b1a3; border-radius: 12px; }
.scroll-cue::after { content: ""; position: absolute; left: 50%; top: 6px; width: 4px; height: 7px; margin-left: -2px; border-radius: 2px; background: var(--primary); animation: cue 1.6s ease-in-out infinite; }
@keyframes cue { 0% { transform: translateY(0); opacity: 1; } 70% { transform: translateY(11px); opacity: 0; } 100% { opacity: 0; } }
@media (prefers-reduced-motion: reduce) { .scroll-cue::after { animation: none; } }
```

- [ ] **Step 2: Create `components/home/hero.tsx`**

```tsx
"use client"

import Image from "next/image"
import { motion, useReducedMotion, useScroll, useTransform, type Variants } from "framer-motion"
import { PrimaryCta } from "@/components/site/buttons"
import { useRevealed } from "@/components/site/loader/use-revealed"
import { useScrollTo } from "@/components/site/use-scroll-to"
import { EASE_OUT } from "@/lib/motion"

export function Hero() {
  const revealed = useRevealed()
  const reduce = useReducedMotion()
  const scrollTo = useScrollTo()
  const { scrollY } = useScroll()
  const bgY = useTransform(scrollY, [0, 500], [0, 150])

  const rise: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 22 },
    shown: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.8, delay: i * 0.1, ease: EASE_OUT } }),
  }
  const anim = { variants: rise, initial: "hidden", animate: revealed ? "shown" : "hidden" } as const

  return (
    <section className="relative flex min-h-[92svh] items-center overflow-hidden px-6 pt-32 pb-28">
      <motion.div className="absolute inset-0 z-0" style={{ y: reduce ? 0 : bgY }}>
        <Image
          src="/images/hero-property.jpg"
          alt="Luxury property interior with warm golden sunlight"
          fill
          priority
          sizes="100vw"
          className="scale-110 object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/90 via-background/70 to-background" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        <motion.p {...anim} custom={0} className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-primary">
          Cinematic Property Videos
        </motion.p>
        <motion.h1 {...anim} custom={1} className="font-serif text-4xl leading-tight text-balance text-foreground md:text-6xl lg:text-7xl">
          First impressions become emotional connections
        </motion.h1>
        <motion.p {...anim} custom={2} className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-pretty text-muted-foreground md:text-xl">
          Cinematic property videos crafted from your listing photos. Let buyers feel the space before they step inside.
        </motion.p>
        <motion.div {...anim} custom={3} className="mt-10">
          <PrimaryCta size="lg" />
        </motion.div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <motion.button {...anim} custom={6} type="button" onClick={() => scrollTo("work")} aria-label="Scroll to recent work" className="p-2">
          <span className="scroll-cue" />
        </motion.button>
      </div>
    </section>
  )
}
```

- [ ] **Step 3: Swap it into `app/page.tsx`**

Replace `import { Hero } from "@/components/landing/hero"` with `import { Hero } from "@/components/home/hero"`.

- [ ] **Step 4: Check it against the prototype**

Run: `pnpm typecheck`, then `pnpm dev`.
- On load, the hero content stays hidden under the loader. As the leaves wipe past (about 45% through), the eyebrow, H1, subcopy, **Get a Quote** and scroll cue rise in about 0.1s apart.
- The copy matches the old hero word for word, and there is only one button.
- The background parallaxes on scroll.
- Clicking the cue smooth-scrolls to Recent Work.
- Navigating to `/about` and back to `/` via the logo shows the hero immediately, with no loader.

- [ ] **Step 5: Commit**

```bash
git add components/home/hero.tsx app/globals.css app/page.tsx
git commit -m "feat: rebuild hero with single Get a Quote CTA and loader-synced entrance

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 8: Recent Work carousel

Spec §5.2.

**Files:**
- Create: `lib/projects.ts`, `lib/carousel.ts`, `tests/unit/projects.test.ts`, `tests/unit/carousel.test.ts`, `scripts/fetch-vimeo-posters.mjs`, `public/images/work/*.jpg` (downloaded), `components/home/vimeo-player.tsx`, `components/home/recent-work-carousel.tsx`
- Modify: `app/globals.css`, `app/page.tsx`
- Delete: `components/landing/recent-work.tsx`

**Interfaces:**
- Consumes: `SecondaryButton` (Task 4), `EASE_IN_OUT` (Task 2), `ScrollReveal` (`@/components/landing/scroll-reveal`, existing)
- Produces:
  - `type Project = { id: string; title: string; location: string; vimeoId: string; poster: string }`, `PROJECTS`, `FEATURED_FILM_ID`, `getProject(id): Project`, `SOCIAL_PHONE_VIDEO: { src: string; poster: string } | null`
  - `type Slot = "left" | "center" | "right"`, `slotFor(index, active, count): Slot`, `stepIndex(active, dir: 1 | -1, count): number`, `pillOrder(active, count): number[]`
  - `<VimeoPlayer vimeoId poster title controls? className? />`, which Task 12 reuses for the featured film
  - `<RecentWorkCarousel />` with `id="work"`

- [ ] **Step 1: Write the failing tests**

`tests/unit/projects.test.ts`:
```ts
import { describe, expect, it } from "vitest"
import { PROJECTS, FEATURED_FILM_ID, getProject, SOCIAL_PHONE_VIDEO } from "@/lib/projects"

describe("projects", () => {
  it("keeps the three films, labels and Vimeo ids", () => {
    expect(PROJECTS.map((p) => [p.title, p.location, p.vimeoId])).toEqual([
      ["Modern Family Residence", "Mount Maunganui", "1211906415"],
      ["Boutique Hotel Experience", "New Plymouth", "1161372252"],
      ["Rural Lifestyle Estate", "Taranaki", "1167588372"],
    ])
  })
  it("has a local poster per film", () => {
    for (const p of PROJECTS) expect(p.poster).toBe(`/images/work/${p.id}.jpg`)
  })
  it("resolves the featured film", () => {
    expect(getProject(FEATURED_FILM_ID).title).toBe("Modern Family Residence")
    expect(() => getProject("nope")).toThrow()
  })
  it("has no social phone video until the owner supplies one", () => {
    expect(SOCIAL_PHONE_VIDEO).toBeNull()
  })
})
```

`tests/unit/carousel.test.ts`:
```ts
import { describe, expect, it } from "vitest"
import { slotFor, stepIndex, pillOrder } from "@/lib/carousel"

describe("carousel maths", () => {
  it("puts the active card in the centre, next on the right, previous on the left", () => {
    expect([0, 1, 2].map((i) => slotFor(i, 0, 3))).toEqual(["center", "right", "left"])
    expect([0, 1, 2].map((i) => slotFor(i, 2, 3))).toEqual(["right", "left", "center"])
  })
  it("steps with wrap-around", () => {
    expect(stepIndex(2, 1, 3)).toBe(0)
    expect(stepIndex(0, -1, 3)).toBe(2)
  })
  it("orders pills to mirror the cards (left, centre, right)", () => {
    expect(pillOrder(0, 3)).toEqual([2, 0, 1])
    expect(pillOrder(1, 3)).toEqual([0, 1, 2])
  })
})
```

- [ ] **Step 2: Run them and confirm they fail**

Run: `pnpm test tests/unit/projects.test.ts tests/unit/carousel.test.ts`
Expected: FAIL (the modules can't be resolved).

- [ ] **Step 3: Implement `lib/projects.ts`**

```ts
export type Project = { id: string; title: string; location: string; vimeoId: string; poster: string }

export const PROJECTS: Project[] = [
  { id: "modern-family-residence", title: "Modern Family Residence", location: "Mount Maunganui", vimeoId: "1211906415", poster: "/images/work/modern-family-residence.jpg" },
  { id: "boutique-hotel-experience", title: "Boutique Hotel Experience", location: "New Plymouth", vimeoId: "1161372252", poster: "/images/work/boutique-hotel-experience.jpg" },
  { id: "rural-lifestyle-estate", title: "Rural Lifestyle Estate", location: "Taranaki", vimeoId: "1167588372", poster: "/images/work/rural-lifestyle-estate.jpg" },
]

/** The film shown large in "What You Get". Change the id to swap it. */
export const FEATURED_FILM_ID = "modern-family-residence"

export function getProject(id: string): Project {
  const project = PROJECTS.find((p) => p.id === id)
  if (!project) throw new Error(`Unknown project: ${id}`)
  return project
}

/** Social Media phone video: the owner will supply a 16:9 MP4 + poster (spec §8). null = placeholder scene. */
export const SOCIAL_PHONE_VIDEO: { src: string; poster: string } | null = null
```

- [ ] **Step 4: Implement `lib/carousel.ts`**

```ts
export type Slot = "left" | "center" | "right"

export function slotFor(index: number, active: number, count: number): Slot {
  const offset = (index - active + count) % count
  if (offset === 0) return "center"
  return offset === 1 ? "right" : "left"
}

export const stepIndex = (active: number, dir: 1 | -1, count: number) => (active + dir + count) % count

/** Pill order mirrors the cards: [left, centre, right]. */
export const pillOrder = (active: number, count: number) => [
  stepIndex(active, -1, count),
  active,
  stepIndex(active, 1, count),
]
```

- [ ] **Step 5: Run the tests and confirm they pass**

Run: `pnpm test tests/unit/projects.test.ts tests/unit/carousel.test.ts`
Expected: 7 passed.

- [ ] **Step 6: Create `scripts/fetch-vimeo-posters.mjs` and download the posters**

```js
// Downloads each film's Vimeo thumbnail (1280px) as a static poster.
// Keep this list in sync with lib/projects.ts.
import { mkdir, writeFile } from "node:fs/promises"

const FILMS = {
  "modern-family-residence": "1211906415",
  "boutique-hotel-experience": "1161372252",
  "rural-lifestyle-estate": "1167588372",
}

await mkdir("public/images/work", { recursive: true })
for (const [slug, id] of Object.entries(FILMS)) {
  const meta = await (await fetch(`https://vimeo.com/api/oembed.json?url=https://vimeo.com/${id}&width=1280`)).json()
  const image = await fetch(meta.thumbnail_url)
  if (!image.ok) throw new Error(`Poster download failed for ${slug}: ${image.status}`)
  await writeFile(`public/images/work/${slug}.jpg`, Buffer.from(await image.arrayBuffer()))
  console.log(`saved ${slug} (${meta.width}x${meta.height})`)
}
```

Run: `node scripts/fetch-vimeo-posters.mjs`
Expected: three "saved …" lines, and `public/images/work/` contains 3 JPGs, each roughly 1280×850.

- [ ] **Step 7: Add the Vimeo fill CSS at the end of `app/globals.css`**

```css
/* ---------- Vimeo: crop letterboxing, player chrome is ours ---------- */
.vimeo-fill iframe { position: absolute; inset: 0; width: 100%; height: 100%; transform: scale(1.35); transform-origin: center; pointer-events: none; }
```

- [ ] **Step 8: Create `components/home/vimeo-player.tsx`**

```tsx
"use client"

import { useEffect, useRef, useState } from "react"
import Image from "next/image"
import Player from "@vimeo/player"
import { Maximize2, Volume2, VolumeX } from "lucide-react"
import { cn } from "@/lib/utils"

/** Muted, looping, chrome-less Vimeo film with our own sound + fullscreen controls. */
export function VimeoPlayer({
  vimeoId,
  poster,
  title,
  controls = true,
  className,
}: {
  vimeoId: string
  poster: string
  title: string
  controls?: boolean
  className?: string
}) {
  const hostRef = useRef<HTMLDivElement>(null)
  const playerRef = useRef<Player | null>(null)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return
    setPlaying(false)
    setMuted(true)
    const player = new Player(host, {
      id: Number(vimeoId),
      autoplay: true,
      muted: true,
      loop: true,
      controls: false,
      dnt: true,
      title: false,
      byline: false,
      portrait: false,
      playsinline: true,
    })
    playerRef.current = player
    player.on("playing", () => setPlaying(true))
    return () => {
      playerRef.current = null
      player.destroy().catch(() => {})
    }
  }, [vimeoId])

  async function toggleSound() {
    const player = playerRef.current
    if (!player) return
    const next = !muted
    await player.setMuted(next)
    if (!next) await player.setVolume(1)
    setMuted(next)
  }

  return (
    <div className={cn("relative h-full w-full overflow-hidden bg-foreground/5", className)}>
      <Image
        src={poster}
        alt=""
        fill
        sizes="(min-width: 1024px) 896px, 100vw"
        className={cn("object-cover transition-opacity duration-700", playing && "opacity-0")}
      />
      <div ref={hostRef} className="vimeo-fill absolute inset-0" title={title} />
      {controls && (
        <div className="absolute top-4 right-4 z-10 flex gap-2">
          <button
            type="button"
            onClick={toggleSound}
            aria-label={muted ? "Turn sound on" : "Turn sound off"}
            className="grid h-10 w-10 place-items-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/65"
          >
            {muted ? <VolumeX size={18} /> : <Volume2 size={18} />}
          </button>
          <button
            type="button"
            onClick={() => playerRef.current?.requestFullscreen().catch(() => {})}
            aria-label="Watch fullscreen"
            className="grid h-10 w-10 place-items-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/65"
          >
            <Maximize2 size={18} />
          </button>
        </div>
      )}
    </div>
  )
}
```

- [ ] **Step 9: Create `components/home/recent-work-carousel.tsx`**

```tsx
"use client"

import { useState } from "react"
import Image from "next/image"
import { LayoutGroup, motion, useReducedMotion } from "framer-motion"
import { ArrowRight } from "lucide-react"
import { PROJECTS } from "@/lib/projects"
import { pillOrder, slotFor, stepIndex, type Slot } from "@/lib/carousel"
import { EASE_IN_OUT } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { SecondaryButton } from "@/components/site/buttons"
import { ScrollReveal } from "@/components/landing/scroll-reveal"
import { VimeoPlayer } from "./vimeo-player"

const SLOT_STYLE: Record<Slot, { x: string; scale: number; rotateY: number; zIndex: number; filter: string }> = {
  center: { x: "0%", scale: 1, rotateY: 0, zIndex: 3, filter: "brightness(1) saturate(1)" },
  left: { x: "-62%", scale: 0.7, rotateY: 18, zIndex: 1, filter: "brightness(0.55) saturate(0.8)" },
  right: { x: "62%", scale: 0.7, rotateY: -18, zIndex: 1, filter: "brightness(0.55) saturate(0.8)" },
}

export function RecentWorkCarousel() {
  const [active, setActive] = useState(0)
  const reduce = useReducedMotion()
  const count = PROJECTS.length
  const go = (dir: 1 | -1) => setActive((a) => stepIndex(a, dir, count))

  return (
    <section id="work" className="overflow-hidden px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <ScrollReveal className="mb-16 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Recent Work</p>
          <h2 className="font-serif text-3xl text-balance text-foreground md:text-5xl">Live it before you arrive</h2>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div
            role="region"
            aria-roledescription="carousel"
            aria-label="Recent work films. Use the left and right arrow keys to change film."
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "ArrowLeft") { e.preventDefault(); go(-1) }
              if (e.key === "ArrowRight") { e.preventDefault(); go(1) }
            }}
            className="relative mx-auto max-w-4xl rounded-3xl outline-none [perspective:1600px] focus-visible:ring-2 focus-visible:ring-primary"
          >
            <motion.div
              className="relative aspect-video"
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.15}
              onDragEnd={(_, info) => {
                if (info.offset.x < -60) go(1)
                else if (info.offset.x > 60) go(-1)
              }}
            >
              {PROJECTS.map((project, i) => {
                const slot = slotFor(i, active, count)
                return (
                  <motion.div
                    key={project.id}
                    initial={false}
                    animate={SLOT_STYLE[slot]}
                    transition={{ duration: reduce ? 0 : 0.8, ease: EASE_IN_OUT }}
                    className="absolute inset-0 overflow-hidden rounded-3xl shadow-2xl"
                  >
                    {slot === "center" ? (
                      <>
                        <VimeoPlayer
                          key={project.id}
                          vimeoId={project.vimeoId}
                          poster={project.poster}
                          title={`${project.title} — ${project.location}`}
                        />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-foreground/80 to-transparent p-6 md:p-8">
                          <h3 className="text-xl font-semibold text-card md:text-2xl">{project.title}</h3>
                          <p className="mt-1 text-sm text-card/70">{project.location}</p>
                        </div>
                      </>
                    ) : (
                      <button
                        type="button"
                        onClick={() => setActive(i)}
                        aria-label={`Show ${project.title}`}
                        className="absolute inset-0 cursor-pointer"
                      >
                        <Image src={project.poster} alt="" fill sizes="600px" className="object-cover" />
                      </button>
                    )}
                  </motion.div>
                )
              })}
            </motion.div>
          </div>

          <LayoutGroup>
            <div className="mt-8 flex flex-wrap justify-center gap-3">
              {pillOrder(active, count).map((i) => (
                <motion.button
                  layout
                  key={PROJECTS[i].id}
                  type="button"
                  onClick={() => setActive(i)}
                  transition={{ duration: reduce ? 0 : 0.6, ease: EASE_IN_OUT }}
                  aria-pressed={i === active}
                  className={cn(
                    "rounded-xl px-4 py-2 text-sm font-medium transition-colors",
                    i === active
                      ? "bg-primary text-primary-foreground"
                      : "border border-border bg-card text-muted-foreground hover:text-foreground",
                  )}
                >
                  {PROJECTS[i].title}
                </motion.button>
              ))}
            </div>
          </LayoutGroup>

          <div className="mt-12 text-center">
            <SecondaryButton href="/recent-work">
              View More <ArrowRight size={18} />
            </SecondaryButton>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
```

- [ ] **Step 10: Swap it into the page and delete the old section**

In `app/page.tsx`, replace `import { RecentWork } from "@/components/landing/recent-work"` with `import { RecentWorkCarousel } from "@/components/home/recent-work-carousel"`, and change `<RecentWork />` to `<RecentWorkCarousel />`.

```bash
git rm components/landing/recent-work.tsx
```

- [ ] **Step 11: Check it**

Run: `pnpm typecheck && pnpm test`, then `pnpm dev`. At 1280px:
- The centre film autoplays muted; the side cards show dimmed posters behind it.
- Clicking the right card rotates it into the centre (about 0.8s arc) and its film starts. The pills re-order with the active title teal in the middle.
- Tab to the carousel and press ← / →: it rotates.
- The sound button unmutes and the fullscreen button goes fullscreen.
- **View More** goes to `/recent-work`.

At 375px (DevTools touch emulation), swiping left or right rotates it.

- [ ] **Step 12: Commit**

```bash
git add -A lib/projects.ts lib/carousel.ts tests/unit/projects.test.ts tests/unit/carousel.test.ts scripts public/images/work components/home app components/landing
git commit -m "feat: 3-card Recent Work carousel with synced labels and View More

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 9: How It Works (pinned magic story)

Reference: `docs/superpowers/specs/prototypes/how-it-works.html` (spec §5.3). This task ports that prototype's maths into `lib/how-it-works-timeline.ts`, **number for number**.

**Files:**
- Create: `lib/how-it-works-timeline.ts`, `tests/unit/how-it-works-timeline.test.ts`, `components/home/use-media-query.ts`, `components/home/how-it-works/placeholder-scene.tsx`, `components/home/how-it-works/scene.tsx`, `components/home/how-it-works/steps.tsx`, `components/home/how-it-works/mobile-steps.tsx`, `components/home/how-it-works/how-it-works.tsx`
- Modify: `app/page.tsx`
- Delete: `components/landing/how-it-works.tsx`, `components/landing/how-it-works-animation.tsx`

**Interfaces:**
- Consumes: `segment`, `lerp`, `clamp01`, `easeOutCubic`, `easeInOutCubic`, `easeOutBack` (Task 2)
- Produces:
  - From `lib/how-it-works-timeline.ts`: `STAGE`, `ROW_X`, `ROW_Y`, `STEP_RANGES`, `VIEWS_TARGET`, `activeStep(p)`, `tileState(i, p, t)`, `wandProgress(p)`, `wandTip(u)`, `wandState(p, t)`, `filmState(p)`, `chipsState(p)`, `publishState(p)`. Here `p` is scroll progress 0..1 and `t` is milliseconds.
  - `useMediaQuery(query): boolean | null` (Task 11 reuses it)
  - `<PlaceholderScene palette: number orientation?: "landscape" | "portrait" className? />` and `PALETTES` (Task 11 reuses them)
  - `type SceneSource = { kind: "scroll"; progress: MotionValue<number> } | { kind: "loop"; range: [number, number]; periodMs: number } | { kind: "static"; p: number }` and `<Scene source />`
  - `<HowItWorks />` with `id="how"`

- [ ] **Step 1: Write the failing test**

`tests/unit/how-it-works-timeline.test.ts`:
```ts
import { describe, expect, it } from "vitest"
import {
  activeStep, tileState, wandState, wandTip, filmState, chipsState, publishState,
  ROW_X, ROW_Y, STEP_RANGES, VIEWS_TARGET,
} from "@/lib/how-it-works-timeline"

describe("how it works timeline", () => {
  it("maps progress to the active step", () => {
    expect(activeStep(0.1)).toBe(0)
    expect(activeStep(0.3)).toBe(1)
    expect(activeStep(0.7)).toBe(2)
  })

  it("exposes loop ranges for the mobile scenes", () => {
    expect(STEP_RANGES).toEqual([[0.02, 0.24], [0.27, 0.66], [0.68, 1]])
  })

  it("step 1: tiles start hidden then land in a fan", () => {
    expect(tileState(0, 0, 0).opacity).toBe(0)
    const landed = tileState(0, 0.22, 0)
    expect(landed.opacity).toBe(1)
    expect(landed.x).toBeCloseTo(178)
    expect(landed.y).toBeCloseTo(108)
  })

  it("step 2: tiles spread into a row and the floor plan dissolves", () => {
    const tile = tileState(1, 0.45, 0)
    expect(tile.x).toBeCloseTo(ROW_X[1])
    expect(tile.y).toBeCloseTo(ROW_Y)
    expect(tileState(4, 0.4, 0).opacity).toBe(0)
  })

  it("step 2: the wand turns tiles into video as it passes", () => {
    expect(tileState(1, 0.47, 0).magic).toBe(1) // wand already passed tile 1
    expect(tileState(3, 0.45, 0).magic).toBe(0) // not reached tile 3 yet
    expect(tileState(3, 0.58, 0).magic).toBe(1)
  })

  it("the wand arcs across the row", () => {
    const w = wandState(0.46, 0)
    expect(w.u).toBeCloseTo(0.5)
    expect(wandTip(0.5)).toEqual({ x: 270, y: 68 })
    expect(wandState(0.2, 0).opacity).toBe(0)
  })

  it("step 2: clips merge into one film", () => {
    expect(tileState(0, 0.7, 0).opacity).toBe(0)
    expect(filmState(0.7).opacity).toBe(1)
  })

  it("step 3: the film becomes the listing page", () => {
    const f = filmState(1)
    expect([f.x, f.y, f.width, f.height]).toEqual([14, 84, 300, 170])
  })

  it("chips pop at the right moments", () => {
    expect(chipsState(0.18).received).toBeGreaterThan(0)
    expect(chipsState(0.4).received).toBe(0)
    expect(chipsState(0.45).magic).toBeGreaterThan(0.9)
  })

  it("step 3: views count up to the target", () => {
    expect(publishState(0.5).views).toBe(0)
    expect(publishState(1).views).toBe(VIEWS_TARGET)
    expect(VIEWS_TARGET).toBe(12480)
  })
})
```

- [ ] **Step 2: Run it and confirm it fails**

Run: `pnpm test tests/unit/how-it-works-timeline.test.ts`
Expected: FAIL (the module can't be resolved).

- [ ] **Step 3: Implement `lib/how-it-works-timeline.ts`**

```ts
import { clamp01, easeInOutCubic, easeOutBack, easeOutCubic, lerp, segment } from "./motion"

/** Fixed coordinate space of the scene; the component scales it to fit. */
export const STAGE = { width: 540, height: 440 }
export const ROW_X = [22, 150, 278, 406]
export const ROW_Y = 150
/** Progress windows for each step (mobile loops play one window). */
export const STEP_RANGES: [number, number][] = [[0.02, 0.24], [0.27, 0.66], [0.68, 1]]
export const VIEWS_TARGET = 12480

export const activeStep = (p: number) => (p < 0.25 ? 0 : p < 0.67 ? 1 : 2)

export type TileState = { x: number; y: number; rotate: number; scale: number; opacity: number; magic: number }

export const wandProgress = (p: number) => segment(p, 0.36, 0.56)

export const wandTip = (u: number) => ({ x: lerp(-30, 570, u), y: 112 - 44 * Math.sin(Math.PI * u) })

/** Tiles 0-3 are photos, tile 4 is the floor plan. */
export function tileState(i: number, p: number, t: number): TileState {
  // Step 1: quick springy fly-in to a fanned stack.
  const a = easeOutBack(segment(p, 0.02 + i * 0.015, 0.12 + i * 0.015))
  const sx = -420, sy = -40 + i * 90, sr = -30 + i * 14
  const fx = 210 + (i - 2) * 16, fy = 120 + (i - 2) * 6, fr = (i - 2) * 6 + Math.sin(t / 900 + i) * 1.2
  const visible = a > 0 ? 1 : 0

  if (i === 4) {
    const dz = easeOutCubic(segment(p, 0.28, 0.36))
    return {
      x: lerp(sx, fx, a) + dz * 20,
      y: lerp(sy, fy, a) - dz * 30,
      rotate: lerp(sr, fr, a),
      scale: 1 - dz * 0.6,
      opacity: visible * (1 - dz),
      magic: 0,
    }
  }

  // Step 2: spread into a row, get touched by the wand, then merge into one film.
  const r = easeInOutCubic(segment(p, 0.27 + i * 0.01, 0.35 + i * 0.01))
  const centre = (ROW_X[i] + 60 + 30) / 600
  const magic = segment(wandProgress(p), centre - 0.03, centre + 0.05)
  const g = easeInOutCubic(segment(p, 0.58, 0.65))
  const scale = lerp(1, 2.6, g)
  const x = lerp(lerp(lerp(sx, fx, a), ROW_X[i], r), 270 - 60, g) + (1 - scale) * 60
  const y = lerp(lerp(lerp(sy, fy, a), ROW_Y, r), 145 - 40, g) + (1 - scale) * 40
  return {
    x, y,
    rotate: lerp(lerp(sr, fr, a), 0, r),
    scale,
    opacity: visible * (1 - segment(p, 0.61, 0.65)),
    magic,
  }
}

export function wandState(p: number, t: number) {
  const u = wandProgress(p)
  return {
    ...wandTip(u),
    u,
    rotate: -28 + 10 * Math.sin(t / 220),
    opacity: segment(p, 0.33, 0.37) * (1 - segment(p, 0.56, 0.6)),
  }
}

export function filmState(p: number) {
  const v = easeOutCubic(segment(p, 0.6, 0.66))
  const w3 = easeInOutCubic(segment(p, 0.68, 0.8))
  return {
    opacity: v,
    x: lerp(lerp(160, 90, v), 14, w3),
    y: lerp(lerp(85, 40, v), 84, w3),
    width: lerp(lerp(220, 360, v), 300, w3),
    height: lerp(lerp(120, 210, v), 170, w3),
    flash: (1 - segment(p, 0.6, 0.66)) * v,
    ready: segment(p, 0.64, 0.67) * (1 - w3),
    play: clamp01(easeOutBack(segment(p, 0.64, 0.68))),
  }
}

export function chipsState(p: number) {
  return {
    received: clamp01(easeOutBack(segment(p, 0.15, 0.2)) * (1 - segment(p, 0.26, 0.3))),
    magic: clamp01(easeOutBack(segment(p, 0.35, 0.39)) * (1 - segment(p, 0.56, 0.6))),
  }
}

export function publishState(p: number) {
  return {
    chrome: easeInOutCubic(segment(p, 0.68, 0.8)),
    lines: easeOutCubic(segment(p, 0.76, 0.82)),
    phone: easeOutBack(segment(p, 0.74, 0.86)),
    hearts: segment(p, 0.84, 0.9),
    views: Math.round(VIEWS_TARGET * easeOutCubic(segment(p, 0.84, 0.98))),
    viewsPop: easeOutBack(segment(p, 0.84, 0.9)),
    live: easeOutBack(segment(p, 0.9, 0.96)),
    sparkles: segment(p, 0.9, 0.95),
  }
}
```

- [ ] **Step 4: Run the test and confirm it passes**

Run: `pnpm test tests/unit/how-it-works-timeline.test.ts`
Expected: 10 passed. If `chipsState(0.45).magic` fails, check that you used `clamp01(easeOutBack(...))`. The raw back-ease briefly overshoots past 1.

- [ ] **Step 5: Create `components/home/use-media-query.ts`**

```ts
"use client"

import { useEffect, useState } from "react"

/** null until mounted (avoids SSR mismatch), then tracks the query. */
export function useMediaQuery(query: string): boolean | null {
  const [matches, setMatches] = useState<boolean | null>(null)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const update = () => setMatches(mq.matches)
    update()
    mq.addEventListener("change", update)
    return () => mq.removeEventListener("change", update)
  }, [query])
  return matches
}
```

- [ ] **Step 6: Create `components/home/how-it-works/placeholder-scene.tsx`**

```tsx
/** Placeholder "photo": sky, sun, hills and a house silhouette. No real imagery (spec §5.3). */
export const PALETTES: [string, string, string, string][] = [
  ["#bfe3dc", "#39998e", "#2d7a71", "#f6f1e8"],
  ["#ffe6a8", "#e0a458", "#b97b3c", "#fff7e6"],
  ["#cfe0ee", "#6f93b3", "#4d6f8f", "#eef4f9"],
  ["#f3d3c4", "#c9876b", "#9c5d45", "#fbeee8"],
]

export function PlaceholderScene({
  palette,
  orientation = "landscape",
  className,
}: {
  palette: number
  orientation?: "landscape" | "portrait"
  className?: string
}) {
  const [sky, hill, hillDark, house] = PALETTES[palette % PALETTES.length]
  if (orientation === "portrait") {
    return (
      <svg viewBox="0 0 100 200" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
        <rect width="100" height="200" fill={sky} />
        <circle data-part="sun" cx="70" cy="50" r="14" fill="#fff" opacity=".8" />
        <path d="M0 130 Q30 105 60 125 T100 118 V200 H0z" fill={hill} />
        <path d="M0 160 Q40 140 100 155 V200 H0z" fill={hillDark} />
        <path d="M30 150 l20-16 20 16 v22 h-40z" fill={house} />
        <rect x="45" y="158" width="10" height="14" fill={hillDark} />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 240 100" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <rect width="240" height="100" fill={sky} />
      <circle data-part="sun" cx="170" cy="30" r="12" fill="#fff" opacity=".8" />
      <path d="M0 70 Q50 45 100 62 T240 55 V100 H0z" fill={hill} />
      <path d="M0 85 Q80 68 160 80 T240 78 V100 H0z" fill={hillDark} />
      <path d="M82 72 l18-14 18 14 v16 h-36z" fill={house} />
      <rect x="95" y="78" width="9" height="10" fill={hillDark} />
    </svg>
  )
}
```

- [ ] **Step 7: Create `components/home/how-it-works/scene.tsx`**

```tsx
"use client"

import { useEffect, useRef } from "react"
import type { MotionValue } from "framer-motion"
import {
  STAGE, ROW_X, ROW_Y, tileState, wandState, wandTip, filmState, chipsState, publishState,
} from "@/lib/how-it-works-timeline"
import { clamp01, easeOutCubic, lerp } from "@/lib/motion"
import { PlaceholderScene } from "./placeholder-scene"

export type SceneSource =
  | { kind: "scroll"; progress: MotionValue<number> }
  | { kind: "loop"; range: [number, number]; periodMs: number }
  | { kind: "static"; p: number }

const HEART = "M12 21s-7.5-4.6-9.6-9.2C.9 8.4 3 5 6.4 5c2.1 0 3.6 1.2 4.6 2.6C12 6.2 13.5 5 15.6 5 19 5 21.1 8.4 19.6 11.8 17.5 16.4 12 21 12 21z"
const STAR = "M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z"

function Star({ color, part }: { color: string; part: string }) {
  return (
    <div data-part={part} className="pointer-events-none absolute top-0 left-0 h-3 w-3 opacity-0">
      <svg viewBox="0 0 24 24" className="h-full w-full"><path d={STAR} fill={color} /></svg>
    </div>
  )
}

const chip = "absolute whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-bold opacity-0"

/**
 * The How It Works stage. Choreography comes from lib/how-it-works-timeline; this component
 * only renders elements and writes styles each frame (no React state per frame).
 */
export function Scene({ source }: { source: SceneSource }) {
  const rootRef = useRef<HTMLDivElement>(null)
  const stageRef = useRef<HTMLDivElement>(null)
  const sourceRef = useRef(source)
  sourceRef.current = source

  useEffect(() => {
    const root = rootRef.current
    const stage = stageRef.current
    if (!root || !stage) return

    const fit = new ResizeObserver(() => {
      const k = root.clientWidth / STAGE.width
      stage.style.transform = `scale(${k})`
      root.style.height = `${STAGE.height * k}px`
    })
    fit.observe(root)

    const all = (sel: string) => Array.from(root.querySelectorAll<HTMLElement>(sel))
    const one = (sel: string) => root.querySelector<HTMLElement>(sel)!
    const tiles = all("[data-tile]").map((el) => ({
      el,
      scn: el.querySelector<HTMLElement>("[data-part=scn]"),
      vui: el.querySelector<HTMLElement>("[data-part=vui]"),
      bar: el.querySelector<HTMLElement>("[data-part=bar]"),
      flash: el.querySelector<HTMLElement>("[data-part=flash]"),
      sun: el.querySelector<SVGElement>("[data-part=sun]"),
    }))
    const trail = all("[data-part=trail]")
    const bursts = all("[data-part=burst]")
    const hearts = all("[data-part=heart]")
    const sparkles = all("[data-part=sparkle]")
    const wand = one("[data-part=wand]")
    const film = one("[data-part=film]")
    const filmScn = one("[data-part=film-scn]")
    const filmFlash = one("[data-part=film-flash]")
    const ready = one("[data-part=ready]")
    const play = one("[data-part=play]")
    const received = one("[data-part=received]")
    const magicChip = one("[data-part=magic]")
    const chrome = one("[data-part=chrome]")
    const lines = one("[data-part=lines]")
    const phone = one("[data-part=phone]")
    const phoneScn = one("[data-part=phone-scn]")
    const views = one("[data-part=views]")
    const viewsCount = one("[data-part=views-count]")
    const live = one("[data-part=live]")

    let inView = false
    const io = new IntersectionObserver(([entry]) => { inView = entry.isIntersecting }, { rootMargin: "100px" })
    io.observe(root)

    const t0 = performance.now()
    let raf = 0
    let lastViews = -1

    function progressAt(now: number) {
      const s = sourceRef.current
      if (s.kind === "scroll") return s.progress.get()
      if (s.kind === "static") return s.p
      const [a, b] = s.range
      return a + (((now - t0) % s.periodMs) / s.periodMs) * (b - a)
    }

    function render(p: number, t: number) {
      // Tiles (steps 1-2)
      tiles.forEach((tile, i) => {
        const s = tileState(i, p, t)
        tile.el.style.transform = `translate(${s.x}px,${s.y}px) rotate(${s.rotate}deg) scale(${s.scale})`
        tile.el.style.opacity = String(s.opacity)
        if (i > 3 || !tile.scn || !tile.vui || !tile.bar || !tile.flash) return
        const m = s.magic
        tile.flash.style.opacity = String(Math.sin(Math.PI * m) * 0.95)
        tile.vui.style.opacity = String(m)
        tile.bar.style.width = `${m * ((t / 40 + i * 30) % 100)}%`
        tile.scn.style.filter = `saturate(${lerp(0.15, 1.15, m)}) brightness(${lerp(1.08, 1, m)})`
        tile.scn.style.transform = `translateX(${-m * (14 + 14 * Math.sin(t / 1300 + i))}%) scale(${1 + m * 0.06})`
        tile.sun?.setAttribute("transform", `translate(0,${m * 6 * Math.sin(t / 700 + i)})`)
        tile.el.style.boxShadow = m > 0 && m < 1
          ? `0 0 0 3px rgba(255,220,124,${Math.sin(Math.PI * m)}),0 12px 26px -10px rgba(26,26,26,.35)`
          : ""
        for (let b = 0; b < 6; b++) {
          const el = bursts[i * 6 + b]
          const ang = (b / 6) * Math.PI * 2 + i
          const rad = 10 + 46 * easeOutCubic(m)
          el.style.transform = `translate(${ROW_X[i] + 60 + Math.cos(ang) * rad - 6}px,${ROW_Y + 40 + Math.sin(ang) * rad * 0.8 - 6}px) scale(${1 - m * 0.4}) rotate(${m * 180}deg)`
          el.style.opacity = String(Math.sin(Math.PI * m))
        }
      })

      // Chips
      const c = chipsState(p)
      received.style.opacity = String(c.received)
      received.style.transform = `scale(${0.6 + 0.4 * c.received})`
      magicChip.style.opacity = String(c.magic)
      magicChip.style.transform = `scale(${0.6 + 0.4 * c.magic})`

      // Wand + sparkle trail
      const w = wandState(p, t)
      wand.style.opacity = String(w.opacity)
      wand.style.transform = `translate(${w.x}px,${w.y - 7}px) rotate(${w.rotate}deg)`
      trail.forEach((el, j) => {
        const q = wandTip(clamp01(w.u - j * 0.012))
        const jitter = Math.sin(t / 150 + j * 2) * 6
        el.style.transform = `translate(${q.x - 6 + jitter}px,${q.y - 6 + j * 2.2}px) scale(${1 - j / 18}) rotate(${t / 6 + j * 30}deg)`
        el.style.opacity = String(w.opacity * (w.u > 0 && w.u < 1 ? 1 - j / 16 : 0))
      })

      // One film -> listing page
      const f = filmState(p)
      film.style.opacity = String(f.opacity)
      film.style.left = `${f.x}px`
      film.style.top = `${f.y}px`
      film.style.width = `${f.width}px`
      film.style.height = `${f.height}px`
      filmScn.style.transform = `translateX(${-14 - 12 * Math.sin(t / 1800)}%) scale(${1.06 + 0.04 * Math.sin(t / 1500)})`
      filmFlash.style.opacity = String(f.flash)
      ready.style.opacity = String(f.ready)
      play.style.opacity = String(f.play)
      play.style.transform = `scale(${0.4 + 0.6 * f.play})`

      // Step 3: publish
      const s3 = publishState(p)
      chrome.style.opacity = String(s3.chrome)
      lines.style.opacity = String(s3.lines)
      phone.style.opacity = s3.phone > 0 ? "1" : "0"
      phone.style.top = `${lerp(470, 110, s3.phone)}px`
      phone.style.transform = `rotate(${lerp(12, -4, clamp01(s3.phone))}deg)`
      phoneScn.style.transform = `translateY(${-8 - 8 * Math.sin(t / 1400)}%)`
      hearts.forEach((el, i) => {
        const cyc = (t / 1700 + i / hearts.length) % 1
        el.style.transform = `translate(${420 + Math.sin(cyc * 6 + i) * 22 + (i - 3) * 8}px,${250 - cyc * 170}px) scale(${0.6 + cyc * 0.7})`
        el.style.opacity = String(s3.hearts * Math.sin(Math.PI * cyc))
      })
      if (s3.views !== lastViews) {
        viewsCount.textContent = s3.views.toLocaleString("en-NZ")
        lastViews = s3.views
      }
      views.style.opacity = String(clamp01(s3.viewsPop))
      views.style.transform = `scale(${0.5 + 0.5 * s3.viewsPop})`
      live.style.opacity = String(clamp01(s3.live))
      live.style.transform = `scale(${0.5 + 0.5 * s3.live}) rotate(-3deg)`
      sparkles.forEach((el, i) => {
        const ang = (i / sparkles.length) * Math.PI * 2
        const rad = 100 + 18 * Math.sin(t / 500 + i)
        const tw = 0.5 + 0.5 * Math.sin(t / 260 + i * 1.7)
        el.style.transform = `translate(${430 + Math.cos(ang) * rad * 1.1}px,${232 + Math.sin(ang) * rad * 1.25}px) scale(${s3.sparkles * (0.8 + tw * 0.8)}) rotate(${t / 20 + i * 40}deg)`
        el.style.opacity = String(s3.sparkles * tw)
      })
    }

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame)
      if (!inView) return
      const isStatic = sourceRef.current.kind === "static"
      render(progressAt(now), isStatic ? 0 : now - t0)
    }
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      fit.disconnect()
      io.disconnect()
    }
  }, [])

  return (
    <div ref={rootRef} className="relative w-full" aria-hidden>
      <div ref={stageRef} className="absolute top-0 left-0 origin-top-left" style={{ width: STAGE.width, height: STAGE.height }}>
        {/* Tiles: 4 placeholder photos + floor plan */}
        {[0, 1, 2, 3, 4].map((i) => (
          <div
            key={i}
            data-tile
            className="absolute top-0 left-0 h-20 w-[120px] origin-top-left overflow-hidden rounded-[10px] bg-white opacity-0 shadow-[0_12px_26px_-10px_rgba(26,26,26,.35)]"
            style={{ zIndex: i }}
          >
            {i < 4 ? (
              <>
                <div data-part="scn" className="absolute top-0 left-0 h-full w-[140%]">
                  <PlaceholderScene palette={i} className="h-full w-full" />
                </div>
                <div data-part="vui" className="pointer-events-none absolute inset-0 opacity-0">
                  <div className="absolute top-1.5 left-1.5 grid h-5 w-5 place-items-center rounded-full bg-white/90">
                    <svg width="8" height="8" viewBox="0 0 16 16"><path d="M4 2l10 6-10 6z" fill="#1a1a1a" /></svg>
                  </div>
                  <span className="absolute top-1.5 right-1.5 rounded-[5px] bg-black/45 px-1.5 py-0.5 text-[9px] font-bold text-white">0:0{6 + i}</span>
                  <div className="absolute bottom-0 left-0 h-[3px] w-full bg-white/35">
                    <i data-part="bar" className="absolute top-0 left-0 h-full bg-secondary" />
                  </div>
                </div>
                <div data-part="flash" className="pointer-events-none absolute inset-0 opacity-0 [background:radial-gradient(circle,#fff,rgba(255,244,200,.8)_50%,rgba(255,220,124,0))]" />
              </>
            ) : (
              <svg viewBox="0 0 120 80" className="h-full w-full">
                <rect width="120" height="80" fill="#fff" />
                <g fill="none" stroke="#39998e" strokeWidth="2">
                  <rect x="10" y="10" width="100" height="60" />
                  <path d="M60 10v28M10 42h34M76 42h34M60 52v18" />
                </g>
                <text x="14" y="76" fontSize="6" fontFamily="sans-serif" fill="#999">FLOOR PLAN</text>
              </svg>
            )}
          </div>
        ))}

        {/* Film (merge target) -> listing video */}
        <div data-part="film" className="absolute overflow-hidden rounded-[14px] bg-[#111] opacity-0 shadow-[0_30px_60px_-24px_rgba(26,26,26,.55)]">
          <div data-part="film-scn" className="absolute top-0 left-0 h-full w-[140%]">
            <PlaceholderScene palette={0} className="h-full w-full" />
          </div>
          <div data-part="film-flash" className="pointer-events-none absolute inset-0 bg-white opacity-0" />
          <span data-part="ready" className={`${chip} top-2.5 left-2.5 bg-black/50 text-white backdrop-blur-md`}>✓ Film ready</span>
          <div data-part="play" className="absolute top-1/2 left-1/2 -mt-[23px] -ml-[23px] grid h-[46px] w-[46px] place-items-center rounded-full bg-white/90 opacity-0">
            <svg width="16" height="16" viewBox="0 0 16 16"><path d="M4 2l10 6-10 6z" fill="#1a1a1a" /></svg>
          </div>
        </div>

        {/* Listing page chrome + text lines */}
        <div data-part="chrome" className="absolute flex h-6 items-center gap-[5px] rounded-t-xl bg-muted px-2.5 opacity-0" style={{ left: 14, top: 60, width: 300 }}>
          <i className="h-[7px] w-[7px] rounded-full bg-[#cfc6b6]" /><i className="h-[7px] w-[7px] rounded-full bg-[#cfc6b6]" /><i className="h-[7px] w-[7px] rounded-full bg-[#cfc6b6]" />
          <span className="ml-2 h-3 flex-1 rounded-md bg-white pl-1.5 text-[8px] leading-3 text-[#999]">yourlisting.co.nz</span>
        </div>
        <div data-part="lines" className="absolute opacity-0" style={{ left: 14, top: 268, width: 300 }}>
          <div className="mb-[7px] h-[9px] w-[60%] rounded bg-muted" />
          <div className="mb-[7px] h-[9px] w-[85%] rounded bg-muted" />
          <div className="h-[9px] w-[40%] rounded bg-muted" />
        </div>

        {/* Phone */}
        <div data-part="phone" className="absolute h-64 w-32 rounded-3xl bg-ink p-1.5 opacity-0 shadow-[0_30px_50px_-20px_rgba(26,26,26,.55)]" style={{ left: 372, top: 470 }}>
          <div className="relative h-full w-full overflow-hidden rounded-[19px]">
            <div data-part="phone-scn" className="absolute inset-x-0 top-0 h-[130%]">
              <PlaceholderScene palette={1} orientation="portrait" className="h-full w-full" />
            </div>
          </div>
        </div>

        {/* Wand, trail, bursts, hearts, sparkles */}
        <div data-part="wand" className="pointer-events-none absolute top-0 left-0 z-20 h-3.5 w-[110px] origin-[0_50%] opacity-0">
          <div className="absolute top-1 left-2 h-1.5 w-[102px] rounded-sm shadow-[0_6px_14px_rgba(0,0,0,.25)] [background:linear-gradient(90deg,#fff_0_14%,#1a1a1a_14%_100%)]" />
          <div className="absolute -top-3.5 -left-3.5 h-[42px] w-[42px] rounded-full [background:radial-gradient(circle,#fff_0,#ffdc7c_30%,rgba(255,220,124,0)_70%)]" />
        </div>
        {Array.from({ length: 16 }, (_, i) => <Star key={`t${i}`} part="trail" color={i % 3 ? "#ffdc7c" : "#fff"} />)}
        {Array.from({ length: 24 }, (_, i) => <Star key={`b${i}`} part="burst" color={i % 2 ? "#ffdc7c" : "#39998e"} />)}
        {Array.from({ length: 6 }, (_, i) => <Star key={`s${i}`} part="sparkle" color={i % 2 ? "#39998e" : "#ffdc7c"} />)}
        {Array.from({ length: 7 }, (_, i) => (
          <div key={`h${i}`} data-part="heart" className="pointer-events-none absolute top-0 left-0 h-[22px] w-[22px] opacity-0">
            <svg viewBox="0 0 24 24"><path d={HEART} fill={i % 3 ? "#ff6b6b" : "#ffdc7c"} /></svg>
          </div>
        ))}

        {/* Chips */}
        <span data-part="received" className={`${chip} bg-white text-primary shadow-[0_10px_24px_-10px_rgba(26,26,26,.35)]`} style={{ left: 330, top: 96 }}>✓ 5 files received</span>
        <span data-part="magic" className={`${chip} bg-ink text-secondary shadow-[0_10px_24px_-10px_rgba(26,26,26,.5)]`} style={{ left: 196, top: 26 }}>✦ Adding the magic…</span>
        <span data-part="views" className={`${chip} bg-white text-xs text-ink shadow-[0_10px_24px_-10px_rgba(26,26,26,.4)]`} style={{ left: 250, top: 330 }}>● <span data-part="views-count">0</span> views</span>
        <span data-part="live" className={`${chip} bg-primary text-white shadow-[0_10px_24px_-10px_rgba(57,153,142,.6)]`} style={{ left: 386, top: 386 }}>✓ Listing live</span>
      </div>
    </div>
  )
}
```

- [ ] **Step 8: Create `components/home/how-it-works/steps.tsx`**

```tsx
"use client"

import { motion, type MotionValue } from "framer-motion"
import { cn } from "@/lib/utils"

export const HOW_STEPS = [
  { number: "01", title: "Send Your Assets", body: "Share your listing photos and floor plan. That's all we need." },
  { number: "02", title: "We Create the Magic", body: "We bring your still photos to life as a cinematic film that makes buyers feel the space." },
  { number: "03", title: "Publish & Impress", body: "Get a premium film ready for your listing page, socials and ads." },
]

export function StepNumber({ number, state }: { number: string; state: "on" | "done" | "off" }) {
  return (
    <div
      className={cn(
        "grid h-8 w-8 shrink-0 place-items-center rounded-full border-2 text-xs font-bold transition-all duration-400",
        state === "on" && "border-primary bg-primary text-white shadow-[0_0_0_6px_rgba(57,153,142,.15)]",
        state === "done" && "border-secondary bg-secondary text-ink",
        state === "off" && "border-muted bg-white text-ink",
      )}
    >
      {number}
    </div>
  )
}

/** Desktop step list with a teal→butter rail that fills with scroll progress. */
export function Steps({ active, progress }: { active: number; progress: MotionValue<number> }) {
  return (
    <div className="relative">
      <div className="absolute top-2 bottom-2 left-[15px] w-0.5 overflow-hidden rounded bg-muted">
        <motion.i className="block h-full w-full origin-top [background:linear-gradient(#39998e,#ffdc7c)]" style={{ scaleY: progress }} />
      </div>
      {HOW_STEPS.map((step, i) => {
        const state = i === active ? "on" : i < active ? "done" : "off"
        return (
          <div key={step.number} className={cn("relative flex gap-3.5 pb-8 transition-all duration-400", i === active ? "translate-x-1 opacity-100" : "opacity-35")}>
            <StepNumber number={step.number} state={state} />
            <div>
              <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </div>
          </div>
        )
      })}
    </div>
  )
}
```

- [ ] **Step 9: Create `components/home/how-it-works/mobile-steps.tsx`**

```tsx
"use client"

import { STEP_RANGES } from "@/lib/how-it-works-timeline"
import { ScrollReveal } from "@/components/landing/scroll-reveal"
import { HOW_STEPS, StepNumber } from "./steps"
import { Scene } from "./scene"

/** <1024px and reduced motion: stacked steps, each with its own looping (or static) mini scene. */
export function MobileSteps({ animate }: { animate: boolean }) {
  return (
    <div className="space-y-14">
      {HOW_STEPS.map((step, i) => (
        <ScrollReveal key={step.number}>
          <div className="mb-5 flex gap-3.5">
            <StepNumber number={step.number} state="on" />
            <div>
              <h3 className="mt-1 text-lg font-semibold">{step.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
            </div>
          </div>
          <div className="overflow-hidden rounded-3xl bg-background p-3">
            <Scene
              source={
                animate
                  ? { kind: "loop", range: STEP_RANGES[i], periodMs: 3500 }
                  : { kind: "static", p: STEP_RANGES[i][1] }
              }
            />
          </div>
        </ScrollReveal>
      ))}
    </div>
  )
}
```

- [ ] **Step 10: Create `components/home/how-it-works/how-it-works.tsx`**

```tsx
"use client"

import { useRef, useState } from "react"
import { useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion"
import { activeStep } from "@/lib/how-it-works-timeline"
import { useMediaQuery } from "../use-media-query"
import { Steps } from "./steps"
import { Scene } from "./scene"
import { MobileSteps } from "./mobile-steps"

function Heading() {
  return (
    <>
      <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Process</p>
      <h2 className="font-serif text-3xl text-balance text-foreground md:text-5xl">How It Works</h2>
    </>
  )
}

function PinnedStory() {
  const outerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: outerRef, offset: ["start start", "end end"] })
  const [active, setActive] = useState(0)
  useMotionValueEvent(scrollYProgress, "change", (v) => setActive(activeStep(v)))

  return (
    <div ref={outerRef} className="relative h-[400vh]">
      <div className="sticky top-0 flex h-screen items-center overflow-hidden">
        <div className="mx-auto grid w-full max-w-6xl grid-cols-[300px_1fr] items-center gap-12 px-6 pt-16">
          <div>
            <Heading />
            <div className="mt-10">
              <Steps active={active} progress={scrollYProgress} />
            </div>
          </div>
          <Scene source={{ kind: "scroll", progress: scrollYProgress }} />
        </div>
      </div>
    </div>
  )
}

export function HowItWorks() {
  const desktop = useMediaQuery("(min-width: 1024px)")
  const reduce = useReducedMotion()

  return (
    <section id="how" className="bg-surface-seam">
      {desktop === null ? (
        <div className="min-h-screen" />
      ) : desktop && !reduce ? (
        <PinnedStory />
      ) : (
        <div className="mx-auto max-w-xl px-6 py-24">
          <div className="mb-12 text-center"><Heading /></div>
          <MobileSteps animate={!reduce} />
        </div>
      )}
    </section>
  )
}
```

- [ ] **Step 11: Swap it into the page and delete the old section**

In `app/page.tsx`, replace `import { HowItWorks } from "@/components/landing/how-it-works"` with `import { HowItWorks } from "@/components/home/how-it-works/how-it-works"`.

```bash
git rm components/landing/how-it-works.tsx components/landing/how-it-works-animation.tsx
```

- [ ] **Step 12: Check it against the prototype**

Run: `pnpm typecheck && pnpm test`, then `pnpm dev`. Open `prototypes/how-it-works.html` side by side at 1280px.
- The section pins while you scroll through it (about 4 screens).
- **Step 1:** placeholder tiles and the floor plan snap into a fan quickly, and "✓ 5 files received" pops.
- **Step 2:** tiles spread into a row, the plan dissolves, the wand sweeps with a sparkle trail, and each touched tile flashes, bursts and becomes a colourful moving clip with a play badge, time and progress bar. The clips then merge into one film with "✓ Film ready" and a play button.
- **Step 3:** a listing page and a phone spring up, hearts float, views count to 12,480, sparkles twinkle, and "✓ Listing live" pops.
- The steps on the left and the rail stay in sync.
- There are **no real photos** anywhere.
- Clicking "How It Works" in the nav lands at the top of the pinned story.

At 375px there's no pinning: three stacked steps, each looping its mini scene. With reduced motion there are static final frames and no loops.

- [ ] **Step 13: Commit**

```bash
git add -A lib/how-it-works-timeline.ts tests/unit/how-it-works-timeline.test.ts components/home app/page.tsx components/landing
git commit -m "feat: pinned How It Works story with magic wand step

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 10: Visual Enhancement (stacked before/after with 3D depth swap)

Reference: `docs/superpowers/specs/prototypes/before-after-stack.html` (spec §5.4a).

**Files:**
- Create: `lib/before-after.ts`, `tests/unit/before-after.test.ts`, `components/home/before-after-slider.tsx`, `components/home/before-after-stack.tsx`

**Interfaces:**
- Consumes: `EASE_IN_OUT` (Task 2), `useMediaQuery` (Task 9), `ScrollReveal`
- Produces:
  - `type BeforeAfterPair = { id: string; label: string; before: string; after: string; beforeFilter?: string; placeholder?: boolean }`, `BEFORE_AFTER_PAIRS`
  - `clampPercent`, `percentFromPointer(clientX, left, width)`, `keyStep(percent, key): number | null`
  - `type StackGeometry = { cardWidth: number; backLeft: number; frontTop: number; aspect: number }`, `stackGeometry(wide: boolean)`, `cardHeightPct(g)`, `type CardRole = "front" | "back"`, `pose(role, g)`, `swapKeyframes(role, g)`
  - `<BeforeAfterSlider pair percent onChange locked />`
  - `<BeforeAfterStack />`, a section with `id="visual-enhancement"`. Task 12 renders it inside What You Get.

- [ ] **Step 1: Write the failing test**

`tests/unit/before-after.test.ts`:
```ts
import { describe, expect, it } from "vitest"
import {
  BEFORE_AFTER_PAIRS, clampPercent, percentFromPointer, keyStep,
  stackGeometry, cardHeightPct, pose, swapKeyframes,
} from "@/lib/before-after"

describe("before/after", () => {
  it("keeps the existing living room pair first and a placeholder second", () => {
    expect(BEFORE_AFTER_PAIRS[0].before).toBe("/images/before-staging.jpg")
    expect(BEFORE_AFTER_PAIRS[0].after).toBe("/images/after-staging.jpg")
    expect(BEFORE_AFTER_PAIRS[1].placeholder).toBe(true)
  })

  it("clamps and converts pointer positions", () => {
    expect(clampPercent(-5)).toBe(0)
    expect(clampPercent(140)).toBe(100)
    expect(percentFromPointer(150, 100, 200)).toBe(25)
  })

  it("moves the slider with the keyboard in 5% steps", () => {
    expect(keyStep(50, "ArrowLeft")).toBe(45)
    expect(keyStep(98, "ArrowRight")).toBe(100)
    expect(keyStep(50, "Home")).toBe(0)
    expect(keyStep(50, "End")).toBe(100)
    expect(keyStep(50, "a")).toBeNull()
  })

  it("fits the front card inside the container at both breakpoints", () => {
    for (const wide of [true, false]) {
      const g = stackGeometry(wide)
      expect(g.frontTop + cardHeightPct(g)).toBeLessThanOrEqual(100)
      expect(g.frontTop + cardHeightPct(g)).toBeGreaterThan(99)
      expect(g.backLeft + g.cardWidth).toBe(100)
    }
  })

  it("puts the main card bottom-left and the inactive card top-right", () => {
    const g = stackGeometry(true)
    expect(pose("front", g)).toEqual({ left: "0%", top: "28.5%", z: 0, rotateY: 0, rotateX: 0 })
    expect(pose("back", g)).toEqual({ left: "32%", top: "0%", z: -90, rotateY: 0, rotateX: 0 })
  })

  it("passes the cards through each other in depth mid-swap", () => {
    const g = stackGeometry(true)
    const rising = swapKeyframes("front", g)
    const falling = swapKeyframes("back", g)
    expect(rising.z).toEqual([-90, 140, 0])
    expect(rising.rotateY).toEqual([0, 12, 0])
    expect(rising.rotateX).toEqual([0, 5, 0])
    expect(falling.z).toEqual([0, -280, -90])
    expect(falling.rotateY).toEqual([0, -30, 0])
    expect(rising.left[1]).toBe("16%")
  })
})
```

- [ ] **Step 2: Run it and confirm it fails**

Run: `pnpm test tests/unit/before-after.test.ts`
Expected: FAIL (the module can't be resolved).

- [ ] **Step 3: Implement `lib/before-after.ts`**

```ts
export type BeforeAfterPair = {
  id: string
  label: string
  before: string
  after: string
  beforeFilter?: string
  placeholder?: boolean
}

/** Card 2 is a PLACEHOLDER until the owner supplies a before/after pair (spec §8). */
export const BEFORE_AFTER_PAIRS: [BeforeAfterPair, BeforeAfterPair] = [
  { id: "living-room", label: "Living room", before: "/images/before-staging.jpg", after: "/images/after-staging.jpg" },
  {
    id: "coming-soon",
    label: "New example coming soon",
    before: "/images/hero-property.jpg",
    after: "/images/hero-property.jpg",
    beforeFilter: "grayscale(1) brightness(.75) contrast(.9)",
    placeholder: true,
  },
]

export const clampPercent = (v: number) => Math.max(0, Math.min(100, v))

export const percentFromPointer = (clientX: number, left: number, width: number) =>
  clampPercent(((clientX - left) / width) * 100)

export function keyStep(percent: number, key: string): number | null {
  switch (key) {
    case "ArrowLeft": return clampPercent(percent - 5)
    case "ArrowRight": return clampPercent(percent + 5)
    case "Home": return 0
    case "End": return 100
    default: return null
  }
}

/** All values are percentages of the container (aspect = width / height). Cards are 16:10. */
export type StackGeometry = { cardWidth: number; backLeft: number; frontTop: number; aspect: number }

export const stackGeometry = (wide: boolean): StackGeometry =>
  wide
    ? { cardWidth: 68, backLeft: 32, frontTop: 28.5, aspect: 820 / 490 }
    : { cardWidth: 86, backLeft: 14, frontTop: 16, aspect: 1.5625 }

export const cardHeightPct = (g: StackGeometry) => g.cardWidth * 0.625 * g.aspect

export type CardRole = "front" | "back"

export function pose(role: CardRole, g: StackGeometry) {
  return role === "front"
    ? { left: "0%", top: `${g.frontTop}%`, z: 0, rotateY: 0, rotateX: 0 }
    : { left: `${g.backLeft}%`, top: "0%", z: -90, rotateY: 0, rotateX: 0 }
}

/** 3D depth pass: the rising card lifts toward the viewer, the other falls away. */
export function swapKeyframes(role: CardRole, g: StackGeometry) {
  const midLeft = `${g.backLeft / 2}%`
  const midTop = `${g.frontTop / 2}%`
  return role === "front"
    ? {
        left: [`${g.backLeft}%`, midLeft, "0%"],
        top: ["0%", midTop, `${g.frontTop}%`],
        z: [-90, 140, 0],
        rotateY: [0, 12, 0],
        rotateX: [0, 5, 0],
      }
    : {
        left: ["0%", midLeft, `${g.backLeft}%`],
        top: [`${g.frontTop}%`, midTop, "0%"],
        z: [0, -280, -90],
        rotateY: [0, -30, 0],
        rotateX: [0, 0, 0],
      }
}
```

- [ ] **Step 4: Run the test and confirm it passes**

Run: `pnpm test tests/unit/before-after.test.ts`
Expected: 6 passed. The geometry was pre-computed: wide bottom edge is 99.62%, narrow is 99.98%.

- [ ] **Step 5: Create `components/home/before-after-slider.tsx`**

```tsx
"use client"

import { useRef, useState } from "react"
import Image from "next/image"
import { Lock } from "lucide-react"
import { keyStep, percentFromPointer, type BeforeAfterPair } from "@/lib/before-after"
import { cn } from "@/lib/utils"

/** Controlled before/after slider. When locked, it ignores input (the parent re-centres it). */
export function BeforeAfterSlider({
  pair,
  percent,
  onChange,
  locked,
}: {
  pair: BeforeAfterPair
  percent: number
  onChange: (percent: number) => void
  locked: boolean
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [dragging, setDragging] = useState(false)

  function update(clientX: number) {
    const rect = ref.current?.getBoundingClientRect()
    if (rect) onChange(percentFromPointer(clientX, rect.left, rect.width))
  }

  const ease = dragging ? "" : "transition-[clip-path,left] duration-500 ease-[cubic-bezier(.22,1,.36,1)]"

  return (
    <div
      ref={ref}
      className={cn("relative h-full w-full touch-none select-none overflow-hidden", !locked && "cursor-ew-resize")}
      onPointerDown={(e) => {
        if (locked) return
        setDragging(true)
        e.currentTarget.setPointerCapture(e.pointerId)
        update(e.clientX)
      }}
      onPointerMove={(e) => dragging && update(e.clientX)}
      onPointerUp={() => setDragging(false)}
      onPointerCancel={() => setDragging(false)}
    >
      <Image src={pair.after} alt={`${pair.label} after visual enhancement`} fill sizes="(min-width: 1024px) 700px, 90vw" className="pointer-events-none object-cover" />
      <div className={cn("absolute inset-0", ease)} style={{ clipPath: `inset(0 ${100 - percent}% 0 0)` }}>
        <Image
          src={pair.before}
          alt={`${pair.label} before visual enhancement`}
          fill
          sizes="(min-width: 1024px) 700px, 90vw"
          className="pointer-events-none object-cover"
          style={pair.beforeFilter ? { filter: pair.beforeFilter } : undefined}
        />
      </div>
      <div className={cn("absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white/90", ease)} style={{ left: `${percent}%` }} />
      <div
        role="slider"
        tabIndex={locked ? -1 : 0}
        aria-label={`${pair.label}: drag to compare before and after`}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(percent)}
        aria-disabled={locked}
        onKeyDown={(e) => {
          if (locked) return
          const next = keyStep(percent, e.key)
          if (next !== null) { e.preventDefault(); onChange(next) }
        }}
        className={cn(
          "absolute top-1/2 grid h-11 w-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/92 shadow-lg backdrop-blur-sm",
          ease,
          dragging && "scale-110",
        )}
        style={{ left: `${percent}%` }}
      >
        {locked ? (
          <Lock size={15} className="text-muted-foreground" />
        ) : (
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" className="text-foreground">
            <path d="M5 3L2 8L5 13M11 3L14 8L11 13" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        )}
      </div>
      <span className="pointer-events-none absolute top-3.5 left-3.5 rounded-full bg-foreground/55 px-3 py-1.5 text-xs font-medium text-card backdrop-blur-sm">Before</span>
      <span className="pointer-events-none absolute top-3.5 right-3.5 rounded-full bg-foreground/55 px-3 py-1.5 text-xs font-medium text-card backdrop-blur-sm">After</span>
      <span className="pointer-events-none absolute bottom-3.5 left-4 text-sm font-bold text-white [text-shadow:0_1px_8px_rgba(0,0,0,.5)]">{pair.label}</span>
    </div>
  )
}
```

- [ ] **Step 6: Create `components/home/before-after-stack.tsx`**

```tsx
"use client"

import { useRef, useState } from "react"
import { motion, useReducedMotion } from "framer-motion"
import {
  BEFORE_AFTER_PAIRS, stackGeometry, cardHeightPct, pose, swapKeyframes, type CardRole,
} from "@/lib/before-after"
import { EASE_IN_OUT } from "@/lib/motion"
import { cn } from "@/lib/utils"
import { ScrollReveal } from "@/components/landing/scroll-reveal"
import { useMediaQuery } from "./use-media-query"
import { BeforeAfterSlider } from "./before-after-slider"

const SWAP_MS = 1000

export function BeforeAfterStack() {
  const [front, setFront] = useState(0)
  const [percents, setPercents] = useState([50, 50])
  const [spins, setSpins] = useState(0)
  const [swapping, setSwapping] = useState(false)
  const busy = useRef(false)
  const reduce = useReducedMotion()
  const wide = useMediaQuery("(min-width: 768px)") ?? true
  const g = stackGeometry(wide)

  function swap() {
    if (busy.current) return
    busy.current = true
    setSwapping(!reduce)
    setPercents((p) => p.map((v, i) => (i === front ? 50 : v))) // departing card re-centres + locks
    setFront((f) => 1 - f)
    setSpins((s) => s + 1)
    window.setTimeout(() => {
      busy.current = false
      setSwapping(false)
    }, reduce ? 50 : SWAP_MS)
  }

  return (
    <section id="visual-enhancement" className="px-6 py-24 md:py-32">
      <div className="mx-auto max-w-5xl">
        <ScrollReveal className="mb-16 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Visual Enhancement</p>
          <h2 className="font-serif text-3xl text-balance text-foreground md:text-5xl">See the Difference</h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
            Premium Visual Enhancement transforms empty spaces into aspirational living environments.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div className="relative w-full" style={{ aspectRatio: String(g.aspect) }}>
            {/* 3D stage */}
            <div className="absolute inset-0 [perspective:1600px] [transform-style:preserve-3d]">
              {BEFORE_AFTER_PAIRS.map((pair, i) => {
                const role: CardRole = i === front ? "front" : "back"
                return (
                  <motion.div
                    key={pair.id}
                    initial={false}
                    animate={swapping ? swapKeyframes(role, g) : pose(role, g)}
                    transition={swapping ? { duration: SWAP_MS / 1000, ease: EASE_IN_OUT, times: [0, 0.5, 1] } : { duration: reduce ? 0 : 0.3 }}
                    className="group absolute aspect-[16/10] rounded-3xl [transform-style:preserve-3d]"
                    style={{ width: `${g.cardWidth}%` }}
                  >
                    <div
                      className={cn(
                        "absolute inset-0 overflow-hidden rounded-3xl transition-[filter,box-shadow] duration-900",
                        role === "front"
                          ? "shadow-[0_40px_70px_-30px_rgba(26,26,26,.55)]"
                          : "shadow-[0_20px_40px_-24px_rgba(26,26,26,.35)] grayscale",
                      )}
                    >
                      <BeforeAfterSlider
                        pair={pair}
                        percent={percents[i]}
                        locked={role === "back"}
                        onChange={(p) => setPercents((prev) => prev.map((v, j) => (j === i ? p : v)))}
                      />
                    </div>
                    <div
                      className={cn(
                        "pointer-events-none absolute inset-0 rounded-3xl bg-background/50 transition-opacity duration-900",
                        role === "back" ? "opacity-100 group-hover:opacity-70" : "opacity-0",
                      )}
                    />
                    {role === "back" && (
                      <button
                        type="button"
                        onClick={swap}
                        aria-label="Show the other before and after example"
                        className="absolute inset-0 z-10 cursor-pointer rounded-3xl"
                      >
                        <span className="absolute right-4 bottom-3.5 translate-y-1.5 rounded-full bg-secondary px-3 py-1.5 text-xs font-bold text-ink opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                          View this one →
                        </span>
                      </button>
                    )}
                  </motion.div>
                )
              })}
            </div>

            {/* Swap button: outside the 3D context so it always stays on top */}
            <button
              type="button"
              onClick={swap}
              aria-label="Show the other before and after example"
              className="absolute z-20 grid h-[52px] w-[52px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-secondary text-ink shadow-[0_10px_24px_-8px_rgba(26,26,26,.45),0_0_0_4px_rgba(246,241,232,.9)] transition-[background,color,scale] duration-250 hover:scale-108 hover:bg-primary hover:text-white active:scale-94"
              style={{ left: `${g.cardWidth}%`, top: `${g.frontTop + cardHeightPct(g) / 2}%` }}
            >
              <motion.svg
                width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
                animate={{ rotate: -360 * spins }}
                transition={{ duration: reduce ? 0 : SWAP_MS / 1000, ease: EASE_IN_OUT }}
              >
                <path d="M20 11a8 8 0 0 0-14.3-4.9L4 8" /><path d="M4 3v5h5" /><path d="M4 13a8 8 0 0 0 14.3 4.9L20 16" /><path d="M20 21v-5h-5" />
              </motion.svg>
            </button>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
```

- [ ] **Step 7: Preview it temporarily**

In `app/page.tsx`, replace `import { BeforeAfter } from "@/components/landing/before-after"` with `import { BeforeAfterStack } from "@/components/home/before-after-stack"` and change `<BeforeAfter />` to `<BeforeAfterStack />`. (Task 12 moves it inside What You Get.)

```bash
git rm components/landing/before-after.tsx
```

- [ ] **Step 8: Check it against the prototype**

Run: `pnpm typecheck && pnpm test`, then `pnpm dev` at 1280px, side by side with `prototypes/before-after-stack.html`:
- The main card is bottom-left and draggable. The inactive card is top-right, grey with a 50% cream veil, and shows a lock on its handle.
- Hovering the back card shows "View this one →".
- Clicking the back card **or** the butter swap button (centred on the main card's right edge) runs the 1s 3D pass-through. The button spins a full turn and stays on top the whole time.
- The departing card's slider eases back to 50% and locks.
- Tab to the slider: ←/→ moves it 5%.

At 375px the cards stack with the smaller offset and the swap button is still on the main card's edge.

- [ ] **Step 9: Commit**

```bash
git add -A lib/before-after.ts tests/unit/before-after.test.ts components/home/before-after-slider.tsx components/home/before-after-stack.tsx app/page.tsx components/landing
git commit -m "feat: stacked before/after cards with 3D depth swap and swap button

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 11: Social Media phone turn

Reference: `docs/superpowers/specs/prototypes/social-phone.html` (spec §5.4b).

**Files:**
- Create: `lib/session-flag.ts`, `tests/unit/session-flag.test.ts`, `components/home/social-phone.tsx`
- Modify: `app/globals.css`, `app/page.tsx`
- Delete: `components/landing/social-media-ready.tsx`

**Interfaces:**
- Consumes: `EASE_OUT`, `EASE_GLIDE`, `EASE_IN_OUT` (Task 2), `SOCIAL_PHONE_VIDEO` (Task 8), `PlaceholderScene` (Task 9), `useMediaQuery` (Task 9)
- Produces:
  - `SOCIAL_PLAYED_COOKIE = "evince_social_played"`, `readCookie(cookieString, name)`, `hasSessionFlag(name, cookieString?)`, `setSessionFlag(name)`
  - `<SocialPhone />`, a section with `id="social-media"` and a `data-social-state="idle" | "playing" | "final"` attribute (used by e2e tests)

- [ ] **Step 1: Write the failing test**

`tests/unit/session-flag.test.ts`:
```ts
import { describe, expect, it } from "vitest"
import { SOCIAL_PLAYED_COOKIE, readCookie, hasSessionFlag } from "@/lib/session-flag"

describe("session flag", () => {
  it("uses the spec cookie name", () => {
    expect(SOCIAL_PLAYED_COOKIE).toBe("evince_social_played")
  })
  it("reads a cookie out of a cookie string", () => {
    expect(readCookie("a=1; evince_social_played=1; b=x%20y", "evince_social_played")).toBe("1")
    expect(readCookie("a=1; b=x%20y", "b")).toBe("x y")
    expect(readCookie("", "a")).toBeNull()
  })
  it("detects the flag only when set to 1", () => {
    expect(hasSessionFlag("evince_social_played", "evince_social_played=1")).toBe(true)
    expect(hasSessionFlag("evince_social_played", "evince_social_played=0")).toBe(false)
    expect(hasSessionFlag("evince_social_played", "other=1")).toBe(false)
  })
})
```

- [ ] **Step 2: Run it and confirm it fails**

Run: `pnpm test tests/unit/session-flag.test.ts`
Expected: FAIL (the module can't be resolved).

- [ ] **Step 3: Implement `lib/session-flag.ts`**

```ts
/** Session cookie (no expiry) → cleared when the browser restarts. */
export const SOCIAL_PLAYED_COOKIE = "evince_social_played"

export function readCookie(cookieString: string, name: string): string | null {
  for (const part of cookieString.split(";")) {
    const [key, ...rest] = part.trim().split("=")
    if (key === name) return decodeURIComponent(rest.join("="))
  }
  return null
}

export function hasSessionFlag(name: string, cookieString: string = document.cookie) {
  return readCookie(cookieString, name) === "1"
}

export function setSessionFlag(name: string) {
  document.cookie = `${name}=1; path=/; SameSite=Lax`
}
```

- [ ] **Step 4: Run the test and confirm it passes**

Run: `pnpm test tests/unit/session-flag.test.ts`
Expected: 3 passed.

- [ ] **Step 5: Add the state CSS at the end of `app/globals.css`**

```css
/* ---------- Social phone (spec §5.4b) ---------- */
/* Hidden until animated; motion's inline opacity overrides these once each animation starts. */
[data-social-state="idle"] :is([data-title], [data-rise], [data-text]),
[data-social-state="playing"] :is([data-title], [data-rise], [data-text]) { opacity: 0; }
[data-social-state="final"] [data-phone] { transform: rotate(90deg); }
[data-social-state="final"] [data-phone-wrap] { height: var(--turned-h); }
.phone-video { position: absolute; left: 50%; top: 50%; transform: translate(-50%, -50%) rotate(-90deg); object-fit: cover; }
```

- [ ] **Step 6: Create `components/home/social-phone.tsx`**

```tsx
"use client"

import { useEffect, useLayoutEffect, useState } from "react"
import { useAnimate, useInView, useReducedMotion } from "framer-motion"
import { EASE_GLIDE, EASE_IN_OUT, EASE_OUT } from "@/lib/motion"
import { SOCIAL_PHONE_VIDEO } from "@/lib/projects"
import { SOCIAL_PLAYED_COOKIE, hasSessionFlag, setSessionFlag } from "@/lib/session-flag"
import { PlaceholderScene } from "./how-it-works/placeholder-scene"
import { useMediaQuery } from "./use-media-query"

type State = "idle" | "playing" | "final"

const PHONE = {
  wide: { w: 240, h: 480, pad: 10 },
  narrow: { w: 160, h: 320, pad: 8 },
}

function Phone({ size }: { size: { w: number; h: number; pad: number } }) {
  const screenW = size.w - size.pad * 2
  const screenH = size.h - size.pad * 2
  return (
    <div
      data-phone
      className="relative rounded-[40px] bg-ink shadow-[0_30px_60px_-20px_rgba(26,26,26,.5)]"
      style={{ width: size.w, height: size.h, padding: size.pad }}
    >
      <div className="absolute top-4 left-1/2 z-10 h-2.5 w-14 -translate-x-1/2 rounded-full bg-ink" />
      <div className="relative h-full w-full overflow-hidden rounded-[30px] bg-[#0d0d0d]">
        {/* The 16:9 film is laid sideways inside the upright phone; it reads upright once the phone turns. */}
        {SOCIAL_PHONE_VIDEO ? (
          <video
            className="phone-video"
            style={{ width: screenH, height: screenW }}
            src={SOCIAL_PHONE_VIDEO.src}
            poster={SOCIAL_PHONE_VIDEO.poster}
            muted
            loop
            playsInline
            autoPlay
            preload="metadata"
          />
        ) : (
          <div className="phone-video" style={{ width: screenH, height: screenW }}>
            <PlaceholderScene palette={0} className="h-full w-full" />
          </div>
        )}
      </div>
    </div>
  )
}

function Copy() {
  return (
    <>
      <p className="text-lg leading-relaxed text-muted-foreground">
        Every Evince property film comes with a cut made for the feed, <strong className="text-foreground">at no extra cost</strong>.
      </p>
      <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
        Post it straight to Reels, TikTok and Shorts, where buyers are already scrolling.
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        {["Instagram Reels", "TikTok", "YouTube Shorts"].map((p) => (
          <span key={p} className="rounded-full border border-border bg-card px-3.5 py-1.5 text-sm font-semibold">{p}</span>
        ))}
      </div>
    </>
  )
}

export function SocialPhone() {
  const [scope, animate] = useAnimate<HTMLElement>()
  const inView = useInView(scope, { amount: 0.4, once: true })
  const reduce = useReducedMotion()
  const wide = useMediaQuery("(min-width: 1024px)")
  const [state, setState] = useState<State>("idle")

  // Already played this browser session (or reduced motion) → render the final state, no animation.
  useEffect(() => {
    if (reduce || hasSessionFlag(SOCIAL_PLAYED_COOKIE)) setState("final")
  }, [reduce])

  // Wide idle pose: phone centred under the title (its final home is the right column).
  useLayoutEffect(() => {
    if (!wide || state !== "idle") return
    const place = () => {
      const stage = scope.current?.querySelector<HTMLElement>("[data-stage]")
      const glide = scope.current?.querySelector<HTMLElement>("[data-glide]")
      if (stage && glide) glide.style.transform = `translateX(${-stage.clientWidth * 0.25}px)`
    }
    place()
    window.addEventListener("resize", place)
    return () => window.removeEventListener("resize", place)
  }, [wide, state, scope])

  useEffect(() => {
    if (!inView || state !== "idle" || wide === null) return
    setState("playing")
    const run = async () => {
      await Promise.all([
        animate("[data-title]", { opacity: [0, 1], y: [18, 0] }, { duration: 0.6, ease: EASE_OUT }),
        animate("[data-rise]", { opacity: [0, 1], y: [30, 0] }, { duration: 0.7, delay: 0.15, ease: EASE_OUT }),
      ])
      if (wide) {
        const stage = scope.current.querySelector<HTMLElement>("[data-stage]")!
        const shift = stage.clientWidth * 0.25
        // Hold 1s, then glide right while the text slides out from behind the phone.
        animate("[data-text]", { opacity: [0, 1], x: [300, 0], scale: [0.96, 1], filter: ["blur(6px)", "blur(0px)"] }, { duration: 1.25, delay: 1.08, ease: EASE_OUT })
        await animate("[data-glide]", { x: [-shift, 0] }, { duration: 1.1, delay: 1, ease: EASE_GLIDE })
        await animate("[data-phone]", { rotate: [0, 90] }, { duration: 0.9, delay: 0.3, ease: EASE_IN_OUT })
      } else {
        const turned = PHONE.narrow.w + 24
        await Promise.all([
          animate("[data-phone]", { rotate: [0, 90] }, { duration: 0.9, delay: 1, ease: EASE_IN_OUT }),
          animate("[data-phone-wrap]", { height: [PHONE.narrow.h + 24, turned] }, { duration: 0.9, delay: 1, ease: EASE_IN_OUT }),
        ])
        await animate("[data-text]", { opacity: [0, 1], y: [16, 0] }, { duration: 0.6, ease: EASE_OUT })
      }
      setSessionFlag(SOCIAL_PLAYED_COOKIE)
      setState("final")
    }
    run()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, state, wide])

  return (
    <section ref={scope} id="social-media" data-social-state={state} className="overflow-hidden px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        <div data-title className="text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Included with every film</p>
          <h2 className="font-serif text-3xl text-balance text-foreground md:text-5xl">Social Media Ready.</h2>
        </div>

        {wide === null ? (
          <div className="h-[520px]" />
        ) : wide ? (
          <div data-stage className="relative mt-10 h-[520px]">
            <div data-text className="absolute top-1/2 left-0 z-0 w-[44%] -translate-y-1/2">
              <Copy />
            </div>
            <div data-glide className="absolute top-1/2 left-3/4 z-10">
              <div data-rise className="-translate-x-1/2 -translate-y-1/2">
                <Phone size={PHONE.wide} />
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-10 flex flex-col items-center">
            <div
              data-phone-wrap
              data-rise
              className="grid place-items-center"
              style={{ height: PHONE.narrow.h + 24, ["--turned-h" as string]: `${PHONE.narrow.w + 24}px` }}
            >
              <Phone size={PHONE.narrow} />
            </div>
            <div data-text className="mt-8 max-w-md text-center [&_div]:justify-center">
              <Copy />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
```

- [ ] **Step 7: Swap it into the page and delete the old section**

In `app/page.tsx`, replace `import { SocialMediaReady } from "@/components/landing/social-media-ready"` with `import { SocialPhone } from "@/components/home/social-phone"` and change `<SocialMediaReady />` to `<SocialPhone />`.

```bash
git rm components/landing/social-media-ready.tsx
```

- [ ] **Step 8: Check it against the prototype**

Run: `pnpm typecheck && pnpm test`, then `pnpm dev` at 1280px, side by side with `prototypes/social-phone.html`:
- Scrolling to the section: the title and phone rise in, the phone is centred under the title, and it holds for 1s.
- The phone then glides right into its column while the copy slides out from behind it to the left.
- It then turns 90° around its **own centre** without jumping. The placeholder film fills the screen, sideways while upright and upright once turned.
- It stays down.
- Reload the page (same browser session): the section is already in its final state and doesn't animate. In DevTools → Application → Cookies, delete `evince_social_played` and reload: it plays again.

At 375px: title, phone, the phone turns in place (the wrapper shrinks), then the text fades in.

- [ ] **Step 9: Commit**

```bash
git add -A lib/session-flag.ts tests/unit/session-flag.test.ts components/home/social-phone.tsx app/globals.css app/page.tsx components/landing
git commit -m "feat: Social Media phone glide and turn, once per browser session

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 12: What You Get wrapper (featured film + deliverable cards)

Spec §5.4.

**Files:**
- Create: `components/home/what-you-get.tsx`
- Modify: `app/page.tsx`

**Interfaces:**
- Consumes: `getProject`, `FEATURED_FILM_ID` (Task 8), `VimeoPlayer` (Task 8), `useScrollTo` (Task 4), `BeforeAfterStack` (Task 10), `SocialPhone` (Task 11), `ScrollReveal`/`StaggerContainer`/`StaggerItem` (existing)
- Produces: `<WhatYouGet />`, a wrapper with `id="what-you-get"` containing `#featured-film`, `#visual-enhancement` and `#social-media`

- [ ] **Step 1: Create `components/home/what-you-get.tsx`**

Card lines are draft copy for owner review.

```tsx
"use client"

import { useRef } from "react"
import Image from "next/image"
import { useInView } from "framer-motion"
import { ArrowRight, Clapperboard, Smartphone, Sparkles } from "lucide-react"
import { FEATURED_FILM_ID, getProject } from "@/lib/projects"
import { useScrollTo } from "@/components/site/use-scroll-to"
import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/landing/scroll-reveal"
import { VimeoPlayer } from "./vimeo-player"
import { BeforeAfterStack } from "./before-after-stack"
import { SocialPhone } from "./social-phone"

const DELIVERABLES = [
  { icon: Clapperboard, title: "Cinematic Film", body: "A cinematic walkthrough of your listing, crafted from your photos.", target: "featured-film" },
  { icon: Sparkles, title: "Visual Enhancement", body: "Empty rooms styled into aspirational living spaces.", target: "visual-enhancement" },
  { icon: Smartphone, title: "Social Cut", body: "A feed-ready cut for Reels, TikTok and Shorts, included free.", target: "social-media" },
]

export function WhatYouGet() {
  const film = getProject(FEATURED_FILM_ID)
  const scrollTo = useScrollTo()
  const filmRef = useRef<HTMLDivElement>(null)
  const near = useInView(filmRef, { once: true, margin: "400px" })

  return (
    <div id="what-you-get">
      <section className="px-6 pt-24 md:pt-32">
        <div className="mx-auto max-w-6xl">
          <ScrollReveal className="mb-12 text-center">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">What You Get</p>
            <h2 className="font-serif text-3xl text-balance text-foreground md:text-5xl">Everything your listing needs to stand out</h2>
            <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
              One cinematic film, enhanced visuals and a social-ready cut, all from your listing photos.
            </p>
          </ScrollReveal>

          <ScrollReveal delay={0.1}>
            <div id="featured-film" ref={filmRef} className="relative mx-auto aspect-video max-w-5xl overflow-hidden rounded-3xl shadow-2xl">
              {near ? (
                <VimeoPlayer vimeoId={film.vimeoId} poster={film.poster} title={`${film.title} — ${film.location}`} />
              ) : (
                <Image src={film.poster} alt="" fill sizes="(min-width: 1024px) 1024px, 100vw" className="object-cover" />
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-foreground/80 to-transparent p-6 md:p-8">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-secondary">Featured film</p>
                <h3 className="mt-1 text-xl font-semibold text-card md:text-2xl">{film.title}</h3>
                <p className="mt-1 text-sm text-card/70">{film.location}</p>
              </div>
            </div>
          </ScrollReveal>

          <StaggerContainer className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-3" staggerDelay={0.12}>
            {DELIVERABLES.map((d) => (
              <StaggerItem key={d.title}>
                <button
                  type="button"
                  onClick={() => scrollTo(d.target)}
                  className="group h-full w-full rounded-3xl bg-card p-6 text-left shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-primary/10 text-primary">
                    <d.icon size={22} />
                  </span>
                  <h3 className="mt-5 text-lg font-semibold">{d.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d.body}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-primary">
                    See it <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </span>
                </button>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <BeforeAfterStack />
      <SocialPhone />
    </div>
  )
}
```

- [ ] **Step 2: Use it in `app/page.tsx`**

Replace the `BeforeAfterStack` and `SocialPhone` imports and elements with `import { WhatYouGet } from "@/components/home/what-you-get"` and one `<WhatYouGet />`, placed directly after `<HowItWorks />`.

- [ ] **Step 3: Check it**

Run: `pnpm typecheck`, then `pnpm dev`:
- The nav's "What You Get" scrolls to the heading, and the teal dot shows while you're inside the wrapper (including the before/after and phone sections).
- The featured film shows its poster until you scroll near, then plays muted with sound and fullscreen controls.
- Each card scrolls smoothly to its target (the featured film, the before/after stack, the phone).

- [ ] **Step 4: Commit**

```bash
git add components/home/what-you-get.tsx app/page.tsx
git commit -m "feat: What You Get section with featured film and deliverable cards

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 13: Our Story (scroll-lit), CTA, final page assembly

Spec §5.5, §5.6 and §5 (order).

**Files:**
- Create: `lib/our-story.ts`, `tests/unit/our-story.test.ts`, `components/home/our-story.tsx`, `components/home/cta.tsx`
- Modify: `app/globals.css`, `app/page.tsx`
- Delete: `components/landing/why-evince.tsx`, `components/landing/homepage-cta.tsx`, `components/landing/nn`

**Interfaces:**
- Consumes: `PrimaryCta` (Task 4), `ScrollReveal`
- Produces: `type Mark = "teal" | "butter"`, `type Token = { text: string; mark?: Mark }`, `STORY: Token[][]`, `plainText(tokens)`, `pieces(text)`, `isSpace(s)`, `wordCount(tokens)`, `<OurStory />`, `<Cta />`

- [ ] **Step 1: Write the failing test (it guards the verbatim copy)**

`tests/unit/our-story.test.ts`:
```ts
import { describe, expect, it } from "vitest"
import { STORY, plainText, pieces, isSpace, wordCount } from "@/lib/our-story"

describe("our story copy", () => {
  it("keeps the three paragraphs verbatim", () => {
    expect(STORY.map(plainText)).toEqual([
      "Real estate listings often rely on static images or traditional walkthrough videos. While these show the layout, they rarely capture the feeling of a property or help buyers imagine themselves living there.",
      "Evince was created to bridge that gap. By transforming listing photos into cinematic property films, we help agents present homes with more atmosphere and emotional impact, without requiring a full video shoot.",
      "The result is marketing that feels more premium, more memorable, and more engaging for buyers browsing online.",
    ])
  })
  it("highlights the four key phrases", () => {
    const marked = STORY.flat().filter((t) => t.mark).map((t) => [t.text, t.mark])
    expect(marked).toEqual([
      ["capture the feeling", "teal"],
      ["cinematic property films", "butter"],
      ["emotional impact", "teal"],
      ["more premium, more memorable", "butter"],
    ])
  })
  it("splits text into words and preserved spaces", () => {
    expect(pieces("a big  house")).toEqual(["a", " ", "big", "  ", "house"])
    expect(isSpace("  ")).toBe(true)
    expect(isSpace("big")).toBe(false)
    expect(wordCount(STORY[2])).toBe(18)
  })
})
```

- [ ] **Step 2: Run it and confirm it fails**

Run: `pnpm test tests/unit/our-story.test.ts`
Expected: FAIL (the module can't be resolved).

- [ ] **Step 3: Implement `lib/our-story.ts`**

```ts
export type Mark = "teal" | "butter"
export type Token = { text: string; mark?: Mark }

/** "Why Evince Exists": existing copy, verbatim, split so key phrases can be highlighted. */
export const STORY: Token[][] = [
  [
    { text: "Real estate listings often rely on static images or traditional walkthrough videos. While these show the layout, they rarely " },
    { text: "capture the feeling", mark: "teal" },
    { text: " of a property or help buyers imagine themselves living there." },
  ],
  [
    { text: "Evince was created to bridge that gap. By transforming listing photos into " },
    { text: "cinematic property films", mark: "butter" },
    { text: ", we help agents present homes with more atmosphere and " },
    { text: "emotional impact", mark: "teal" },
    { text: ", without requiring a full video shoot." },
  ],
  [
    { text: "The result is marketing that feels " },
    { text: "more premium, more memorable", mark: "butter" },
    { text: ", and more engaging for buyers browsing online." },
  ],
]

export const plainText = (tokens: Token[]) => tokens.map((t) => t.text).join("")

/** Words and whitespace runs, in order (so punctuation stays attached, spacing preserved). */
export const pieces = (text: string) => text.split(/(\s+)/).filter(Boolean)

export const isSpace = (s: string) => /^\s+$/.test(s)

export const wordCount = (tokens: Token[]) =>
  tokens.reduce((n, t) => n + pieces(t.text).filter((p) => !isSpace(p)).length, 0)
```

- [ ] **Step 4: Run the test and confirm it passes**

Run: `pnpm test tests/unit/our-story.test.ts`
Expected: 3 passed. Paragraph 3 counts as 18 "words": 17 real words plus the lone `,` that starts the third token (`", and more…"`). That comma is its own piece because it follows the highlighted phrase with no space, and it lights up like a word, which is intended.

- [ ] **Step 5: Create `components/home/our-story.tsx`**

```tsx
"use client"

import { Fragment, useRef } from "react"
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from "framer-motion"
import { STORY, pieces, isSpace, wordCount, type Mark, type Token } from "@/lib/our-story"
import { ScrollReveal } from "@/components/landing/scroll-reveal"

function Word({ progress, range, children }: { progress: MotionValue<number>; range: [number, number]; children: string }) {
  const opacity = useTransform(progress, range, [0.2, 1])
  return <motion.span style={{ opacity }}>{children}</motion.span>
}

const MARK_STYLE: Record<Mark, { image: string; size: [string, string]; position: string }> = {
  teal: { image: "linear-gradient(var(--primary), var(--primary))", size: ["0% 2px", "100% 2px"], position: "0 100%" },
  butter: { image: "linear-gradient(rgba(255,220,124,.6), rgba(255,220,124,.6))", size: ["0% 40%", "100% 40%"], position: "0 88%" },
}

function Highlight({ mark, progress, range, children }: { mark: Mark; progress: MotionValue<number>; range: [number, number]; children: React.ReactNode }) {
  const s = MARK_STYLE[mark]
  const backgroundSize = useTransform(progress, range, s.size)
  return (
    <motion.span style={{ backgroundImage: s.image, backgroundRepeat: "no-repeat", backgroundPosition: s.position, backgroundSize }}>
      {children}
    </motion.span>
  )
}

function Paragraph({ tokens }: { tokens: Token[] }) {
  const ref = useRef<HTMLParagraphElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] })
  const progress = reduce ? undefined : scrollYProgress
  const total = wordCount(tokens)
  let index = 0

  return (
    <p ref={ref} className="text-xl leading-snug text-foreground md:text-[1.7rem]">
      {tokens.map((token, ti) => {
        const start = index
        const inner = pieces(token.text).map((piece, pi) => {
          if (isSpace(piece) || !progress) return <Fragment key={pi}>{piece}</Fragment>
          const i = index++
          return <Word key={pi} progress={progress} range={[i / total, (i + 1) / total]}>{piece}</Word>
        })
        if (!progress) index += pieces(token.text).filter((p) => !isSpace(p)).length
        if (!token.mark) return <Fragment key={ti}>{inner}</Fragment>
        if (!progress) {
          const s = MARK_STYLE[token.mark]
          return (
            <span key={ti} style={{ backgroundImage: s.image, backgroundRepeat: "no-repeat", backgroundPosition: s.position, backgroundSize: s.size[1] }}>
              {inner}
            </span>
          )
        }
        return (
          <Highlight key={ti} mark={token.mark} progress={progress} range={[start / total, index / total]}>
            {inner}
          </Highlight>
        )
      })}
    </p>
  )
}

export function OurStory() {
  return (
    <section className="bg-surface-seam px-6 py-24 md:py-36">
      <div className="mx-auto max-w-3xl">
        <ScrollReveal className="mb-14 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-primary">Our Story</p>
          <h2 className="font-serif text-3xl text-balance text-foreground md:text-5xl">Why Evince Exists</h2>
        </ScrollReveal>
        <div className="space-y-8 text-center">
          {STORY.map((tokens, i) => <Paragraph key={i} tokens={tokens} />)}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 6: Add the aurora CSS at the end of `app/globals.css`**

```css
/* ---------- CTA aurora ---------- */
.cta-aurora {
  position: absolute; inset: -20%; pointer-events: none; filter: blur(40px);
  background:
    radial-gradient(40% 50% at 30% 50%, rgba(57,153,142,.18), transparent 70%),
    radial-gradient(35% 45% at 70% 55%, rgba(255,220,124,.28), transparent 70%);
  animation: aurora 14s ease-in-out infinite alternate;
}
@keyframes aurora { from { transform: translate3d(-4%,-2%,0) rotate(0deg); } to { transform: translate3d(4%,3%,0) rotate(8deg); } }
@media (prefers-reduced-motion: reduce) { .cta-aurora { animation: none; } }
```

- [ ] **Step 7: Create `components/home/cta.tsx`**

```tsx
import { PrimaryCta } from "@/components/site/buttons"
import { ScrollReveal } from "@/components/landing/scroll-reveal"

export function Cta() {
  return (
    <section className="relative overflow-hidden px-6 py-24 md:py-32">
      <div aria-hidden className="cta-aurora" />
      <div className="relative mx-auto max-w-3xl text-center">
        <ScrollReveal>
          <h2 className="font-serif text-3xl text-balance text-foreground md:text-5xl">
            Ready to make an unforgettable impression?
          </h2>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-muted-foreground">
            {"Let's create a cinematic experience that sells your listing before the first showing."}
          </p>
          <div className="mt-10">
            <PrimaryCta size="lg" />
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
```

- [ ] **Step 8: Write the final `app/page.tsx`**

The heavy below-the-fold sections are code-split with `next/dynamic` (spec §7). They still server-render.

```tsx
import dynamic from "next/dynamic"
import { Header } from "@/components/site/header"
import { Footer } from "@/components/site/footer"
import { Hero } from "@/components/home/hero"
import { RecentWorkCarousel } from "@/components/home/recent-work-carousel"
import { OurStory } from "@/components/home/our-story"
import { Cta } from "@/components/home/cta"

const HowItWorks = dynamic(() => import("@/components/home/how-it-works/how-it-works").then((m) => m.HowItWorks))
const WhatYouGet = dynamic(() => import("@/components/home/what-you-get").then((m) => m.WhatYouGet))

export default function Page() {
  return (
    <div className="bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <RecentWorkCarousel />
        <HowItWorks />
        <WhatYouGet />
        <OurStory />
        <Cta />
      </main>
      <Footer />
    </div>
  )
}
```

- [ ] **Step 9: Delete the remaining replaced sections and check for leftovers**

```bash
git rm components/landing/why-evince.tsx components/landing/homepage-cta.tsx components/landing/nn
grep -rn "landing/\(hero\|recent-work\|how-it-works\|before-after\|social-media-ready\|why-evince\|homepage-cta\|header\|footer\)" app components
```
Expected: the grep prints nothing.

- [ ] **Step 10: Check the whole page**

Run: `pnpm typecheck && pnpm test && pnpm build`
Expected: all tests pass and the build succeeds.

Run `pnpm dev` and scroll the full page:
Hero → Recent Work → How It Works (pinned) → What You Get (film, cards, before/after, phone) → Our Story → CTA → footer.
- **Our Story:** words brighten from grey to ink as each paragraph crosses mid-screen. "capture the feeling" and "emotional impact" get a teal underline sweep; "cinematic property films" and "more premium, more memorable" get a butter highlighter sweep.
- **CTA:** the heading copy is unchanged, the aurora drifts slowly, and **Get a Quote** goes to `/get-a-quote`.
- The "Ready to elevate your next listing?" block is gone.
- Section edges blend with no hard colour lines.

- [ ] **Step 11: Commit**

```bash
git add -A lib/our-story.ts tests/unit/our-story.test.ts components/home/our-story.tsx components/home/cta.tsx app/globals.css app/page.tsx components/landing
git commit -m "feat: scroll-lit Our Story, CTA section and final home page order

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 14: End-to-end checks and full verification

Spec §9.

**Files:**
- Create: `playwright.config.ts`, `tests/e2e/site.spec.ts`
- Modify: `package.json` (dev dependency), `.gitignore`

**Interfaces:**
- Consumes: `data-loader` (Task 6), `#social-media[data-social-state]` (Task 11), the `Main` nav label (Task 4), the redirect (Task 3)

- [ ] **Step 1: Install Playwright**

```bash
pnpm add -D @playwright/test@^1.55.0
pnpm exec playwright install chromium
printf "\n# playwright\n/test-results/\n/playwright-report/\n" >> .gitignore
```

- [ ] **Step 2: Create `playwright.config.ts`**

```ts
import { defineConfig, devices } from "@playwright/test"

export default defineConfig({
  testDir: "tests/e2e",
  timeout: 30_000,
  use: { baseURL: "http://localhost:3000" },
  webServer: {
    command: "pnpm build && pnpm start",
    url: "http://localhost:3000",
    reuseExistingServer: true,
    timeout: 180_000,
  },
  projects: [{ name: "chromium", use: { ...devices["Desktop Chrome"] } }],
})
```

- [ ] **Step 3: Write the e2e tests**

`tests/e2e/site.spec.ts`:
```ts
import { expect, test } from "@playwright/test"

test("old quote route permanently redirects", async ({ request }) => {
  const res = await request.get("/request-a-job", { maxRedirects: 0 })
  expect(res.status()).toBe(308)
  expect(res.headers()["location"]).toContain("/get-a-quote")
})

test("loader plays on load and reload, never on client navigation", async ({ page }) => {
  await page.goto("/")
  await expect(page.locator("[data-loader]")).toBeVisible()
  await expect(page.locator("[data-loader]")).toHaveCount(0, { timeout: 8_000 })

  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "About Us" }).click()
  await expect(page).toHaveURL(/\/about$/)
  await expect(page.locator("[data-loader]")).toHaveCount(0)

  await page.reload()
  await expect(page.locator("[data-loader]")).toBeVisible()
})

test("nav and CTAs point at the right places", async ({ page }) => {
  await page.goto("/")
  const nav = page.getByRole("navigation", { name: "Main" })
  await expect(nav.getByRole("link", { name: "Get a Quote" })).toHaveAttribute("href", "/get-a-quote")
  await expect(nav.getByRole("link", { name: "Recent Work" })).toHaveAttribute("href", "/recent-work")
  await expect(nav.getByRole("link", { name: "About Us" })).toHaveAttribute("href", "/about")
  await expect(page.locator('a[href="/request-a-job"]')).toHaveCount(0)
  await expect(page.getByRole("contentinfo").getByRole("link", { name: "Privacy Policy" })).toHaveAttribute("href", "/privacy")
})

test("social phone renders its final state once played this session", async ({ page, context }) => {
  await context.addCookies([{ name: "evince_social_played", value: "1", url: "http://localhost:3000" }])
  await page.goto("/")
  await expect(page.locator("#social-media")).toHaveAttribute("data-social-state", "final")
})

test("reduced motion skips the leaf gust", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" })
  const page = await context.newPage()
  await page.goto("/")
  await page.waitForTimeout(2_300)
  await expect(page.locator("canvas")).toHaveCount(0)
  await expect(page.locator("[data-loader]")).toHaveCount(0, { timeout: 3_000 })
  await context.close()
})
```

- [ ] **Step 4: Run all automated checks**

Run: `pnpm typecheck && pnpm test && pnpm test:e2e`
Expected: every unit test and all 5 e2e tests pass. If one fails, fix the code (not the test) unless the test contradicts the spec.

- [ ] **Step 5: Manual matrix (spec §9)**

With `pnpm build && pnpm start`, check every section at **375, 768, 1280 and 1440** widths, then again with DevTools "Emulate prefers-reduced-motion: reduce". Tick each item:
- [ ] Loader and leaves match the prototype; the hero rises in as the leaves clear.
- [ ] Carousel: click, swipe, ←/→, pills in sync, sound and fullscreen, View More.
- [ ] How It Works: pinned on desktop, looping mini scenes below 1024px, static with reduced motion.
- [ ] Before/after: the inactive card is locked and centred; both swap triggers work; the button stays on top mid-swap.
- [ ] Social phone: plays once, final state on reload, replays after deleting the cookie.
- [ ] Our Story words light up; the highlights draw in.
- [ ] Keyboard: Tab through the nav, the carousel, the slider, the swap button and every CTA. Focus rings are visible (teal).
- [ ] `/get-a-quote`: the form renders (don't submit without the owner's OK).

- [ ] **Step 6: Lighthouse**

With the production server running:
```bash
npx --yes lighthouse@12 http://localhost:3000 --preset=desktop --only-categories=performance,accessibility --quiet --chrome-flags="--headless" --output=json --output-path=./lighthouse-desktop.json
npx --yes lighthouse@12 http://localhost:3000 --only-categories=performance,accessibility --quiet --chrome-flags="--headless" --output=json --output-path=./lighthouse-mobile.json
node -e "for (const f of ['desktop','mobile']) { const r=require('./lighthouse-'+f+'.json'); console.log(f, Object.fromEntries(Object.entries(r.categories).map(([k,v])=>[k,Math.round(v.score*100)]))) }"
rm lighthouse-desktop.json lighthouse-mobile.json
```
Targets: Performance ≥ 90 desktop and ≥ 75 mobile; Accessibility ≥ 95. If Performance misses only because the intentional 2s loader delays LCP, **report the numbers to the user** instead of cutting the loader, since the loader is a product decision. Fix any accessibility failures.

- [ ] **Step 7: Commit**

```bash
git add playwright.config.ts tests/e2e package.json pnpm-lock.yaml .gitignore
git commit -m "test: e2e checks for redirect, loader, nav links and social replay rule

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

- [ ] **Step 8: Hand over for review (ask before pushing)**

Ask the user: "Ready to push `remodel/home-page` to GitHub so Vercel builds a preview URL?" Only on a yes:
```bash
git push -u origin remodel/home-page
```
Then share the Vercel preview link and repeat the owner's outstanding asset list (spec §8): logo SVG, second before/after pair, phone MP4, LinkedIn URL, email confirmation, and copy review (What You Get intro and cards, Social copy, Privacy, Terms).

Once each asset arrives, the swap is:
- **Logo:** replace `LOGO_RING`/`LOGO_MARK_PATH` in `components/site/logo.tsx` (the loader draws the same shapes), then regenerate `public/favicon.*`, `apple-touch-icon.png`, `web-app-manifest-*.png` and an OG image from the SVG (spec §4.5).
- **Before/after pair:** save it to `public/images/`, then update `BEFORE_AFTER_PAIRS[1]` and drop `placeholder`/`beforeFilter`.
- **Phone video:** save it to `public/videos/`, then set `SOCIAL_PHONE_VIDEO` in `lib/projects.ts` and update the `projects.test.ts` expectation.
- **LinkedIn and email:** update `CONTACT` in `lib/site-nav.ts`.
