# Hero and Loader Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Replace the cream loader and leaf gust with a blurred-photo loader that pulls into focus to reveal a full-screen photographic hero with bold, white, left-aligned copy. The header becomes transparent over the hero.

**Architecture:**
- **Loader:** a fixed overlay (`components/site/loader/loader.tsx`). It shows a tiny, heavily blurred copy of the hero photo, the wordmark and a CSS progress line. The line's own CSS animation is the clock: when it finishes, the overlay crossfades away while the hero photo underneath settles from scale 1.06 to 1.
- **Signals:** the loader tells the hero when to settle (`markFocusing`) and when to bring its copy in (`markRevealed`). Both are document data flags plus window events, the existing pattern in `use-revealed.ts`.
- **Header:** chooses a transparent or solid tone through a pure, unit-tested function.

**Tech Stack:** Next.js 16 (App Router, Turbopack), React, Tailwind v4, framer-motion 11, Lenis, Vitest, Playwright, pnpm 9.

**Spec:** `docs/superpowers/specs/2026-10-04-hero-loader-redesign-design.md`

## Global Constraints

- Package manager: **pnpm 9**. Don't add, remove or upgrade packages.
- Colours: cream `#f6f1e8`, surface `#fffdf9`, ink `#1a1a1a`, teal `#39998e`, deep teal `#2d7a71`, deeper teal `#1f5f58`, sage `#7fbfb5`, butter `#ffdc7c`, amber `#e8b04a`, plus white for the hero and loader copy. The scrims are ink (`rgba(26,26,26,…)`).
- Fonts: DM Serif Display (`font-serif`) and DM Sans (`font-sans`). **Approved exception:** the hero H1 is DM Sans Bold, with the word "emotional" in DM Serif Display italic.
- The primary CTA label is exactly **"Get a Quote"** and links to **`/get-a-quote`** (`PrimaryCta`, unchanged).
- Easings, from `lib/motion.ts`:
  - entrances: `EASE_OUT` `[0.22, 1, 0.36, 1]`
  - swaps: `EASE_IN_OUT` `[0.65, 0, 0.35, 1]`
- Every animated element must respect `prefers-reduced-motion`. Use `useReducedMotionSafe()` from `components/site/use-reduced-motion-safe.ts` for anything that affects rendered markup. Use framer-motion's `useReducedMotion()` only inside effects or refs.
- Keep `[data-loader]` on the loader overlay: the e2e tests rely on it.
- `pnpm lint` is broken by design. **`pnpm typecheck` is the static check.**
- Don't run `pnpm build` or `pnpm test:e2e` while the dev server is running (port 3100). They share `.next/`.
- Commit after every task on `remodel/home-page`, ending each message with `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. **Never push.**
- Windows and Git Bash: paths contain spaces, so quote them.

## File Map

```
public/images/hero-camera.webp         CREATE  owner photo (1672×941)
public/images/hero-camera-blur.jpg     CREATE  48px-wide copy for the loader blur
lib/loader-timing.ts                   CREATE  loader timeline constants + loaderPercent()
lib/header-tone.ts                     CREATE  headerTone() + isAtTop()
tests/unit/loader-timing.test.ts       CREATE
tests/unit/header-tone.test.ts         CREATE
components/site/loader/use-revealed.ts MODIFY  add markFocusing/useFocusing
components/site/loader/loader.tsx      REWRITE blurred-photo loader + focus pull
components/site/loader/leaf-gust.tsx   DELETE
lib/leaf-physics.ts                    DELETE
tests/unit/leaf-physics.test.ts        DELETE
app/globals.css                        MODIFY  loader CSS, hero scrim, light scroll cue
app/layout.tsx                         MODIFY  load DM Serif Display italic
components/home/hero.tsx               REWRITE photo hero
components/site/logo.tsx               MODIFY  tone prop (white mark on the transparent header)
components/site/header.tsx             MODIFY  transparent/solid tone
tests/e2e/site.spec.ts                 MODIFY  rename reduced-motion test, hero + header checks
docs/HANDOFF.md                        MODIFY  reflect the new loader/hero
```

---

### Task 1: Assets and loader timing

**Files:**
- Create: `public/images/hero-camera.webp`, `public/images/hero-camera-blur.jpg`
- Create: `lib/loader-timing.ts`
- Test: `tests/unit/loader-timing.test.ts`

**Interfaces:**
- Produces: `LOAD_S = 2`, `FOCUS_DELAY_S = 0.2`, `FOCUS_S = 1`, `REVEAL_AFTER_FOCUS_S = 0.4`, `REDUCED_FADE_S = 0.4` and `loaderPercent(elapsedMs: number): number` (an integer from 0 to 100) from `@/lib/loader-timing`.

- [ ] **Step 1: Create the two image files**

The owner's source photo is at:
`C:/Users/andre/AppData/Local/Temp/claude/C--Users-andre-OneDrive-Desktop-Ai-builder-App-Evince-Webiste-Remodel-Evince-New-Site/cbccf5e0-63ea-4735-95d0-6e8122515cb7/images/1.webp`

Run from the project root (Git Bash). It uses the `sharp` that ships with Next:
```bash
node -e "
const sharp=require(require.resolve('sharp',{paths:[require.resolve('next')]}));
const src='C:/Users/andre/AppData/Local/Temp/claude/C--Users-andre-OneDrive-Desktop-Ai-builder-App-Evince-Webiste-Remodel-Evince-New-Site/cbccf5e0-63ea-4735-95d0-6e8122515cb7/images/1.webp';
require('fs').copyFileSync(src,'public/images/hero-camera.webp');
sharp(src).resize({width:48}).jpeg({quality:70}).toFile('public/images/hero-camera-blur.jpg').then(i=>console.log('blur',i.width,i.height,i.size))"
```
Expected: `blur 48 27 <about 1000>`, and `public/images/hero-camera.webp` exists (about 170 KB).

- [ ] **Step 2: Write the failing test**

`tests/unit/loader-timing.test.ts`:
```ts
import { describe, expect, it } from "vitest"
import { LOAD_S, FOCUS_DELAY_S, FOCUS_S, REVEAL_AFTER_FOCUS_S, loaderPercent } from "@/lib/loader-timing"

