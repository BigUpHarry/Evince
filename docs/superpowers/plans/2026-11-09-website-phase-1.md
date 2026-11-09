# Website Phase 1 Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild evincevideos.co.nz around the new offer: Home with two doors, /agents and /photographers funnels with short forms, a short /about, /contact, updated /terms and /privacy, redirects for every old route, and the loader on Home only.

**Architecture:** Next.js app router on the existing `remodel/home-page` branch. Data and rules that can be tested (nav, prices, listing count, form validation, form payloads) live in `lib/` and are covered by Vitest in the node environment. Pages are composed from small section components and covered by Playwright. A source scan test enforces the site's copy rules.

**Tech Stack:** Next.js, React, Tailwind, framer-motion, Lenis, react-hook-form, zod, Web3Forms (client side), @vimeo/player, Vitest, Playwright, pnpm 9.

**Spec:** `docs/WEBSITE-PLAN.md`. Section numbers below (§7.4 and so on) refer to it. Copy marked "verbatim" is copied exactly from the quoted lines in the spec.

## Global Constraints

- Work on branch `remodel/home-page`. Commit after every task. End each commit message with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. Never push or merge unless the user says so.
- Package manager: pnpm 9. Add no new dependencies.
- Don't upgrade `next`, `react`, `react-dom`, `framer-motion` or `tailwindcss`.
- Colours exactly: cream `#f6f1e8`, surface `#fffdf9`, ink `#1a1a1a`, teal `#39998e`, deep teal `#2d7a71`, deeper teal `#1f5f58`, sage `#7fbfb5`, butter `#ffdc7c`, amber `#e8b04a`. Use the existing Tailwind tokens.
- Fonts: DM Serif Display (`font-serif`) for headings, DM Sans (`font-sans`) for body.
- Easing for entrances `[0.22, 1, 0.36, 1]` (`EASE_OUT` in `lib/motion.ts`). Every animated component respects reduced motion.
- `pnpm typecheck` replaces lint (ESLint isn't installed). `next.config.mjs` ignores build type errors, so typecheck is the only type gate. Run `pnpm typecheck` and `pnpm test` before every commit.
- Don't run `pnpm build` or `pnpm test:e2e` while a dev server is running. They share `.next/`.
- Never submit a live form in tests or previews. Validation tests submit empty or invalid forms only.
- Copy rules (§2, §3): the category word is "listing film". "Cinematic" never appears. The only speed claim is 48 hours, never 24 or 30. Every price block carries "Prices include GST." No "Most popular". No AI words ("AI", "artificial intelligence") anywhere except `/terms` and `/privacy`. No free film is offered to agents: nothing on /agents says "free". The wholesale rate ($129, $109, $25 rooms, +$49) never appears on the site.
- Contact details: email `evince.help@gmail.com`, phone `027 505 7536` (`tel:+64275057536`), reply line `We reply within 2 hours during business hours.`, hours `8am to 6pm, Monday to Friday`.
- Films play on click, never as a looping background on page load.
- No testimonials exist yet. Build no testimonial sections in phase 1.

## Review Focus

1. A visitor lands fresh from an outreach link on `/agents?tier=campaign-pack#order`. The form shows the chosen tier and the order section is in view. A bad value such as `?tier=bogus` is ignored without errors. Tests: Task 3 (`parseTier`), Task 6 (e2e fresh load).
2. People type phone numbers in many shapes: `027 505 7536`, `+64 27 505 7536`, `(09) 123 4567`. All are accepted, as is any valid email. `hello` is rejected. Test: Task 4.
3. People paste links without a scheme, such as `www.dropbox.com/sh/abc` or `realestate.co.nz/123`. These are accepted and sent as `https://...`. Test: Task 4.
4. Web3Forms is down, or the access key is missing. The visitor sees a message with Harry's phone and the email, and what they typed stays in the form. Test: Task 4.
5. A direct load of a page other than Home shows its content immediately, with no loader and no hidden hero. Going back to Home by client navigation doesn't replay the loader. Test: Task 2.

## File Map

```
lib/
  site-nav.ts            MODIFY  new nav, contact details, navCtaFor, pathOf
  pricing.ts             CREATE  tiers, add ons, formatPrice, parseTier
  listing-count.ts       CREATE  November 2026 listing count
  our-story.ts           MODIFY  new "Why Evince exists" copy
  forms/lead-schemas.ts  CREATE  agent order and partner request schemas
  forms/submit-lead.ts   CREATE  Web3Forms payloads and submit
components/
  site/buttons.tsx       MODIFY  PrimaryCta takes label and href
  site/header.tsx        MODIFY  per page CTA, generic section scroll
  site/footer.tsx        MODIFY  new links, phone, NZ line
  site/loader/loader.tsx MODIFY  skip when already revealed
  site/loader/use-revealed.ts MODIFY  true when no loader is mounted
  site/section.tsx       CREATE  shared section wrapper
  site/film.tsx          CREATE  ClickToPlayFilm
  site/two-doors.tsx     CREATE  DoorButtons, TwoDoors
  site/staging-strip.tsx CREATE  one before and after with label
  site/page-hero.tsx     CREATE  hero for /agents and /photographers
  site/numbered-steps.tsx CREATE
  site/question-list.tsx CREATE
  home/hero.tsx          MODIFY  new copy, two doors
  home/cta.tsx           MODIFY  closing split
  home/our-story.tsx     MODIFY  founders link
  home/listing-count.tsx CREATE
  home/film-row.tsx      CREATE
  agents/pricing-tiers.tsx CREATE
  agents/promises.tsx    CREATE
  forms/agent-order-form.tsx CREATE
  forms/partner-request-form.tsx CREATE
  forms/lead-form-status.tsx CREATE
app/
  layout.tsx             MODIFY  loader out, default metadata
  page.tsx               MODIFY  new Home
  agents/page.tsx        CREATE
  photographers/page.tsx CREATE
  about/page.tsx         MODIFY  short About
  contact/page.tsx       MODIFY  rewrite
  terms/page.tsx         MODIFY  rewrite
  privacy/page.tsx       MODIFY  rewrite
  get-a-quote/, pricing/, recent-work/  DELETE (redirected)
next.config.mjs          MODIFY  redirects
public/images/founders/andre.jpg, harry.jpg  CREATE (downloaded)
tests/unit/              site-nav, pricing, listing-count, lead-forms, our-story, redirects, copy-rules
tests/e2e/site.spec.ts   MODIFY
```

**Parked for phase 2 (keep, don't import, excluded from the copy scan):** `components/home/how-it-works/`, `lib/how-it-works-timeline.ts`, `components/home/social-phone.tsx`, `lib/session-flag.ts`.

---

### Task 1: Nav, contact details and per page CTA

**Files:**
- Modify: `lib/site-nav.ts`, `components/site/buttons.tsx`, `components/site/header.tsx`, `components/site/footer.tsx`
- Test: `tests/unit/site-nav.test.ts`, `tests/e2e/site.spec.ts` (the "nav and CTAs" test)

**Interfaces:**
- Produces:
  - `type NavLink = { label: string; href: string; sectionId?: string }`
  - `NAV_LINKS: NavLink[]`, `LEGAL_LINKS: NavLink[]`
  - `CONTACT: { email: string; phone: string; phoneHref: string; replyLine: string; hours: string; linkedin: string }`
  - `navCtaFor(pathname: string): NavLink`
  - `pathOf(href: string): string`. The path part of an href, without hash or query. Empty becomes `"/"`.
  - `PrimaryCta({ label: string; href: string; size?: "md" | "lg"; className?: string; onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void })`
- Removes: `QUOTE_LABEL`, `QUOTE_HREF`

- [ ] **Step 1: Rewrite the unit test**

```ts
expect(NAV_LINKS.map((l) => [l.label, l.href])).toEqual([
  ["For Agents", "/agents"], ["For Photographers", "/photographers"], ["About", "/about"], ["Contact", "/contact"],
])
expect(LEGAL_LINKS).toEqual([{ label: "Terms", href: "/terms" }, { label: "Privacy", href: "/privacy" }])
expect(CONTACT).toMatchObject({
  email: "evince.help@gmail.com", phone: "027 505 7536", phoneHref: "tel:+64275057536",
  replyLine: "We reply within 2 hours during business hours.", hours: "8am to 6pm, Monday to Friday",
})
expect(navCtaFor("/agents")).toEqual({ label: "Get my first film", href: "/agents#order", sectionId: "order" })
expect(navCtaFor("/photographers")).toEqual({ label: "Get my free film", href: "/photographers#order", sectionId: "order" })
for (const p of ["/", "/about", "/contact", "/terms"]) expect(navCtaFor(p)).toEqual({ label: "Pick your path", href: "/#doors", sectionId: "doors" })
expect(pathOf("/#doors")).toBe("/")
expect(pathOf("/agents?tier=staged-film#order")).toBe("/agents")
```

- [ ] **Step 2: Run it and see it fail**

Run: `pnpm test tests/unit/site-nav.test.ts`. Expected: FAIL (`navCtaFor` is not exported).

- [ ] **Step 3: Implement `lib/site-nav.ts`**

Set the values above. `linkedin` stays `""`.

- [ ] **Step 4: Update `PrimaryCta`, header and footer**

- `PrimaryCta` renders `label` and links to `href`. Both are required. Pass `onClick` through.
- Header: the desktop and mobile CTA is `navCtaFor(pathname)`. `handleNav` scrolls with `scrollTo(link.sectionId)` and calls `preventDefault` when `link.sectionId` is set and `pathname === pathOf(link.href)`. Use this for nav links and the CTA. `isActive(link)` is `pathname === link.href`. Drop `useActiveSection`, because no nav link has a section now.
- Footer: tagline `Listing films from the photos you already have.` Columns: Pages (`NAV_LINKS`) and Legal (`LEGAL_LINKS`). Mail link and a phone link (`CONTACT.phoneHref`, visible text `CONTACT.phone`). Bottom row: `Made in New Zealand. Serving New Zealand wide.` then `© 2026 Evince.`
- Find every other `<PrimaryCta` with `grep -rn "<PrimaryCta" components app`. Give each remaining call site `label="Pick your path" href="/#doors"` for now. Tasks 5 and 10 replace or delete them.

- [ ] **Step 5: Rewrite the e2e "nav and CTAs" test**

On `/`: the Main nav has links `For Agents` → `/agents`, `For Photographers` → `/photographers`, `About` → `/about`, `Contact` → `/contact`, and `Pick your path` → `/#doors`. The footer `Privacy` link → `/privacy`. The footer has a link with href `tel:+64275057536`. On `/agents` the Main nav CTA is `Get my first film`. On `/photographers` it is `Get my free film`. (The /agents and /photographers checks pass once Tasks 6 and 7 exist. Mark them `test.fixme` until then and remove the fixme in Task 7.)

- [ ] **Step 6: Verify and commit**

Run `pnpm typecheck` and `pnpm test`. Expected: both pass. Commit: `feat: new nav, contact details and per page CTA`.

---

### Task 2: Loader on Home only

**Files:**
- Modify: `app/layout.tsx`, `app/page.tsx`, `components/site/loader/loader.tsx`, `components/site/loader/use-revealed.ts`
- Test: `tests/e2e/site.spec.ts` (the loader and reduced motion tests)

**Interfaces:**
- Consumes: nothing new.
- Produces: `useRevealed()` returns `true` when no `[data-loader]` element is in the document when its effect runs, or when `document.documentElement.dataset.revealed === "true"`.

- [ ] **Step 1: Rewrite the loader e2e test**

Name it `loader plays on Home only, never on client navigation`.

- `goto("/agents")`: `[data-loader]` count is 0, and the `h1` is visible within 1 second. (Use `/about` until Task 6 adds /agents, then switch.)
- `goto("/")`: `[data-loader]` is visible, then its count is 0 within 8 seconds.
- Click Main nav `About`, then click the header logo link back to `/`. `[data-loader]` count stays 0 and the Home `h1` is visible.
- `reload()`: `[data-loader]` is visible.

Keep the reduced motion test, which checks for no canvas, the loader gone within 3 seconds and no hydration messages. Replace its `#social-media` check with `await expect(page.locator("h1")).toBeVisible()`.

- [ ] **Step 2: Run it and see it fail**

Run: `pnpm test:e2e -g "loader plays on Home only"`. Expected: FAIL (the loader shows on /about).

- [ ] **Step 3: Implement**

- Move `<Loader />` from `app/layout.tsx` into `app/page.tsx` as its last child. Keep the `<noscript>` style in the layout.
- `Loader`: initial state is lazy. It is `"done"` when `typeof document !== "undefined" && document.documentElement.dataset.revealed === "true"`, otherwise `"loading"`. Update the doc comment: it plays on full loads of Home, and never on client navigation back to Home.
- `useRevealed`: add the no loader check described in Interfaces.

- [ ] **Step 4: Run the e2e tests and see them pass**

Run: `pnpm test:e2e -g "loader|reduced motion"`. Expected: PASS.

- [ ] **Step 5: Commit**

Commit: `feat: run the loader on Home only`.

---

### Task 3: Prices and listing count data

**Files:**
- Create: `lib/pricing.ts`, `lib/listing-count.ts`
- Test: `tests/unit/pricing.test.ts`, `tests/unit/listing-count.test.ts`

**Interfaces:**
- Produces, from `lib/pricing.ts`:
  - `type TierId = "listing-film" | "staged-film" | "campaign-pack"`
  - `type Tier = { id: TierId; name: string; price: number; recommended: boolean; whoFor: string; includes: string[] }`
  - `TIERS: Tier[]`, ordered cheapest first
  - `formatPrice(n: number): string`
  - `parseTier(value: string | null | undefined): TierId | null`
  - `tierById(id: TierId): Tier`
  - `FROM_PRICE: number`
  - `ADD_ONS_LINE`, `OFFICE_PACK_LINE`, `GST_LINE`: `string`
- Produces, from `lib/listing-count.ts`:
  - `type RegionCount = { region: string; checked: number; withVideo: number }`
  - `LISTING_COUNT: { month: string; regions: RegionCount[] }`
  - `withoutVideo(r: RegionCount): number`
  - `countTotals(regions: RegionCount[]): { checked: number; withoutVideo: number }`

- [ ] **Step 1: Write the failing tests**

```ts
expect(TIERS.map((t) => [t.id, t.name, t.price, t.recommended])).toEqual([
  ["listing-film", "Listing Film", 249, false],
  ["staged-film", "Staged Film", 349, true],
  ["campaign-pack", "Campaign Pack", 549, false],
])
expect(tierById("listing-film").includes).toEqual(["60 to 90 second film", "Vertical reel", "Your branding", "Captions", "Music", "1 revision round"])
expect(tierById("staged-film").includes).toEqual(["Everything in Listing Film", "Up to 4 empty rooms shown furnished"])
expect(tierById("campaign-pack").includes).toEqual(["Everything in Staged Film", "4 reels across the sale (Just Listed, Open Home, Price Update, Sold)", "3 short ad cuts", "Same day delivery"])
expect(TIERS.map((t) => t.whoFor)).toEqual(["Any listing", "Listings with empty or dated rooms", "Listings you want to promote hard"])
expect(formatPrice(249)).toBe("$249"); expect(formatPrice(1990)).toBe("$1,990")
expect(FROM_PRICE).toBe(249)
expect(parseTier("staged-film")).toBe("staged-film")
expect(parseTier("bogus")).toBeNull(); expect(parseTier(null)).toBeNull(); expect(parseTier("")).toBeNull()
expect(ADD_ONS_LINE).toBe("Same day delivery +$99. Extra staged rooms $39 each.")
expect(OFFICE_PACK_LINE).toBe("Office pack: 10 Listing Films for $1,990, prepaid. Any agent in your office can use them. Valid 6 months.")
expect(GST_LINE).toBe("Prices include GST.")

expect(LISTING_COUNT.month).toBe("November 2026")
expect(LISTING_COUNT.regions).toEqual([
  { region: "Auckland", checked: 100, withVideo: 27 },
  { region: "Taranaki", checked: 100, withVideo: 49 },
])
expect(LISTING_COUNT.regions.map(withoutVideo)).toEqual([73, 51])
expect(countTotals(LISTING_COUNT.regions)).toEqual({ checked: 200, withoutVideo: 124 })
```

- [ ] **Step 2: Run them and see them fail**

Run: `pnpm test tests/unit/pricing.test.ts tests/unit/listing-count.test.ts`. Expected: FAIL (modules not found).

- [ ] **Step 3: Implement both modules**

`formatPrice` uses `toLocaleString("en-NZ")`. `FROM_PRICE` is derived from `TIERS`.

- [ ] **Step 4: Run the tests and see them pass, then commit**

Commit: `feat: price tiers and listing count data`.

---

### Task 4: Lead form validation and submit

**Files:**
- Create: `lib/forms/lead-schemas.ts`, `lib/forms/submit-lead.ts`
- Test: `tests/unit/lead-forms.test.ts`

**Interfaces:**
- Consumes: `CONTACT` (Task 1), `parseTier` and `tierById` and `formatPrice` (Task 3).
- Produces, from `lead-schemas.ts`:
  - `normaliseLink(raw: string): string`. Trims, and adds `https://` when there is no `http://` or `https://`.
  - `isEmailOrPhone(raw: string): boolean`
  - `agentOrderSchema`, a zod object `{ name, contact, listingLink, tier, botcheck }`
  - `partnerRequestSchema`, a zod object `{ name, contact, businessName, galleryLink, botcheck }`
  - `type AgentOrderValues`, `type PartnerRequestValues` (zod input types)
  - `AGENT_ORDER_DEFAULTS`, `PARTNER_REQUEST_DEFAULTS`, with all fields `""`
- Produces, from `submit-lead.ts`:
  - `type LeadKind = "agent-order" | "partner-request"`
  - `type LeadResult = { success: true } | { success: false; error: string }`
  - `LEAD_ERROR: string`
  - `buildLeadPayload(kind: "agent-order", v: AgentOrderValues, key: string): Record<string, string>`, plus an overload for `"partner-request"` with `PartnerRequestValues`
  - `submitLead(kind, values): Promise<LeadResult>`, with the same overloads

**Rules:**
- `name` must be at least 2 characters after trimming (`Enter your name`).
- `contact` must pass `isEmailOrPhone` (`Enter a phone number or email`). Phone means: after removing spaces, `+`, `-`, `(` and `)`, 7 to 15 digits remain.
- Links are normalised with `normaliseLink`, then must parse as a URL whose host contains a dot. Messages: `Paste the listing or gallery link` and `Paste a link to a recent gallery`.
- `businessName` must be at least 2 characters (`Enter your business name`).
- `tier` is a string, `""` allowed.
- `botcheck` is a string.

- [ ] **Step 1: Write the failing tests**

```ts
for (const ok of ["027 505 7536", "+64 27 505 7536", "(09) 123 4567", "jane@agency.co.nz"]) expect(isEmailOrPhone(ok)).toBe(true)
for (const bad of ["hello", "12345", ""]) expect(isEmailOrPhone(bad)).toBe(false)
expect(normaliseLink(" www.dropbox.com/sh/abc ")).toBe("https://www.dropbox.com/sh/abc")
expect(normaliseLink("realestate.co.nz/123")).toBe("https://realestate.co.nz/123")
expect(normaliseLink("http://x.co.nz")).toBe("http://x.co.nz")

const agent = { ...AGENT_ORDER_DEFAULTS, name: "Jane Agent", contact: "027 505 7536", listingLink: "trademe.co.nz/a/123", tier: "staged-film" }
const parsed = agentOrderSchema.parse(agent)
expect(parsed.listingLink).toBe("https://trademe.co.nz/a/123")
expect(agentOrderSchema.safeParse({ ...agent, listingLink: "not a link" }).success).toBe(false)
expect(partnerRequestSchema.safeParse({ ...PARTNER_REQUEST_DEFAULTS, name: "Sam", contact: "sam@lens.co.nz", businessName: "", galleryLink: "lens.co.nz/g/1" }).success).toBe(false)

const p = buildLeadPayload("agent-order", parsed, "KEY")
expect(p).toMatchObject({ access_key: "KEY", subject: "New film order: Jane Agent", from_name: "Jane Agent",
  "Name": "Jane Agent", "Phone or email": "027 505 7536", "Listing link": "https://trademe.co.nz/a/123", "Tier": "Staged Film ($349)" })
expect(buildLeadPayload("agent-order", { ...parsed, tier: "" }, "KEY").Tier).toBe("Not chosen")
expect(buildLeadPayload("partner-request", partnerRequestSchema.parse({ ...PARTNER_REQUEST_DEFAULTS, name: "Sam", contact: "sam@lens.co.nz", businessName: "Lens Co", galleryLink: "lens.co.nz/g/1" }), "KEY"))
  .toMatchObject({ subject: "New partner request: Lens Co", "Business": "Lens Co", "Gallery link": "https://lens.co.nz/g/1", "Email or phone": "sam@lens.co.nz" })

expect(LEAD_ERROR).toBe("We couldn't send that just now. Please call Harry on 027 505 7536 or email evince.help@gmail.com.")
// submitLead, with fetch stubbed by vi.stubGlobal and the key set by vi.stubEnv:
// botcheck "x": resolves { success: true } and fetch is never called
// NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY unset: resolves { success: false, error: LEAD_ERROR }
// fetch rejects: resolves { success: false, error: LEAD_ERROR }
// fetch resolves ok with { success: true }: resolves { success: true }, POSTed to https://api.web3forms.com/submit
```

- [ ] **Step 2: Run them and see them fail**

Run: `pnpm test tests/unit/lead-forms.test.ts`. Expected: FAIL (modules not found).

- [ ] **Step 3: Implement both modules**

`submitLead` validates with the matching schema first and returns `LEAD_ERROR` if validation fails. The fetch, headers and error handling follow the existing `lib/quote-request-submit.ts`, which stays in place until Task 10. `LEAD_ERROR` is built from `CONTACT`.

- [ ] **Step 4: Run the tests and see them pass, then commit**

Commit: `feat: lead form schemas and Web3Forms submit`.

---

### Task 5: Home page

**Files:**
- Create: `components/site/section.tsx`, `components/site/film.tsx`, `components/site/two-doors.tsx`, `components/home/listing-count.tsx`, `components/home/film-row.tsx`
- Modify: `app/page.tsx`, `app/layout.tsx` (metadata), `components/home/hero.tsx`, `components/home/cta.tsx`, `components/home/our-story.tsx`, `lib/our-story.ts`
- Test: `tests/unit/our-story.test.ts`, `tests/e2e/site.spec.ts`

**Interfaces:**
- Consumes: `PrimaryCta`, `SecondaryButton`, `PROJECTS` and `getProject` and `FEATURED_FILM_ID` (`lib/projects.ts`), `VimeoPlayer`, `LISTING_COUNT` and `countTotals` and `withoutVideo`, `FROM_PRICE` and `formatPrice` and `GST_LINE`.
- Produces:
  - `Section({ id?: string; eyebrow?: string; heading?: string; className?: string; children: React.ReactNode })`. A padded `max-w-6xl` section with a serif `h2` when `heading` is set. Every later page uses it.
  - `ClickToPlayFilm({ project: Project; className?: string })`. Shows the poster with a play button labelled `Play ${project.title}`, with title and location below. On click it mounts `VimeoPlayer` in place. Nothing loads from Vimeo before the click.
  - `DoorButtons({ className?: string })`. Two `PrimaryCta size="lg"`: `I'm an agent` → `/agents` and `I'm a photographer` → `/photographers`.
  - `TwoDoors()`. The section with `id="doors"` and the two cards.

- [ ] **Step 1: Rewrite the our story test**

`STORY.map(plainText)` equals these two paragraphs. They are the §6.8 copy, verbatim, split after the second sentence:

```
"Most listings never get a video. A shoot costs time and money that many listings can't justify."
"Evince turns the photos a listing already has into a film that shows how the home feels to move through, with no film crew. Nothing in the home is changed, and a person watches every film before it goes out."
```

Marks: `never get a video` teal, `the photos a listing already has` butter, `a person watches every film` teal.

- [ ] **Step 2: Run it and see it fail, then update `lib/our-story.ts` and see it pass**

Run: `pnpm test tests/unit/our-story.test.ts`.

- [ ] **Step 3: Write the Home e2e test**

Name it `home says what we are and splits visitors`.

- `h1` is `Listing films from the photos you already have.`
- The text `Films from $249. Prices include GST.` is visible.
- `#doors` contains links to `/agents` (`See films and prices`) and `/photographers` (`Become a partner`).
- `124 of 200 listings had no video.` is visible.
- No `iframe[src*="vimeo"]` exists until `Play Modern Family Residence` is clicked. After the click, one exists.
- There are three `Play ...` buttons in the examples row, plus the demo.
- A `Meet the founders` link goes to `/about`.
- `Ready to start?` is visible.
- Delete the two `social media` e2e tests (the section is parked).

- [ ] **Step 4: Build the Home sections**

Section order and copy follow §6, verbatim:

1. Hero. Modify `hero.tsx`. The eyebrow is removed. The `h1`, sub and small line come from §6.1, and the small line is built from `formatPrice(FROM_PRICE)` and `GST_LINE`. Use `DoorButtons`. The scroll cue goes to `film`.
2. `Section id="film"` with `ClickToPlayFilm` for the featured film.
3. `ListingCount`. Big line `124 of 200 listings had no video.` with the sub from §6.4, both built from the data.
4. `TwoDoors`, with the card copy from §6.5.
5. `FilmRow`. The three `PROJECTS` as `ClickToPlayFilm`.
6. Three lines. `Section heading="How it works"` with `Send us the photos. We make and check the film. You publish it.`
7. `OurStory`. The heading reads `Why Evince exists`. Add a `SecondaryButton` `Meet the founders` → `/about`.
8. `Cta` becomes the closing split: `h2` `Ready to start?` and `DoorButtons`. Remove the old sub line.

Layout default metadata uses the Home title and description from §13.

- [ ] **Step 5: Verify and commit**

Run `pnpm typecheck`, `pnpm test`, then `pnpm test:e2e -g "home says|loader"`. Expected: all pass. Commit: `feat: new Home with two doors and listing count`.

---

### Task 6: /agents page

**Files:**
- Create: `app/agents/page.tsx`, `components/site/page-hero.tsx`, `components/site/staging-strip.tsx`, `components/site/numbered-steps.tsx`, `components/site/question-list.tsx`, `components/agents/pricing-tiers.tsx`, `components/agents/promises.tsx`, `components/forms/agent-order-form.tsx`, `components/forms/lead-form-status.tsx`
- Test: `tests/e2e/site.spec.ts`

**Interfaces:**
- Consumes: `Section`, `ClickToPlayFilm`, `TIERS` and `formatPrice` and `parseTier` and `tierById` and `ADD_ONS_LINE` and `OFFICE_PACK_LINE` and `GST_LINE`, `agentOrderSchema` and `AGENT_ORDER_DEFAULTS` and `submitLead`, `CONTACT`, `BeforeAfterSlider` and `BEFORE_AFTER_PAIRS[0]`, `useScrollTo`.
- Produces:
  - `PageHero({ title: string; sub: string; ctaLabel: string; ctaHref: string; note: string })`. Shows immediately, with no `useRevealed`.
  - `StagingStrip({ line: string; link?: { href: string; label: string } })`. Holds its own percent state, starting at 50. The after side carries a visible `Virtually staged` badge.
  - `NumberedSteps({ heading: string; steps: string[]; note?: string })`
  - `QuestionList({ heading: string; items: { q: string; a: string }[] })`. Native `<details>`, so it works without JavaScript.
  - `LeadFormStatus({ status: "idle" | "submitting" | "success" | "error"; error: string | null; successText: string })`
  - `AgentOrderForm()`. Reads `useSearchParams().get("tier")` through `parseTier`. Must be rendered inside `<Suspense>`.

- [ ] **Step 1: Write the /agents e2e tests**

Name the first `agents page shows prices and takes an order`. On `goto("/agents")`:

- `h1` is `A listing film from the photos you already have.`
- `[data-loader]` count is 0.
- `$249`, `$349` and `$549` are visible. `Recommended` is visible in the Staged Film card. `Most popular` doesn't appear.
- `Prices include GST.` is visible.
- `main` doesn't contain `/\bfree\b/i`.
- `Virtually staged` is visible.
- Clicking the Staged Film card's `Get my first film` changes the URL to contain `tier=staged-film`, `#order` comes into view, and `You picked: Staged Film, $349.` is visible.
- Submitting the empty form shows `Enter your name`, `Enter a phone number or email` and `Paste the listing or gallery link`.
- A `tel:+64275057536` link is near the form.

Name the second `agents order link from outreach keeps the tier`. `goto("/agents?tier=campaign-pack#order")`: `#order` is in the viewport and `You picked: Campaign Pack, $549.` is visible. `goto("/agents?tier=bogus")`: `You picked` doesn't appear and there are no page errors.

- [ ] **Step 2: Run them and see them fail**

Run: `pnpm test:e2e -g "agents"`. Expected: FAIL (404).

- [ ] **Step 3: Build the components and the page**

Sections and copy follow §7, verbatim, in this order:

1. `PageHero` (§7.1), with `ctaHref="/agents#order"`.
2. `ClickToPlayFilm` for the featured film, full width.
3. `StagingStrip`, with the §7.3 line and a link to `#pricing` labelled `See the Staged Film`.
4. `PricingTiers` in `Section id="pricing"`. Each card shows name, price, `whoFor` and `includes`, plus a `Recommended` badge when `recommended` is true. Each card's `PrimaryCta` reads `Get my first film`, with `href={`/agents?tier=${id}#order`}`. Its `onClick` calls `preventDefault`, then `router.replace(href, { scroll: false })`, then `scrollTo("order")`. Below the cards come `ADD_ONS_LINE`, `OFFICE_PACK_LINE` and `GST_LINE`.
5. `Promises` (§7.5). The accuracy card gets `id="accuracy"`.
6. `NumberedSteps` with the three steps in §7.6.
7. `QuestionList` with the five questions in §7.8.
8. `Section id="order"` containing `<Suspense><AgentOrderForm /></Suspense>`.

The form has three fields: `Your name`, `Phone or email`, `Listing or gallery link`. Add a hidden honeypot `botcheck`, using the same pattern as the existing `quote-request-form.tsx`. The tier line shows only when a tier is set. The button reads `Send my listing`. Under it: `CONTACT.replyLine` + ` Or call Harry on ` + the phone link. Small print: `By sending a listing you confirm you can use its photos. See our terms.`, with `terms` linking to `/terms`. The success text is `Thanks. We've got your listing and we'll be in touch within 2 hours during business hours.` On error, show `LEAD_ERROR` and keep what was typed.

Metadata comes from the /agents row in §13.

- [ ] **Step 4: Verify and commit**

Run `pnpm typecheck`, `pnpm test`, then `pnpm test:e2e -g "agents|loader"`. Switch the loader test's first `goto` to `/agents`. Expected: all pass. Commit: `feat: agents page with tiers and order form`.

---

### Task 7: /photographers page

**Files:**
- Create: `app/photographers/page.tsx`, `components/forms/partner-request-form.tsx`
- Test: `tests/e2e/site.spec.ts`

**Interfaces:**
- Consumes: `Section`, `PageHero`, `ClickToPlayFilm`, `StagingStrip`, `NumberedSteps`, `QuestionList`, `LeadFormStatus`, `partnerRequestSchema` and `PARTNER_REQUEST_DEFAULTS` and `submitLead`, `CONTACT`.
- Produces: `PartnerRequestForm()`

- [ ] **Step 1: Write the e2e test**

Name it `photographers page explains the partnership without the wholesale rate`. On `goto("/photographers")`:

- `h1` is `Add video to every shoot. Without filming it.`
- `1 free film from a recent shoot. For photography businesses. No contract, no minimum.` is visible.
- `We never contact your agents. Your clients stay yours.` is visible.
- `$229 to $279` is visible.
- `main` doesn't contain `$129`, `$109` or `+$49`.
- `We're taking 5 partners this summer.` is visible, and `Auckland and Taranaki` doesn't appear.
- `You have 14 days to try it with them.` is visible.
- Submitting the empty form shows `Enter your name`, `Enter a phone number or email`, `Enter your business name` and `Paste a link to a recent gallery`.

Remove the `fixme` from Task 1's nav CTA checks.

- [ ] **Step 2: Run it and see it fail**

Run: `pnpm test:e2e -g "photographers"`. Expected: FAIL (404).

- [ ] **Step 3: Build the page**

Sections and copy follow §8, verbatim. Section 5 (testimonials) is skipped. Order:

1. `PageHero` (§8.1), with `ctaHref="/photographers#order"`.
2. `ClickToPlayFilm` for the featured film, then `StagingStrip` with `Staged rooms are always labelled Virtually staged.`
3. `NumberedSteps`, with the four steps and the note (§8.3).
4. What it earns you (§8.4), ending with `Prices include GST.`
5. Your free film (§8.6).
6. The scarcity line (§8.7).
7. Terms in plain words (§8.8).
8. `QuestionList` with the five questions in §8.9.
9. `Section id="order"` with `PartnerRequestForm`.

The form has four fields: `Your name`, `Email or phone`, `Business name`, `Link to a recent gallery`, plus the honeypot. The button reads `Send my gallery`. The reply line and phone link match the agent form. The success text is `Thanks. We've got your gallery and we'll be in touch within 2 hours during business hours.`

Metadata comes from the /photographers row in §13.

- [ ] **Step 4: Verify and commit**

Run `pnpm typecheck`, `pnpm test`, then `pnpm test:e2e -g "photographers|nav"`. Expected: all pass. Commit: `feat: photographers page with partner request form`.

---

### Task 8: /about and /contact

**Files:**
- Modify: `app/about/page.tsx`, `app/contact/page.tsx`
- Create: `public/images/founders/andre.jpg`, `public/images/founders/harry.jpg`
- Test: `tests/e2e/site.spec.ts`

**Interfaces:**
- Consumes: `Section`, `DoorButtons`, `CONTACT`, `Header`, `Footer`.

- [ ] **Step 1: Write the e2e test**

Name it `about and contact show the people and the details`.

- `/about`: `h1` is `Who makes your films.` `img[alt="Andre Cronin-Nwofor"]` and `img[alt="Harry Wood"]` are visible. LinkedIn links go to `https://www.linkedin.com/in/andre-cronin-nwofor-71669a34b/` and `https://www.linkedin.com/in/harry-wood-a959ab337/`.
- `/contact`: there are links `mailto:evince.help@gmail.com` and `tel:+64275057536`. `8am to 6pm, Monday to Friday` is visible. `main` contains links to `/agents` and `/photographers`.

- [ ] **Step 2: Run it and see it fail**

Run: `pnpm test:e2e -g "about and contact"`. Expected: FAIL.

- [ ] **Step 3: Download the founder photos**

```bash
mkdir -p public/images/founders
curl -sfL -o public/images/founders/andre.jpg https://www.ngaro.net/assets/img/founder-andre.jpg
curl -sfL -o public/images/founders/harry.jpg https://www.ngaro.net/assets/img/founder-harry.jpg
```

Expected: two JPEG files, each 400 x 400.

- [ ] **Step 4: Build both pages**

- /about follows §9 verbatim. Use the role lines from §9.2. LinkedIn links get `rel="me noopener"` and `target="_blank"`. The Talk to us section has the email, the phone and a link to `/contact`. Metadata comes from the /about row in §13.
- /contact uses `Header` and `Footer` and follows §10. Routing lines link to `/agents` and `/photographers`. Show the email, phone, `CONTACT.replyLine` and `CONTACT.hours`, then `DoorButtons`. Metadata comes from the /contact row in §13.

- [ ] **Step 5: Verify and commit**

Run `pnpm typecheck`, `pnpm test`, then `pnpm test:e2e -g "about and contact"`. Expected: all pass. Commit: `feat: short about page and new contact page`.

---

### Task 9: /terms and /privacy

**Files:**
- Modify: `app/terms/page.tsx`, `app/privacy/page.tsx`
- Test: `tests/e2e/site.spec.ts`

**Interfaces:**
- Consumes: `LegalPage`, `CONTACT`.

- [ ] **Step 1: Write the e2e test**

Name it `terms and privacy cover the new offer`.

- `/terms` contains `using AI video tools`, `14 days`, `Not available to real estate agents or agencies`, `fix it within 12 hours or refund you`, `Prices include GST` and `90 days after delivery`.
- `/privacy` contains `overseas` and `90 days after delivery`.

- [ ] **Step 2: Run it and see it fail**

Run: `pnpm test:e2e -g "terms and privacy"`. Expected: FAIL.

- [ ] **Step 3: Rewrite both pages**

Use plain language, one `h2` per bullet group in §11. `updated` is the date this task is done. Keep the existing "Governing law" (New Zealand) and "Liability" sections from the current terms if they still read true. Don't add the phase 2 privacy items (film pages, video host). Titles: `Terms | Evince` and `Privacy | Evince`.

- [ ] **Step 4: Verify and commit**

Run `pnpm typecheck`, `pnpm test`, then `pnpm test:e2e -g "terms and privacy"`. Expected: all pass. Commit: `feat: terms and privacy for the new offer`.

---

### Task 10: Redirects, cleanup and the copy rules

**Files:**
- Modify: `next.config.mjs`
- Create: `tests/unit/redirects.test.ts`, `tests/unit/copy-rules.test.ts`
- Delete: `app/get-a-quote/`, `app/pricing/`, `app/recent-work/`, everything in `components/landing/` except `scroll-reveal.tsx`, `components/home/recent-work-carousel.tsx`, `components/home/what-you-get.tsx`, `components/home/before-after-stack.tsx`, `lib/carousel.ts`, `tests/unit/carousel.test.ts`, `lib/quote-request-schema.ts`, `lib/quote-request-submit.ts`, `tests/unit/quote-request.test.ts`, and, if nothing references them any more, `components/site/coming-soon.tsx`, `public/images/andre-nwofor.jpg` and `public/images/harry-wood.jpg`.
- Test: `tests/e2e/site.spec.ts`

- [ ] **Step 1: Write the redirect test**

```ts
expect(await redirects()).toEqual([
  { source: "/pricing", destination: "/agents", permanent: true },
  { source: "/get-a-quote", destination: "/agents", permanent: true },
  { source: "/request-a-job", destination: "/agents", permanent: true },
  { source: "/recent-work", destination: "/", permanent: true },
])
```

Rewrite the e2e redirect test to check that each source returns 308 with a `location` ending in its destination.

- [ ] **Step 2: Write the copy rules test**

It walks `app/`, `components/` and `lib/` with `fs.readdirSync(dir, { recursive: true })`, reading `.ts` and `.tsx` files. It skips `components/ui/` and the parked files listed in the File Map. Rules, each failing with the file path:

- Banned everywhere: `/cinematic/i`, `/\b(24|30)[ -]?hours?\b/i`, `/Get a Quote/`, `/get-a-quote/`, `/request-a-job/`, `/hello@evince\.video/`, `/most popular/i`, `/\$129|\$109|\+\$49/`
- Banned outside `app/terms/page.tsx` and `app/privacy/page.tsx`: `/\bAI\b/`, `/artificial intelligence/i`
- Banned in `app/agents/`, `components/agents/` and `components/forms/agent-order-form.tsx`: `/\bfree\b/i`

- [ ] **Step 3: Run both tests and see them fail**

Run: `pnpm test tests/unit/redirects.test.ts tests/unit/copy-rules.test.ts`. Expected: FAIL. The redirects are missing, and the scan lists the old landing and pricing files.

- [ ] **Step 4: Add the redirects and delete the old files**

Before each delete, `grep -rn` its import path to confirm nothing still uses it. Fix any file the scan flags that isn't on the delete list.

- [ ] **Step 5: Verify everything**

Run `pnpm typecheck`, `pnpm test`, `pnpm build`, then `pnpm test:e2e`. Expected: all pass, and the build output lists `/`, `/agents`, `/photographers`, `/about`, `/contact`, `/terms` and `/privacy`.

- [ ] **Step 6: Commit**

Commit: `chore: redirect old routes, remove old pages, enforce copy rules`.

---

### Task 11: Owner checks before merge (manual)

- [ ] Confirm the Web3Forms access key in `.env.local` and in Vercel sends to `evince.help@gmail.com`. Harry turns on phone notifications for that inbox. This is the phase 1 lead alert. Subjects start `New film order:` or `New partner request:`.
- [ ] Preview at http://localhost:3100 (`evince-dev`). Check Home, /agents and /photographers at phone width and desktop width, with reduced motion on and off.
- [ ] Push the branch for a Vercel preview. Send one real test order from the preview and confirm the email arrives.
- [ ] Set up the Google Business Profile (§13).
- [ ] Ask the user before merging `remodel/home-page` into `main`.
