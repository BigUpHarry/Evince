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

## 7 Dec 2026 · Film library

- Harry added three films: 40 Tralee Terrace, Bayleys New Plymouth (demo), 72 Waiheke Road. The originals (240–630 MB, with sound and end cards) are too big for GitHub's 100 MB limit, so they stay with Harry.
- Clean web copies are in `public/videos/films/`, each cut before its first logo or agent card, with no sound (720p, 30 fps, about 1 Mbps): 40-tralee-terrace.mp4 (0–39.5 s, 5.7 MB), bayleys-new-plymouth.mp4 (0–89 s, 11.3 MB), 72-waiheke-road.mp4 (0–78 s, 9.9 MB). First-frame posters are in `public/images/films/`. Added the same day: 22-wharf-road.mp4 (from "22 wharf blank video", which has no text; 0–68.6 s, before a cut to black; 8.7 MB).
- Film section: Harry picked option A (photos fly together into the film), with the line "From the listing photos to one film." and a film other than the hero's. Mockup: `docs/redesign/mocks/film-a.html`.

## 7 Dec 2026 · Photos to film

- The plain demo film under the hero is gone. Harry first placed it after the listing count, then compared and moved it right under the hero: "From the listing photos to one film.", where eight scattered photos gather as you scroll and become the playing film (`components/home/photos-to-film.tsx`).
- Film: 40 Tralee Terrace for now. Swappable in one line (`PHOTOS_TO_FILM_ID` in `lib/photos-to-film.ts`); stills for all four library films are in `public/images/films/<film>/`.
- Phones: the photos spread less so they stay on screen. Reduced motion: a still grid of the photos, then the film with controls.
- The photos are frames from the film until Harry supplies the real listing photos.

## 7 Dec 2026 · Pick your path

- Harry wasn't a fan of the two white cards and picked option C of `docs/redesign/mocks/doors.html`: an "I'm a photographer / I'm an agent" switch that swaps the words and the film (72 Waiheke Road / Bayleys New Plymouth). Photographers first.
- `components/home/pick-your-path.tsx` (tabs with arrow keys, Home and End), content in `lib/doors.ts` with tests (no "free" or prices for agents, 48 hours only, films on disk). Agent link is now "See films for agents" (no prices).
- The Home e2e test is updated to the new page (no price line, 7 in 10, the switch, three example films). It has not been run yet: run `pnpm test:e2e` with the dev server stopped.
- Later the same day Harry compared C with A (the split screen) side by side in the full page flow and chose **A**. The switch was removed; `components/home/pick-your-path.tsx` is now the split screen, using the same `lib/doors.ts` content. The e2e Home test is updated to match (still not run).

## 7 Dec 2026 · Our work

- Research on how studios show work, three mockups (index, feature + grid with the vertical reel, film strip), then all three built into Home behind a temporary switch and compared side by side in the page flow. Harry chose the **film strip** for now; the index is kept in `components/home/work-index.tsx` in case he switches.
- Addresses only, no agencies. `lib/work.ts` with tests; `components/home/work-strip.tsx` and `film-lightbox.tsx` (native dialog). The old three-film Vimeo row (`film-row.tsx`) is removed from Home.
- Saved the vertical reel of 22 Wharf Road (`public/videos/films/22-wharf-road-reel.mp4`, 0–66.6 s, before the agent card).
- Home e2e test updated (still not run).

## 7 Dec 2026 · How it works

- The one-sentence section is replaced by three illustrated steps (option A of `docs/redesign/mocks/how.html`): the photos you send, the film being checked by a person, the film and vertical reel ready to publish. `components/home/how-it-works-steps.tsx`, content in `lib/how-it-works.ts` with tests.
- First place on Home the vertical reel appears (as a still on a phone).

## 7 Dec 2026 · Our story