describe("loader timing", () => {
  it("loads for 2 seconds", () => {
    expect(LOAD_S).toBe(2)
  })
  it("reveals the hero copy partway through the focus pull", () => {
    expect(REVEAL_AFTER_FOCUS_S).toBeGreaterThan(0)
    expect(REVEAL_AFTER_FOCUS_S).toBeLessThan(FOCUS_S)
    expect(FOCUS_DELAY_S).toBeCloseTo(0.2)
  })
  it("maps elapsed time to a whole percentage", () => {
    expect(loaderPercent(0)).toBe(0)
    expect(loaderPercent(333)).toBe(16)
    expect(loaderPercent(1000)).toBe(50)
    expect(loaderPercent(1999)).toBe(99)
    expect(loaderPercent(2000)).toBe(100)
  })
  it("clamps out-of-range and invalid input", () => {
    expect(loaderPercent(-50)).toBe(0)
    expect(loaderPercent(9000)).toBe(100)
    expect(loaderPercent(Number.NaN)).toBe(0)
  })
})
```

- [ ] **Step 3: Run the test to verify it fails**

Run: `pnpm vitest run tests/unit/loader-timing.test.ts`
Expected: FAIL. The module `@/lib/loader-timing` can't be resolved.

- [ ] **Step 4: Implement**

`lib/loader-timing.ts`:
```ts
/** Loader timeline, in seconds (spec 2026-10-04 §3). The clock is the progress line's CSS animation. */
export const LOAD_S = 2
/** After loading: the text fades first, then the overlay starts fading this much later. */
export const FOCUS_DELAY_S = 0.2
/** Overlay fade + blur relax duration. */
export const FOCUS_S = 1
/** Hero copy starts rising this long after the overlay starts fading. */
export const REVEAL_AFTER_FOCUS_S = 0.4
/** Reduced motion: everything fades out together. */
export const REDUCED_FADE_S = 0.4

/** Whole-number percentage under the progress line; only reads 100 once loading is complete. */
export function loaderPercent(elapsedMs: number): number {
  if (!Number.isFinite(elapsedMs) || elapsedMs <= 0) return 0
  return Math.min(100, Math.floor((elapsedMs / (LOAD_S * 1000)) * 100))
}
```

- [ ] **Step 5: Run the test to verify it passes**

Run: `pnpm vitest run tests/unit/loader-timing.test.ts`
Expected: PASS (4 tests).

- [ ] **Step 6: Commit**

```bash
git add public/images/hero-camera.webp public/images/hero-camera-blur.jpg lib/loader-timing.ts tests/unit/loader-timing.test.ts
git commit -m "feat: add hero photo assets and loader timing helpers

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 2: Blurred-photo loader with focus pull (removes the leaf gust)

**Files:**
- Modify: `components/site/loader/use-revealed.ts`
- Rewrite: `components/site/loader/loader.tsx`
- Modify: `app/globals.css`: replace the whole `/* ---------- Loader (spec §4.1) ---------- */` block (from `.site-loader {` through the `@media (prefers-reduced-motion: reduce) { .site-loader * … }` rule, just before `/* ---------- Hero scroll cue ---------- */`)
- Delete: `components/site/loader/leaf-gust.tsx`, `lib/leaf-physics.ts`, `tests/unit/leaf-physics.test.ts`

