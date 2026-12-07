# Hero and Loader Redesign: Design Spec

**Date:** 4 October 2026
**Branch:** `remodel/home-page`
**Supersedes:** §4.1 (Loader + leaf gust) and §5.1 (Hero) of `2026-09-25-home-page-remodel-design.md`, and adds a home-page variant to §4.2 (Header). Everything else in that spec still applies.

Mockups approved in the brainstorming companion are saved in `.superpowers/brainstorm/3628-1791024694/content/` (`loader-indicator.html` option B, `hero-overlay.html` option A, `hero-type.html` option C).

## 1. Goal

Replace the cream loader and leaf gust with a photographic opening:
- A new hero photo: a flower-covered camera operator in a white cap and jacket against open sky.
- For 2 seconds, the loader shows the same photo heavily blurred, with the brand and a progress indicator on the left.
- The loader then pulls into focus to reveal the hero, with bold white left-aligned copy.

## 2. Assets

- `public/images/hero-camera.webp`: the owner-supplied photo, 1672×941, used as-is (no recolouring).
- `public/images/hero-camera-blur.jpg`: a 48px-wide copy of the same photo (about 1 KB), used only for the loader's blurred layer. Because it's heavily blurred, the low resolution doesn't show, and it paints on first load before the full image arrives.
- `public/images/hero-property.jpg` stays: `lib/before-after.ts` still uses it as the placeholder pair, and so does the unused `components/landing/hero.tsx`.

## 3. Loader (`components/site/loader/`)

**When it plays:** unchanged. It plays on every full document load (first visit and reload) on every route, never on client-side navigation, and stays mounted in `app/layout.tsx`.

### 3.1 0–2.0s: loading

- A fixed full-viewport overlay (`data-loader`, `aria-hidden`) shows `hero-camera-blur.jpg`, cover-fit, centred, with `filter: blur(28px)` and `scale(1.12)` so the blurred edges don't show.
- Over it sits the same left scrim as the hero (§4.2), so the white text reads.
- The loader content sits on the left, vertically centred, with the same left inset as the hero content (§4.3). It's white:
  - **Wordmark:** "Evince" in DM Serif Display. The letters rise in one by one, as today: start 0.55s, 70ms stagger, 0.5s each.
  - **Sub-label:** "Videos" in DM Sans, small uppercase with wide tracking (≈ 0.32em), at 85% opacity. It fades in with the last letter.
  - **Progress line:** 150px wide and 2px tall, on a track of white at 28% opacity. The fill is a sage→butter gradient that grows from 0 to 100% over 0–2s, linear.
  - **Percentage:** a small tabular-number count under the line, "0%" → "100%", tracking the line's fill (whole numbers, driven by the same 0–2s clock).
- Scroll stays locked while the loader is up, as today.

### 3.2 2.0s+: focus pull (crossfade approach)

1. **2.0s:** the loader content fades out and lifts 8px over 0.4s, eased with `EASE_OUT`.
2. **2.2s:** the overlay fades from opacity 1 to 0 over 1.0s with `EASE_IN_OUT` (`[0.65, 0, 0.35, 1]`). At the same time its blur relaxes from 28px to 10px. Underneath, the hero image settles from scale 1.06 to 1.0 over 1.4s with `EASE_OUT` (driven by the hero, §4.4).
3. **About 2.6s** (when the overlay is about 40% faded): `markRevealed()` fires, and the hero content entrance starts (§4.4). Scroll unlocks here too.
4. **About 3.2s:** the overlay unmounts.

Together, this reads as a camera lens racking into focus. The real blur filter only animates on the fading overlay, never on the sharp hero image.

**On routes without the hero** (`/get-a-quote`, `/privacy`, `/terms`, `/recent-work`, `/about`, `/pricing`, `/contact`): the same timeline runs. The overlay just fades away to reveal the page, and nothing scales underneath.

### 3.3 Reduced motion

- The wordmark letters appear without rising, and the progress line and count still run, as today's loader does under reduced motion.
- At 2.0s, the loader content and overlay fade out together over 0.4s. There's no blur change and no hero scale.
- `markRevealed()` fires at 2.0s.

### 3.4 Removed

- The leaf gust: `components/site/loader/leaf-gust.tsx`, `lib/leaf-physics.ts`, `tests/unit/leaf-physics.test.ts` (10 tests), and the related loader CSS (`.loader-ring`, `.loader-mark` and the `loader-draw` keyframes; the logo is no longer drawn in the loader).
- Anything still needed from `lib/leaf-physics.ts`, such as the 2s start constant, moves into a small loader timing module (`lib/loader-timing.ts`). That module also holds the percentage maths, which gets unit tests.

### 3.5 No-JS

The `<noscript>` style that hides `.site-loader` stays as it is.

## 4. Hero (`components/home/hero.tsx`)

### 4.1 Frame

- Full-bleed section, `min-h-[100svh]` (up from 92svh).
- `hero-camera.webp` via `next/image`: `fill`, `priority`, `sizes="100vw"`, `object-cover`, centred. It's **not** shifted or zoomed for composition (owner's choice).
- The scroll parallax is kept (image `y` 0→150px over the first 500px of scroll, existing `scale-110` headroom) and disabled under reduced motion, as today.
- Alt text: "A camera operator covered in daisies filming in a field of flowers at golden hour".