- Three designs compared in the page flow; Harry chose **B, the manifesto** (four big lines that light up as you scroll, then the founders' faces and "Meet the founders"). The founders' note and the story-plus-promise versions are kept in `components/home/our-story.tsx` in case he switches.
- The old word-by-word reveal (`lib/our-story.ts` and its test) is removed; new test in `tests/unit/our-story.test.ts`.

## 7 Dec 2026 · Closing

- Five closings compared in the page flow; Harry chose **5, the film bookend** ("Ready when you are.", "Or talk to us" with the email and phone, the two door rows, 22 Wharf Road playing behind a cream fade). The four others are kept in `components/home/closing.tsx`.
- `components/home/cta.tsx` (black pill buttons) removed from Home. Test in `tests/unit/closing.test.ts`; e2e heading updated.
- Home is now: hero, photos to film, listing count, agency logos, Pick your path, Our work, How it works, Our story, closing, footer.

## 7 Dec 2026 · Footer

- Harry compared his footer with four ideas in the page flow and chose the big wordmark on solid white, with a bouncing dot on the "i". Tuned twice: from a staged roll-and-hop to a real bounce with no pauses, then quicker (about 1.2 s) with one tiny settle on the i instead of two recoil bounces. Plays once per page load only.
- `components/site/footer.tsx` is now this footer on every page; `footer-wordmark.tsx` and `lib/wordmark-dot.ts` (tested) hold the dot. DM Serif Display now also loads its latin-ext subset for the dotless ı.
- With this, every Home section has been redesigned: hero, photos to film, listing count, agency logos, Pick your path, Our work, How it works, Our story, closing, footer.

## 7 Dec 2026 · Home tweaks

- Our work is now the **index** (worried the strip added too many playing films); the strip is kept but unused.
- Agency logos about twice as big, **white on deep teal**, to break up the cream. White logo files made for the box logos.

## 7 Dec 2026 · /agents rebuilt

- Six sections redesigned from Harry's picks (see `docs/redesign/sections/agents.md`). The old priced tiers and old order form are removed; no prices or "free" anywhere on the page (enforced by the copy-rules test). Promises B and C both kept until Harry chooses (`?promise=c`).
- New: `lib/agent-films.ts` (choices incl. office pack, order links), `LoopVideo`, `useOrderLink`, a one-question-at-a-time order form wired to the existing lead sending, tests in `tests/unit/agent-films.test.ts`; agents browser tests rewritten.

- Promises: Harry kept **B** (ruled rows); C and the `?promise=c` switch are removed.

## 7 Dec 2026: /agents background breaks

- "What you can count on" moved onto the deep teal band (same as Home's agency logos): cream type, light sage italics, cream round buttons. Captions at 80% cream to keep 4.5:1 contrast.
- "Three films" moved onto white, so the page runs beige, white, teal, beige, order form.

## 7 Dec 2026: /photographers rebuilt

- Six agents mocked three ideas per section from a shared brief; a second round for the partnership section; a hero D with a film behind the cream fade (as Home and /agents).
- Harry's picks: hero D, what your agents get A (no button), partnership D (round two), free film C with a partner spots block, questions C. Form still to pick.
- Prices and the GST line are gone from /photographers; copy-rules now checks it. The old Vimeo click-to-play test went with the old demo film.
- Partner spots come from `lib/partner-spots.ts` (5 total, 1 taken). Details in `docs/redesign/sections/photographers.md`.
- Form B picked and built (all four fields on the teal band). "Or call Harry" became "Or email us:". Founders titled "Co-founder" in the questions section.

## 7 Dec 2026: /about rebuilt (idea C)

- Three whole-page ideas in `docs/redesign/mocks/about/index.html`; Harry tried A, then picked C, a note from us.
- Order: "Who makes *your films.*", then a short note signed "Harry & Andre" in the plan's own words, with both founders (Co-founder, LinkedIn) fixed beside it on desktop; "What we *promise.*" in three ruled columns on white; "For *photographers.*" on the deep teal band with a row to /photographers; "Talk to *us.*" with email first, phone, the reply line and Pick your path.
- Nothing new claimed.

## 7 Dec 2026: /contact rebuilt (idea B)

- Three ideas in `docs/redesign/mocks/contact/index.html`; Harry picked B, the email big.
- "Talk to *us.*", the email set huge with the phone under it, Harry's photo beside "You'll talk to Harry." and the reply line, the hours; then "Here to *order?*" with the agent and photographer doors on the deep teal band.

## 7 Dec 2026: header button

- The black "Pick your path" button is gone. Ideas in `docs/redesign/mocks/header/index.html`; Harry picked C on desktop (a serif link, last words in teal italic, thin teal underline) and B in the phone menu (a full width deep teal pill with an arrow).
- Home logo roll no longer pauses on hover (Harry, 7 Dec 2026). Reduced motion still shows the logos as a still list.

- 8 Dec 2026: Wide screens. Past 1440px wide the whole page grows with the window (root font size, capped at 175%), so big monitors show the laptop layout larger instead of a narrow column. Fixed pixel sizes in class names, icons and the phone mockup moved to rem; image `sizes` got a wide-screen clause so photos stay sharp. Phones and laptops are unchanged. Guarded by tests/unit/wide-screens.test.ts.
- 8 Dec 2026: Every new page opens at the top (Harry). Lenis carried the old scroll position across page changes, and the agents order form focused its first field on load in dev, pulling the page down to it. Back and Forward still return to where you were; section links (/#doors) still jump to their section.

## Our work: full films with sound (10 Dec 2026)

- Harry: pointer previews silent; a click (or a tap of Play on a phone) plays the full film with sound.
- The site copies were silent. Each now carries its own film's sound track, taken from Harry's originals (22 Wharf Road, 40 Tralee Terrace, 72 Waiheke Road from the Desktop; New Plymouth from Downloads; 11 Pacific Parade from AI Videos/Properties/Waiheke Homes). The clean picture is untouched (no agent cards or logos), so the sound fades out over 2 s where the clean copy ends. Loudness evened to -16 LUFS.
- 11 Pacific Parade gets its own file (videos/films/11-pacific-parade.mp4), so the silent hero loop stays small. Its title card was cut at 0:05, so the sound crossfades there over half a second.
- Runtimes now show the clean copies' real lengths (they showed the originals' lengths, with end cards).