**Interfaces:**
- Consumes: Task 1's `LOAD_S`, `FOCUS_DELAY_S`, `FOCUS_S`, `REVEAL_AFTER_FOCUS_S`, `REDUCED_FADE_S` and `loaderPercent` from `@/lib/loader-timing`, plus `/images/hero-camera-blur.jpg`.
- Produces: `markFocusing(): void` and `useFocusing(): boolean`, exported from `@/components/site/loader/use-revealed`, alongside the existing `markRevealed()` and `useRevealed()`. `markRevealed()` also marks focusing, so `useFocusing()` is always true once revealed.

- [ ] **Step 1: Extend the reveal signals**

Replace `components/site/loader/use-revealed.ts` with:
```ts
"use client"

import { useEffect, useState } from "react"

const FOCUS_EVENT = "evince:focus"
const REVEAL_EVENT = "evince:reveal"

/** Called by the loader when the blurred overlay starts fading (the hero photo settles). */
export function markFocusing() {
  if (document.documentElement.dataset.focusing === "true") return
  document.documentElement.dataset.focusing = "true"
  window.dispatchEvent(new Event(FOCUS_EVENT))
}

/** Called by the loader when the page is uncovered enough for the hero copy to rise in. */
export function markRevealed() {
  markFocusing()
  document.documentElement.dataset.revealed = "true"
  window.dispatchEvent(new Event(REVEAL_EVENT))
}

function useDocumentFlag(key: "focusing" | "revealed", event: string) {
  const [on, setOn] = useState(false)
  useEffect(() => {
    if (document.documentElement.dataset[key] === "true") {
      setOn(true)
      return
    }
    const handle = () => setOn(true)
    window.addEventListener(event, handle)
    return () => window.removeEventListener(event, handle)
  }, [key, event])
  return on
}

/** True once the loader has started its focus pull (and immediately on later client navigations). */
export const useFocusing = () => useDocumentFlag("focusing", FOCUS_EVENT)

/** True once the loader has revealed the page (and immediately on later client navigations). */
export const useRevealed = () => useDocumentFlag("revealed", REVEAL_EVENT)
```

- [ ] **Step 2: Delete the leaf gust**

```bash
git rm components/site/loader/leaf-gust.tsx lib/leaf-physics.ts tests/unit/leaf-physics.test.ts
```

- [ ] **Step 3: Rewrite the loader**

Replace `components/site/loader/loader.tsx` with:
```tsx
"use client"

import { useEffect, useRef, useState } from "react"
import { useReducedMotion } from "framer-motion"
import { useLenis } from "lenis/react"
import {
  FOCUS_DELAY_S, FOCUS_S, REDUCED_FADE_S, REVEAL_AFTER_FOCUS_S, LOAD_S, loaderPercent,
} from "@/lib/loader-timing"
import { cn } from "@/lib/utils"
import { markFocusing, markRevealed } from "./use-revealed"

type Phase = "loading" | "focus" | "fade" | "done"

const WORD = "Evince"

/**
 * Plays on every full document load (first visit and reload). It lives in the root layout,
 * so client-side navigation never remounts it, and it never replays there.
 *
 * 0–2s: blurred hero photo, wordmark and a progress line. The line's CSS animation is the clock,
 * so the line, the percentage and the hand-off can never drift apart.
 * Then the overlay crossfades away (the "focus pull") while the hero photo settles underneath.
 */
export function Loader() {
  const [phase, setPhase] = useState<Phase>("loading")
  const [locked, setLocked] = useState(true)
  const barRef = useRef<HTMLElement>(null)
  const pctRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()
  const reduceRef = useRef(reduce)
  reduceRef.current = reduce
  const lenis = useLenis()

  // Lock scrolling until the hero copy starts rising.
  useEffect(() => {
    if (!locked) return
    const html = document.documentElement
    html.style.overflow = "hidden"
    lenis?.stop()
    return () => {
      html.style.overflow = ""
      lenis?.start()
    }
  }, [locked, lenis])

  // Follow the progress line's CSS animation; hand off when it completes.
  useEffect(() => {
    const anim = barRef.current?.getAnimations?.()[0]
    let raf = 0
    const tick = () => {
      const elapsed = anim ? Number(anim.currentTime ?? 0) : performance.now()
      const pct = loaderPercent(elapsed)
      if (pctRef.current) pctRef.current.textContent = `${pct}%`
      if (elapsed >= LOAD_S * 1000) {
        setPhase(reduceRef.current ? "fade" : "focus")
        return
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  useEffect(() => {
    if (phase === "focus") {
      const ids = [
        window.setTimeout(markFocusing, FOCUS_DELAY_S * 1000),
        window.setTimeout(() => {
          markRevealed()
          setLocked(false)
        }, (FOCUS_DELAY_S + REVEAL_AFTER_FOCUS_S) * 1000),
        window.setTimeout(() => setPhase("done"), (FOCUS_DELAY_S + FOCUS_S) * 1000 + 50),
      ]
      return () => ids.forEach((id) => window.clearTimeout(id))
    }
    if (phase === "fade") {
      markRevealed()
      setLocked(false)
      const id = window.setTimeout(() => setPhase("done"), REDUCED_FADE_S * 1000)
      return () => window.clearTimeout(id)
    }
  }, [phase])

  if (phase === "done") return null

  return (
    <div
      data-loader
      aria-hidden
      className={cn("site-loader", phase === "focus" && "is-focusing", phase === "fade" && "is-fading")}
    >
      <div className="loader-bg" style={{ backgroundImage: "url(/images/hero-camera-blur.jpg)" }} />
      <div className="loader-scrim" />
      <div className="loader-content">
        <div className="loader-word">
          {WORD.split("").map((ch, i) => (
            <span key={i} style={{ animationDelay: `${0.55 + i * 0.07}s` }}>{ch}</span>
          ))}
        </div>
        <div className="loader-sub">Videos</div>
        <div className="loader-bar"><i ref={barRef} /></div>
        <div ref={pctRef} className="loader-pct">0%</div>
      </div>
    </div>
  )
}
```

