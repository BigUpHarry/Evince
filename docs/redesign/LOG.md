# Redesign log

## 6 Dec 2026 · Loader, hero, demo film (Home)

**Harry's decisions**
- Loader: scrap the leaf gust; use the aperture transition; solid black line under the logo.
- Hero: no pricing anywhere on the site for now (Home done; /agents when we reach it). Replace the black pill buttons. Claude chose the type and layout after research.
- Demo film: plays on its own as it scrolls into view. This replaces the rule "films play on click".

**Claude's calls (Harry: "up to you")**
- Hero option A: Newsreader headings and Hanken Grotesk body, site wide. DM Serif Display kept for the "Evince" wordmark only. Doors are two ruled rows, photographers first.
- Film plays muted and once, pauses off screen, then shows the poster with "Watch again". Reduced motion keeps click-to-play.

**Changes**
- `lib/aperture.ts` (tested) and the loader use the aperture; `leaf-gust.tsx`, `lib/leaf-physics.ts` and its test are removed.
- `components/home/hero.tsx` rebuilt; `DoorRows` added to `components/site/two-doors.tsx`; scroll cue and price line removed.
- `ScrollPlayFilm` in `components/site/film.tsx`; `VimeoPlayer` gains `loop`, `active`, the end state, and a fresh mount element per player (fixes lost events on quick remounts).
- Copy test: no prices on Home.

**Specs:** `docs/redesign/sections/00-loader.md`, `01-hero.md`, `02-film.md`. Mockups in `docs/redesign/mocks/`.

## 6 Dec 2026 · Hero background film

- Harry tried a film behind the hero (first the Boutique Hotel film, then his 11 Pacific Parade film from the bedroom shot) and chose to keep it.
- Clip: first 57.5–89.4 s of the Pacific Parade film (4.0 MB). Harry then asked for a longer loop: it now continues with 0–4.8 s and 9.8–57.5 s, skipping the title card, for 84 s and 8.6 MB (720p, 30 fps, 0.8 Mbps). No logos, agent or sound; every second was checked. Harry then chose to start from the film's own opening instead: 0–4.8 s and 9.8–89.4 s (84 s, 8.6 MB), with a new beach poster.
- `HeroBackdrop` shows the poster first, plays the film only when reduced motion, Save-Data and slow connections allow, and pauses it off screen. Logic in `lib/hero-film.ts` with tests.
- Plan rule "never a looping background" amended for the Home hero (WEBSITE-PLAN.md §2).

## 6 Dec 2026 · Listing count and "worked with"

- Harry picked the dot grids for the count and asked for New Zealand instead of Taranaki. No published figure exists, so Harry's own research sampled 545 listings (Trade Me 132, OneRoof 201, realestate.co.nz 212): 165 had a video, so 7 in 10 had none (about ±7 points). Shown with Auckland's November count; every number carries its month and method.
- `lib/listing-count.ts` rewritten (places, months, method, per-100 and dot helpers) with tests. The teal dots fill in row by row the first time the grid scrolls into view.
- New "worked with" section: grey agency logos (Waiheke Homes, Bayleys, Harcourts, Ray White, Barfoot & Thompson) rolling upward like end credits; still for reduced motion. **Each agency's OK is needed before launch.**
- `Section` now pads inside its width limit, like the header, so every section lines up with the logo.