### 4.2 Overlay layer (option A: left scrim only)

- One absolutely positioned layer between the image and the content.
- **≥768px:** `linear-gradient(90deg, rgba(26,26,26,.62) 0%, rgba(26,26,26,.42) 30%, rgba(26,26,26,.08) 58%, rgba(26,26,26,0) 72%)`.
- **<768px:** the copy sits low on the screen (§4.3), so the scrim becomes `linear-gradient(0deg, rgba(26,26,26,.72) 0%, rgba(26,26,26,.45) 38%, rgba(26,26,26,0) 65%)`.
- **All widths:** a faint top band, `linear-gradient(180deg, rgba(26,26,26,.4) 0, transparent 140px)`, sits on top of the scrim above, so the transparent header's white links stay legible over the light sky (§5).
- The photo itself is not filtered. The old cream scrim gradient is removed.

### 4.3 Content

- A container aligned with the header's content edge (`mx-auto max-w-6xl px-6`), with the content block left-aligned and `max-w-2xl`.
- **≥768px:** vertically centred. **<768px:** anchored to the lower part of the hero (≈ `justify-end` with bottom padding clearing the scroll cue), so the figure stays visible above.
- **Eyebrow:** "Cinematic Property Videos", same classes as today but coloured butter (`#ffdc7c`).
- **H1:** "First impressions become *emotional* connections".
  - DM Sans (`font-sans`), weight 700, `tracking-[-0.035em]`, `leading-[1.02]`, white, sizes `text-4xl md:text-6xl lg:text-7xl`.
  - The word "emotional" is an `<em>` in DM Serif Display italic (`font-serif italic`, weight 400, tracking `-0.01em`, about 1.06em).
  - A soft text shadow: `0 2px 24px rgba(0,0,0,.18)`.
  - **Deviation from the global constraints:** this is the one heading on the site that uses DM Sans, as the owner approved.
- **Description:** same copy, white at 92% opacity, `text-lg md:text-xl`, `max-w-xl`, left-aligned.
- **Button:** `PrimaryCta size="lg"`, unchanged ("Get a Quote" → `/get-a-quote`), left-aligned.
- **Scroll cue:** stays bottom centre and still scrolls to Recent Work. On the hero, its border is white at 75% opacity and the dot is butter.
  - It gets a hero-specific modifier class, so the shared `.scroll-cue` style elsewhere is unchanged.

### 4.4 Motion

- **Image settle:** the hero image starts at scale 1.06 (on top of the parallax wrapper) and animates to 1.0 over 1.4s with `EASE_OUT`, starting at the loader's focus-pull start (2.2s after navigation start).
  - It starts on a "focusing" signal the loader sends (`markFocusing()` / `useFocusing()`, alongside `markRevealed()` / `useRevealed()`), so the two stay in sync.
  - On client-side navigations back to `/` (no loader), the image renders at 1.0 with no settle.
  - Under reduced motion, the image always renders at 1.0.
- **Content entrance:** unchanged. Eyebrow → H1 → description → button → cue, rising 22px, 0.8s with `EASE_OUT`, 0.1s stagger, started by `useRevealed()`.

## 5. Header (`components/site/header.tsx`)

- **Home page (`/`) only:** a transparent variant while the page is scrolled less than 80px.
  - No background, no shadow, no backdrop blur.
  - The logo mark, wordmark, nav links and mobile menu icon are white. The active-section dot is butter.
  - The Get a Quote button stays the ink `PrimaryCta`.
- **At 80px of scroll or more, or while the mobile menu is open:** today's frosted bar (`bg-card/80 shadow-sm backdrop-blur-md`, ink text).
  - Background, shadow and text colour transition over 0.3s.
  - Under reduced motion, it switches without a transition.
- **All other routes:** always frosted, as today.
- The transparent/frosted decision is a pure function, `headerTone({ pathname, scrollY, menuOpen })`, returning `"transparent" | "solid"`. It's unit-tested.

## 6. Testing

- **Unit:**
  - `lib/loader-timing.ts`: percentage at given elapsed times (0 → 0, 1s → 50, ≥2s → 100, clamped and rounded).
  - `headerTone`: the home page at the top gives transparent; scrolled, menu open or another route gives solid.
- **E2E** (`tests/e2e/site.spec.ts`):
  - The existing loader tests keep `[data-loader]`.
  - Rename "reduced motion skips the leaf gust" to say it fades the loader out.
  - Add an assertion that the hero H1 text is visible after the loader is gone.
- **Manual or live check:**
  - the loader → focus pull → entrance sequence on desktop and at 375px
  - the header switching on scroll
  - reduced motion
  - no console errors and no horizontal overflow at 375, 768 and 1280px

## 7. Out of scope

- Real logo artwork: the loader shows the text wordmark only.
- Recolouring or retouching the photo.
- The unused `components/landing/hero.tsx`.