- [ ] **Step 4: Replace the loader CSS**

In `app/globals.css`, replace the whole loader block described under **Files** with:
```css
/* ---------- Loader (spec 2026-10-04 §3) ---------- */
/* Sky-blue fallback (sampled from the photo) shows only until the 1 KB blur image paints. */
.site-loader { position: fixed; inset: 0; z-index: 100; overflow: hidden; background: #9fc0d0; }
.loader-bg { position: absolute; inset: 0; background-position: center; background-size: cover; background-repeat: no-repeat; filter: blur(28px); transform: scale(1.12); }
.loader-scrim { position: absolute; inset: 0; background: linear-gradient(90deg, rgba(26,26,26,.62) 0%, rgba(26,26,26,.42) 30%, rgba(26,26,26,.08) 58%, rgba(26,26,26,0) 72%); }
/* Left edge lines up with the hero copy (max-w-6xl container, px-6). */
.loader-content { position: absolute; top: 50%; left: max(1.5rem, calc((100vw - 72rem) / 2 + 1.5rem)); transform: translateY(-50%); color: #fff; }
.loader-word { display: flex; overflow: hidden; font-family: var(--font-dm-serif), Georgia, serif; font-size: 46px; line-height: 1.15; text-shadow: 0 2px 18px rgba(0,0,0,.18); }
.loader-word span { display: inline-block; transform: translateY(110%); animation: loader-rise .5s cubic-bezier(.65,0,.35,1) forwards; }
@keyframes loader-rise { to { transform: none; } }
.loader-sub { margin-top: 6px; font-size: 12px; font-weight: 600; letter-spacing: .32em; text-transform: uppercase; opacity: 0; animation: loader-sub-in .5s ease .9s forwards; }
@keyframes loader-sub-in { to { opacity: .85; } }
.loader-bar { margin-top: 22px; width: 150px; height: 2px; border-radius: 2px; background: rgba(255,255,255,.28); overflow: hidden; }
.loader-bar i { display: block; height: 100%; background: linear-gradient(90deg, var(--sage), var(--secondary)); transform-origin: left; transform: scaleX(0); animation: loader-fill 2s linear forwards; }
@keyframes loader-fill { to { transform: scaleX(1); } }
.loader-pct { margin-top: 10px; font-size: 12px; letter-spacing: .12em; font-variant-numeric: tabular-nums; opacity: .85; }

/* Focus pull: text lifts out, then the blurred layer fades while its blur relaxes. */
.site-loader.is-focusing { opacity: 0; pointer-events: none; transition: opacity 1s cubic-bezier(.65,0,.35,1) .2s; }
.site-loader.is-focusing .loader-bg { filter: blur(10px); transition: filter 1s cubic-bezier(.65,0,.35,1) .2s; }
.site-loader.is-focusing .loader-content { opacity: 0; transform: translateY(calc(-50% - 8px)); transition: opacity .4s cubic-bezier(.22,1,.36,1), transform .4s cubic-bezier(.22,1,.36,1); }
/* Reduced motion: everything fades together. */
.site-loader.is-fading { opacity: 0; pointer-events: none; transition: opacity .4s ease; }
@media (prefers-reduced-motion: reduce) {
  .loader-word span { animation: none; transform: none; }
  .loader-sub { animation: none; opacity: .85; }
}
```
The progress line keeps animating under reduced motion on purpose. It's a progress indicator, not decorative motion, and it's the loader's clock.

