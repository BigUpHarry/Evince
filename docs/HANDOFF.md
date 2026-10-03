# Evince Website Remodel: Handoff

**Last updated:** 3 October 2026

This document is the full context for continuing the evincevideos.co.nz remodel in a new Claude session, on this PC or any other machine. Claude's per-folder memory does **not** carry between sessions reliably, so this file and the docs it links to are the source of truth.

---

## 0. Current status (read this first)

- **Machine:** work continues on the **desktop PC** (`DESKTOP-E38R3GU`) in the original folder. The laptop move was paused; §2–4 still apply if you move later.
- **Branch:** `remodel/home-page`, **pushed to GitHub** and in sync with `origin`. Latest commit is `d490259` (handoff docs).
  - The home-page phase is fully built, reviewed and verified.
  - It is **not merged to `main`**, so the live site is unchanged.
  - No pull request has been opened.
- **Setup:** dependencies are installed (`node_modules` present), the tree is clean, and `pnpm test` gives 54/54 passing.
- **Next session's purpose:** the owner has a list of **changes they want to the site**, to work through one by one while viewing the site live on localhost.
- **Local preview:** `.claude/launch.json` defines `evince-dev`, which runs `pnpm dev --port 3100`. Start it with Claude's preview tool and view at **http://localhost:3100**.
  - The owner can also run `pnpm dev` themselves (port 3000).
  - Don't run `pnpm build` or `pnpm test:e2e` while the dev server runs; they share `.next/` and kill it.
- **Working rules for changes:**
  - Keep committing on `remodel/home-page`, one focused commit per change.
  - Keep the Global Constraints in the plan (palette, fonts, "Get a Quote" → `/get-a-quote`, reduced motion, pnpm 9).
  - Re-run `pnpm typecheck` and `pnpm test` before committing.
  - Don't push, merge, or submit the live quote form without asking.

---

## 1. Where things are

| What | Location |
|---|---|
| Project folder (on the original PC) | `C:\Users\andre\OneDrive\Desktop\Ai builder App\Evince Webiste Remodel\Evince New Site` |
| Git branch with all the work | `remodel/home-page`: 25 commits on top of `main`, **not pushed to GitHub yet** |
| GitHub repo | `https://github.com/BigUpHarry/Evince` (remote `origin`; Vercel deploys `main`) |
| Design spec (what was agreed) | `docs/superpowers/specs/2026-09-25-home-page-remodel-design.md` |
| Approved motion prototypes | `docs/superpowers/specs/prototypes/*.html` (open in a browser) |
| Implementation plan (how it was built) | `docs/superpowers/plans/2026-09-25-home-page-remodel.md` |
| Preview server config for Claude | `.claude/launch.json` (dev server on port 3100) |

---

## 2. Moving the folder safely

1. **Back up to GitHub first.** The branch only exists on this PC, so push it before anything else:
   ```bash
   git push -u origin remodel/home-page
   ```
   This also gives you a Vercel preview URL for the branch. Nothing touches the live site until `main` changes.
