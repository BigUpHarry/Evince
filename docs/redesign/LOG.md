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