- [ ] **Step 5: Typecheck and run the unit tests**

Run: `pnpm typecheck`
Expected: no errors. Nothing may still import `@/lib/leaf-physics` or `./leaf-gust`.
Check with: `grep -rn "leaf-physics\|leaf-gust\|LOGO_RING" app components lib tests`. The only remaining hits should be `LOGO_RING` in `components/site/logo.tsx`.

Run: `pnpm test`
Expected: all pass. The total is 10 fewer than before plus the 4 from Task 1.

- [ ] **Step 6: Live check** (done by the controller in the browser pane on http://localhost:3100)

Reload `/`. Expect:
- the blurred photo
- "Evince", then "VIDEOS"
- the line filling with 0→100%
- the text lifting out at 2s
- the blur fading into the sharp photo

Reload `/privacy` and expect the same loader fading to the page. There should be no console errors.

- [ ] **Step 7: Commit**

```bash
git add -A components/site/loader app/globals.css lib tests/unit
git commit -m "feat: blurred-photo loader with focus pull, replacing the leaf gust

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 3: Photographic hero

**Files:**
- Rewrite: `components/home/hero.tsx`
- Modify: `app/layout.tsx:10` (the DM Serif Display font loader)
- Modify: `app/globals.css`: add the hero block directly after the existing `/* ---------- Hero scroll cue ---------- */` rules

**Interfaces:**
- Consumes: `useFocusing()` and `useRevealed()` from `@/components/site/loader/use-revealed` (Task 2), `/images/hero-camera.webp` (Task 1), `PrimaryCta`, `useReducedMotionSafe`, `useScrollTo` and `EASE_OUT` (existing).
- Produces: the `.hero-scrim` and `.scroll-cue--light` CSS classes.

- [ ] **Step 1: Load the italic serif**

In `app/layout.tsx`, change:
```ts
const dmSerif = DM_Serif_Display({ weight: "400", subsets: ["latin"], variable: "--font-dm-serif" })
```
to:
```ts
const dmSerif = DM_Serif_Display({ weight: "400", style: ["normal", "italic"], subsets: ["latin"], variable: "--font-dm-serif" })
```

- [ ] **Step 2: Add the hero CSS**

In `app/globals.css`, after the line `@media (prefers-reduced-motion: reduce) { .scroll-cue::after { animation: none; } }`, add:
```css
/* ---------- Photographic hero (spec 2026-10-04 §4) ---------- */
/* A short top band keeps the transparent header legible over the sky. The main scrim sits
   behind the copy: from the bottom on phones (copy sits low), from the left on wider screens. */
.hero-scrim {
  background:
    linear-gradient(180deg, rgba(26,26,26,.4) 0, rgba(26,26,26,0) 140px),
    linear-gradient(0deg, rgba(26,26,26,.72) 0%, rgba(26,26,26,.45) 38%, rgba(26,26,26,0) 65%);
}
@media (min-width: 768px) {
  .hero-scrim {
    background:
      linear-gradient(180deg, rgba(26,26,26,.4) 0, rgba(26,26,26,0) 140px),
      linear-gradient(90deg, rgba(26,26,26,.62) 0%, rgba(26,26,26,.42) 30%, rgba(26,26,26,.08) 58%, rgba(26,26,26,0) 72%);
  }
}
.scroll-cue--light { border-color: rgba(255,255,255,.75); }
.scroll-cue--light::after { background: var(--secondary); }
```

- [ ] **Step 3: Rewrite the hero**

Replace `components/home/hero.tsx` with:
```tsx
"use client"

import { useState } from "react"
import Image from "next/image"
import { motion, useScroll, useTransform, type Variants } from "framer-motion"
import { PrimaryCta } from "@/components/site/buttons"
import { useFocusing, useRevealed } from "@/components/site/loader/use-revealed"
import { useReducedMotionSafe } from "@/components/site/use-reduced-motion-safe"
import { useScrollTo } from "@/components/site/use-scroll-to"
import { EASE_OUT } from "@/lib/motion"

/** The photo sits slightly enlarged under the loader and settles to 1 as the loader pulls focus. */
const SETTLE_FROM = 1.06

export function Hero() {
  const revealed = useRevealed()
  const focusing = useFocusing()
  const reduce = useReducedMotionSafe()
  const scrollTo = useScrollTo()
  const { scrollY } = useScroll()
  const bgY = useTransform(scrollY, [0, 500], [0, 150])
  // Client-side navigation back to "/" has no loader: start settled. This is false while a full
  // load hydrates (the loader hasn't revealed yet), so it matches the server render.
  const [arrivedRevealed] = useState(
    () => typeof document !== "undefined" && document.documentElement.dataset.revealed === "true",
  )
  const settled = arrivedRevealed || focusing || reduce

  const rise: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 22 },
    shown: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.8, delay: i * 0.1, ease: EASE_OUT } }),
  }
  const anim = { variants: rise, initial: "hidden", animate: revealed ? "shown" : "hidden" } as const

  return (
    <section className="relative flex min-h-[100svh] overflow-hidden">
      <motion.div className="absolute inset-0 z-0" style={{ y: reduce ? 0 : bgY }}>
        <motion.div
          className="absolute inset-0"
          initial={arrivedRevealed ? false : { scale: SETTLE_FROM }}
          animate={{ scale: settled ? 1 : SETTLE_FROM }}
          transition={{ duration: 1.4, ease: EASE_OUT }}
        >
          <Image
            src="/images/hero-camera.webp"
            alt="A camera operator covered in daisies filming in a field of flowers at golden hour"
            fill
            priority
            sizes="100vw"
            className="scale-110 object-cover"
          />
        </motion.div>
      </motion.div>
      <div aria-hidden className="hero-scrim absolute inset-0 z-[1]" />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col justify-end px-6 pt-32 pb-28 md:justify-center">
        <div className="max-w-2xl">
          <motion.p {...anim} custom={0} className="mb-6 text-sm font-semibold uppercase tracking-[0.2em] text-secondary">
            Cinematic Property Videos
          </motion.p>
          <motion.h1
            {...anim}
            custom={1}
            className="font-sans text-4xl font-bold leading-[1.02] tracking-[-0.035em] text-balance text-white [text-shadow:0_2px_24px_rgba(0,0,0,.18)] md:text-6xl lg:text-7xl"
          >
            First impressions become{" "}
            <em className="font-serif text-[1.06em] font-normal italic tracking-[-0.01em]">emotional</em>{" "}
            connections
          </motion.h1>
          <motion.p {...anim} custom={2} className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-white/90 md:text-xl">
            Cinematic property videos crafted from your listing photos. Let buyers feel the space before they step inside.
          </motion.p>
          <motion.div {...anim} custom={3} className="mt-10">
            <PrimaryCta size="lg" />
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 z-10 -translate-x-1/2">
        <motion.button {...anim} custom={6} type="button" onClick={() => scrollTo("work")} aria-label="Scroll to recent work" className="p-2">
          <span className="scroll-cue scroll-cue--light" />
        </motion.button>
      </div>
    </section>
  )
}
```

- [ ] **Step 4: Typecheck and run the tests**

Run: `pnpm typecheck && pnpm test`
Expected: no type errors, and all unit tests pass.

- [ ] **Step 5: Live check** (controller, browser pane)

Check these on http://localhost:3100:
- **1280×800:** after the loader, the photo is sharp and centred, the copy is left-aligned and lines up with the header logo, the title is bold white with *emotional* in serif italic, the eyebrow is butter, and the button is on the left.
- **375×812:** the copy sits low on the screen over the bottom scrim, with the figure visible above it.
- **All sizes:** no horizontal overflow, and no console or hydration errors.
- **Client navigation:** from `/about`, click the logo to go back to `/`. The photo shows settled at once, with no zoom.

- [ ] **Step 6: Commit**

```bash
git add components/home/hero.tsx app/layout.tsx app/globals.css
git commit -m "feat: photographic hero with left-aligned white copy and focus settle

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 4: Transparent header over the hero