2. **Stop any running dev server** (close the terminal or the Claude preview).
3. **Copy the folder without these** (they are rebuilt on the laptop, and copying them breaks pnpm's links):
   - `node_modules/`
   - `.next/`
   - `test-results/`, `playwright-report/` (if present)

   On Windows:
   ```bash
   robocopy "C:\Users\andre\OneDrive\Desktop\Ai builder App\Evince Webiste Remodel\Evince New Site" "E:\evince-site" /E /XD node_modules .next test-results playwright-report
   ```
   Replace `E:` with the hard drive's letter. **Keep the destination path short** (e.g. `E:\evince-site`). The deep OneDrive path is what caused Windows' 260-character path limit to break builds (see §8).
4. Make sure the copy includes the hidden items: `.git/`, `.npmrc`, `.gitignore`, `.claude/`. The `.superpowers/` folder is optional: it only holds scratch files from the brainstorming previews, and the approved prototypes are already saved in `docs/`.
5. **Alternative to the hard drive copy:** once the branch is pushed (step 1), you can clone fresh on the laptop:
   ```bash
   git clone https://github.com/BigUpHarry/Evince.git
   cd Evince
   git checkout remodel/home-page
   ```

---

## 3. Laptop setup

1. Install:
   - **Node.js 22 LTS** (the PC used v22.15.1)
   - **Git**, plus GitHub sign-in: `gh auth login` if you use the GitHub CLI
   - **Claude desktop app** (includes Claude Code and the built-in browser preview used for visual checks)
2. Install pnpm 9 (the lockfile is pnpm 9 format; don't use npm or yarn to add packages):
   ```bash
   npm install -g pnpm@9.15.0
   ```
3. In the project folder:
   ```bash
   pnpm install
   pnpm exec playwright install chromium
   pnpm typecheck
   pnpm test
   pnpm dev
   ```
   Expected results:
   - `pnpm typecheck`: no errors
   - `pnpm test`: 54 tests pass
   - `pnpm dev`: the site runs on http://localhost:3000
4. **Quote form key (optional for local work).** The form posts to Web3Forms using `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`. It is **not** in the repo; it lives in the Vercel project's environment variables. To test the form locally, create `.env.local` with that variable (copy the value from Vercel or the Web3Forms dashboard). Never commit it, and don't submit the live form without meaning to: it emails the business.
5. **Full checks** (optional): `pnpm test:e2e` builds and starts its own server on port 3000 and runs 6 browser tests. Stop `pnpm dev` first (see §8).

---

## 4. Claude plugins and skills to install on the laptop

### Used directly to build this work (needed to continue the same way)

| Plugin / skill | Source | What it did here |
|---|---|---|
| **superpowers** (plugin) | `claude-plugins-official` marketplace (`anthropics/claude-plugins-official`) | The whole workflow, in four steps:<br>• `brainstorming`, including the **visual companion** browser previews used for the prototypes<br>• `writing-plans`<br>• `subagent-driven-development` (implement → review → fix loop per task, plus a final review)<br>• `finishing-a-development-branch` |
| **frontend-design** (plugin) | `claude-plugins-official` | Front-end design guidance (enabled) |
| **skill-creator** (plugin) | `claude-plugins-official` | Enabled. Only needed if you build your own skills. |

### Session helpers that were running (recommended)

| Plugin | Source | Purpose |
|---|---|---|
| **context-mode** | marketplace `mksglu/context-mode` | Keeps big command outputs out of Claude's context (sandboxed analysis) |
| **claude-mem** | marketplace `thedotmack/claude-mem` | Cross-session memory. Its stored history stays on the PC unless you copy `~/.claude-mem`, so rely on this handoff instead. |

### Your personal skills folder (copy it across)

These are local skills in `C:\Users\andre\.claude\skills\`. Copy that folder to `~/.claude/skills/` on the laptop (on Windows: `C:\Users\<you>\.claude\skills\`). The ones relevant to the upcoming pages:

| Skill | Use for |
|---|---|
| `design-taste-frontend` | Anti-template landing/redesign direction |
| `emil-design-eng` | Animation and UI-polish judgement |
| `ui-ux-pro-max` | Palettes, typography, UX guidelines, Tailwind/Next guidance |
| `site-copy` | Writing or reviewing page copy |
| `site-effects` | Scroll effects and premium polish |
| `ui-styling`, `design-system`, `brand` | Token and brand consistency |

The `gsd-*` skills in that folder were not used for this project.

### Optional

**impeccable** (marketplace `pbakaus/impeccable`) was added as a marketplace but not enabled.

### How to install

In a `claude` terminal session on the laptop:
```
/plugin marketplace add anthropics/claude-plugins-official
/plugin install superpowers@claude-plugins-official
/plugin install frontend-design@claude-plugins-official
/plugin install skill-creator@claude-plugins-official
/plugin marketplace add mksglu/context-mode
/plugin install context-mode@context-mode
/plugin marketplace add thedotmack/claude-mem
/plugin install claude-mem@thedotmack
```
Restart Claude afterwards. The official marketplace may already be registered.

---

## 5. What's done (home page phase)

Everything in the design spec is built, reviewed and verified on `remodel/home-page`:

- **Theme:** evolved palette (cream / surface / ink / teal + deep teals, sage, butter, amber), DM Serif Display + DM Sans, faint film grain, gradient seams.
- **Site shell:**
  - Lenis smooth scroll
  - Header with a logo slot, nav (How It Works · What You Get · Recent Work · About Us · **Get a Quote**) and an active-section dot
  - Footer with page and legal links
  - Magnetic ink "Get a Quote" CTA
- **Routes:**
  - `/request-a-job` → **`/get-a-quote`** (308 redirect)
  - `/recent-work` and `/about` are "coming soon" stubs
  - Draft `/privacy` and `/terms` pages
- **Loader:** 2s logo draw and wordmark, then a physics leaf gust (wind, flutter, flip) that sweeps the loader away diagonally. Plays on every full load or reload, never on in-site navigation.
- **Home sections:**
  1. Hero (one Get a Quote button, scroll cue)
  2. Recent Work 3-card Vimeo carousel (synced pills, swipe, arrow keys, sound, fullscreen and **pause**, View More)
  3. Pinned How It Works scroll story (placeholder images, magic-wand step)
  4. What You Get, containing:
     - a featured film and deliverable cards
     - stacked before/after cards with a 3D depth swap and swap button
     - a Social Media phone that glides and turns, playing once per browser session (cookie `evince_social_played`)
  5. Scroll-lit Our Story
  6. CTA with an aurora glow
- **Accessibility and motion:** reduced-motion respected app-wide (`MotionConfig reducedMotion="user"` plus a hydration-safe hook), keyboard support, labelled controls.
- **Verification at hand-off:**
  - 54 unit tests (Vitest) and 6 end-to-end tests (Playwright) pass; typecheck is clean.
  - Lighthouse: desktop 97 performance / 96 accessibility, mobile 83 / 96.
  - Every section was checked live at 375, 768 and 1280px widths, with no horizontal overflow.

### Decisions made along the way
- **Off-palette shades kept.** Leaf undersides, the scroll-cue border, and the How It Works placeholder scene colours and hearts are outside the 9-colour list, but they are exactly what the owner approved in the prototypes.
- **Footer email is `evince.help@gmail.com`**, matching the contact page and form. The LinkedIn icon is hidden until a URL is supplied.
- **Video pause button added.** It wasn't in the spec, but the final review required it for accessibility (WCAG 2.2.2).

### Known minor follow-ups (not blocking; pick up when convenient)
- `ignoreBuildErrors: true` is still in `next.config.mjs` (pre-existing), so Vercel won't catch type errors. Run `pnpm typecheck` yourself.
- How It Works and Social Media copy only renders after JavaScript loads (SSR placeholders).
- Mobile menu: no Escape-to-close, no skip link.
- The Get a Quote form's submit button still says "Submit Job Request" (owner's call).
- The privacy policy doesn't mention Vimeo embeds.
- Under reduced motion, a Vimeo player is briefly created with autoplay, then rebuilt without it.
- The `dynamic()` imports in `app/page.tsx` give little benefit.
- The `pnpm lint` script is broken (ESLint was never installed). `pnpm typecheck` is the static check.

---

## 6. Still needed from the owner (each is a one-file swap)

| Item | Where it goes |
|---|---|
| **Logo SVG** | Replace the shapes in `components/site/logo.tsx` (the loader draws the same ring + mark). Then regenerate the favicons, app icons and OG image in `public/`. |
| **Second before/after image pair** | Add to `public/images/`, then update `BEFORE_AFTER_PAIRS[1]` in `lib/before-after.ts` (remove `placeholder` and `beforeFilter`). |
| **Phone video (16:9 MP4 + poster)** | Add to `public/videos/`, set `SOCIAL_PHONE_VIDEO` in `lib/projects.ts`, and update the expectation in `tests/unit/projects.test.ts`. |
| **LinkedIn URL / confirm email** | `CONTACT` in `lib/site-nav.ts` |
| **Copy sign-off** | What You Get intro and cards, Social Media copy, `/privacy`, `/terms` |

---

## 7. What's next

The home page phase is complete and waiting on a merge decision:
- **Push and open a PR:** recommended, for a Vercel preview.
- **Merge to `main` locally.**
- **Keep the branch** as it is for now.

The upcoming phases are from the original brief:

1. **Recent Work page** (`/recent-work`): more testimonial and recent videos.
2. **About Us page** (`/about`): the team (Harry Wood and Andre Nwofor; their photos are in `public/images/`) and the business mission/story.
3. **Get a Quote page remodel** (`/get-a-quote`): restyle the form to the new theme.
4. Later: restyle `/pricing` and `/contact`, which are still on the old styling and not in the nav.

Suggested way to run each phase, the same as this one:
1. `superpowers:brainstorming`, using the visual companion for anything visual
2. A spec in `docs/superpowers/specs/`
3. `superpowers:writing-plans`
4. `superpowers:subagent-driven-development`
5. `superpowers:finishing-a-development-branch`

---

## 8. Environment gotchas learned the hard way

- **Windows path length.** Deep folder paths plus pnpm's long `.pnpm` folder names broke Turbopack builds. `.npmrc` (`virtual-store-dir-max-length=40`) fixes it; keep that file. A short project path on the hard drive helps too.
- **Don't run `pnpm build`/`pnpm test:e2e` while `pnpm dev` is running.** They share `.next/`, and the build kills the dev server.
- **Two local ports:**
  - port 3100 is the Claude preview dev server (`.claude/launch.json`)
  - port 3000 is `pnpm dev`/`pnpm start` and the Playwright web server
- **Vercel Analytics 404 locally.** `/_vercel/insights/script.js` returns 404 outside Vercel. It's harmless, and the e2e console check ignores it.
- **The browser-pane screenshots can lag a frame** behind scroll-driven animations. Check the DOM state if a screenshot looks one step behind.
- **Re-check plugins.** A plugin missing on the laptop just means its skill names won't resolve. Re-install as in §4.