**Files:**
- Create: `lib/header-tone.ts`
- Test: `tests/unit/header-tone.test.ts`
- Modify: `components/site/logo.tsx`
- Modify: `components/site/header.tsx`

**Interfaces:**
- Produces:
  - `HEADER_SOLID_AFTER = 80`
  - `isAtTop(scrollY: number): boolean`
  - `type HeaderTone = "transparent" | "solid"`
  - `headerTone(input: { pathname: string; atTop: boolean; menuOpen: boolean }): HeaderTone`
  - `LogoMark` gains `tone?: "default" | "light"`
  - the header element gets `data-tone`, which the e2e tests in Task 5 rely on

- [ ] **Step 1: Write the failing test**

`tests/unit/header-tone.test.ts`:
```ts
import { describe, expect, it } from "vitest"
import { HEADER_SOLID_AFTER, headerTone, isAtTop } from "@/lib/header-tone"

describe("header tone", () => {
  it("counts as at-top until 80px of scroll", () => {
    expect(HEADER_SOLID_AFTER).toBe(80)
    expect(isAtTop(0)).toBe(true)
    expect(isAtTop(79)).toBe(true)
    expect(isAtTop(80)).toBe(false)
  })
  it("is transparent only on the home page, at the top, with the menu closed", () => {
    expect(headerTone({ pathname: "/", atTop: true, menuOpen: false })).toBe("transparent")
  })
  it("is solid once scrolled, with the menu open, or on any other route", () => {
    expect(headerTone({ pathname: "/", atTop: false, menuOpen: false })).toBe("solid")
    expect(headerTone({ pathname: "/", atTop: true, menuOpen: true })).toBe("solid")
    expect(headerTone({ pathname: "/get-a-quote", atTop: true, menuOpen: false })).toBe("solid")
    expect(headerTone({ pathname: "/about", atTop: true, menuOpen: false })).toBe("solid")
  })
})
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `pnpm vitest run tests/unit/header-tone.test.ts`
Expected: FAIL. The module `@/lib/header-tone` can't be resolved.

- [ ] **Step 3: Implement the tone logic**

`lib/header-tone.ts`:
```ts
/** Scroll distance (px) after which the home header turns solid. */
export const HEADER_SOLID_AFTER = 80

export type HeaderTone = "transparent" | "solid"

export const isAtTop = (scrollY: number) => scrollY < HEADER_SOLID_AFTER

/** The header is see-through only over the home hero; everywhere else it's the frosted bar. */
export function headerTone({ pathname, atTop, menuOpen }: { pathname: string; atTop: boolean; menuOpen: boolean }): HeaderTone {
  return pathname === "/" && atTop && !menuOpen ? "transparent" : "solid"
}
```

- [ ] **Step 4: Run the test to verify it passes**

Run: `pnpm vitest run tests/unit/header-tone.test.ts`
Expected: PASS (3 tests).

- [ ] **Step 5: Give the logo a light tone**

In `components/site/logo.tsx`, replace the `LogoMark` function with:
```tsx
export function LogoMark({ size = 28, className, tone = "default" }: { size?: number; className?: string; tone?: "default" | "light" }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" className={className} aria-hidden>
      <circle {...LOGO_RING} fill="none" stroke="var(--primary)" strokeWidth={3} />
      <path
        d={LOGO_MARK_PATH}
        fill="none"
        stroke={tone === "light" ? "#fff" : "var(--ink)"}
        strokeWidth={3}
        strokeLinecap="round"
        strokeLinejoin="round"
        className="transition-[stroke] duration-300"
      />
    </svg>
  )
}
```
Also update its doc comment's second line, which no longer holds. Change "The loader animates these same two shapes (ring + mark), so keep that structure." to "The header and footer render these two shapes (ring + mark)."

- [ ] **Step 6: Apply the tone in the header**

In `components/site/header.tsx`:

1. Change the imports:
   ```tsx
   import { useEffect, useState } from "react"
   import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion"
   import { headerTone, isAtTop } from "@/lib/header-tone"
   ```
   Keep all the other existing imports.

2. Inside `Header()`, after `const reduce = useReducedMotion()`, add:
   ```tsx
   const { scrollY } = useScroll()
   const [atTop, setAtTop] = useState(true)
   useMotionValueEvent(scrollY, "change", (v) => setAtTop(isAtTop(v)))
   useEffect(() => setAtTop(isAtTop(window.scrollY)), [])
   const tone = headerTone({ pathname, atTop, menuOpen: open })
   const light = tone === "transparent"
   ```

3. Replace the opening `<header …>` tag with:
   ```tsx
   <header
     data-tone={tone}
     className={cn(
       "fixed z-50 w-full transition-[background-color,box-shadow,backdrop-filter] duration-300 motion-reduce:transition-none",
       light ? "bg-transparent shadow-none" : "bg-card/80 shadow-sm backdrop-blur-md",
     )}
   >
   ```

4. Replace the logo `<Link href="/" …>` block with:
   ```tsx
   <Link
     href="/"
     className={cn(
       "flex items-center gap-2.5 font-serif text-xl tracking-tight transition-colors duration-300 motion-reduce:transition-none",
       light ? "text-white" : "text-foreground",
     )}
   >
     <LogoMark size={28} tone={light ? "light" : "default"} />
     Evince
   </Link>
   ```

5. In the desktop nav links, replace the link `className={cn(…)}` with:
   ```tsx
   className={cn(
     "relative transition-colors duration-300 motion-reduce:transition-none",
     light ? "hover:text-secondary" : "hover:text-primary",
     isActive(link) ? (light ? "text-white" : "text-primary") : light ? "text-white/80" : "text-muted-foreground",
   )}
   ```
   In both active-dot elements (the plain `<span>` and the `<motion.span layoutId="nav-dot">`), replace `bg-primary` with `${light ? "bg-secondary" : "bg-primary"}`, making each `className` a template literal. For example:
   ```tsx
   className={`absolute -bottom-2 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full ${light ? "bg-secondary" : "bg-primary"}`}
   ```

6. On the mobile menu `<button>`, replace `className="text-foreground md:hidden"` with:
   ```tsx
   className={cn("transition-colors duration-300 motion-reduce:transition-none md:hidden", light ? "text-white" : "text-foreground")}
   ```

- [ ] **Step 7: Typecheck and run the tests**

Run: `pnpm typecheck && pnpm test`
Expected: no type errors, and all tests pass.

- [ ] **Step 8: Live check** (controller, browser pane)

On `/` at 1280×800:
- At the top, the header is transparent, with white "Evince", a white logo mark, white links and the ink Get a Quote button. The links are legible over the sky.
- Scroll 200px and it fades to the frosted cream bar with ink text. Scroll back up and it's transparent again.

At 375px: opening the menu makes the bar solid.

`/get-a-quote` is always solid.

- [ ] **Step 9: Commit**

```bash
git add lib/header-tone.ts tests/unit/header-tone.test.ts components/site/logo.tsx components/site/header.tsx
git commit -m "feat: transparent header over the home hero, frosted after 80px

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```

---

### Task 5: End-to-end coverage and handoff docs

**Files:**
- Modify: `tests/e2e/site.spec.ts`
- Modify: `docs/HANDOFF.md`

**Interfaces:**
- Consumes: `[data-loader]` (Task 2), the hero H1 (Task 3) and the header's `data-tone` (Task 4).

- [ ] **Step 1: Update the e2e tests**

In `tests/e2e/site.spec.ts`:

1. In "loader plays on load and reload, never on client navigation", right after the first `toHaveCount(0, { timeout: 8_000 })` line, add:
   ```ts
   await expect(page.getByRole("heading", { level: 1, name: "First impressions become emotional connections" })).toBeVisible()
   ```

2. Rename `test("reduced motion skips the leaf gust", …` to `test("reduced motion fades the loader out without errors", …`. Delete its line `await expect(page.locator("canvas")).toHaveCount(0)`.

3. Add this test after the "nav and CTAs" test:
   ```ts
   test("home header is transparent over the hero and solid once scrolled", async ({ page }) => {
     await page.goto("/")
     await expect(page.locator("[data-loader]")).toHaveCount(0, { timeout: 8_000 })
     const header = page.locator("header")
     await expect(header).toHaveAttribute("data-tone", "transparent")
     await page.mouse.move(400, 400)
     await page.mouse.wheel(0, 800)
     await expect(header).toHaveAttribute("data-tone", "solid", { timeout: 4_000 })

     await page.goto("/get-a-quote")
     await expect(page.locator("header")).toHaveAttribute("data-tone", "solid")
   })
   ```

- [ ] **Step 2: Run the full suite** (the controller stops the dev server on port 3100 first)

Run: `pnpm typecheck && pnpm test && pnpm test:e2e`
Expected: everything passes, with 7 e2e tests. Then restart the `evince-dev` preview.

- [ ] **Step 3: Update the handoff**

In `docs/HANDOFF.md`:

1. In §5, replace the **Loader** bullet with:
   ```markdown
   - **Loader:** for 2s, a heavily blurred copy of the hero photo, with "Evince / VIDEOS" and a progress line with a 0–100% count on the left. Then a focus pull: the text lifts out, and the blur crossfades into the sharp hero photo as it settles from 1.06× to 1×. Plays on every full load or reload, never on in-site navigation. Spec: `docs/superpowers/specs/2026-10-04-hero-loader-redesign-design.md`.
   ```

2. In §5, replace the Hero line under **Home sections** with:
   ```markdown
   1. Hero: full-screen photo (`public/images/hero-camera.webp`), left scrim, left-aligned white copy (DM Sans Bold title with *emotional* in serif italic), one Get a Quote button, scroll cue. The header is transparent over it and frosted after 80px.
   ```

3. In §6, in the **Logo SVG** row, replace "(the loader draws the same ring + mark)" with "(used by the header and footer)".

4. Update the unit test count in §0 and §3 to the new total from Step 2.

- [ ] **Step 4: Commit**

```bash
git add tests/e2e/site.spec.ts docs/HANDOFF.md
git commit -m "test: e2e for focus-pull loader, hero and header tone; update handoff

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>"
```
