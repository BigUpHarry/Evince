# 01 · Hero

**Job:** tell a photographer (first) or an agent (second) what Evince makes in one line, and send each through their own door.

**Must carry:** "Listing films from the photos you already have." / "Live in 48 hours. No shoot. Made for New Zealand real estate." / a door for photographers and a door for agents.

**Decided by Harry, 6 Dec 2026**
- No pricing anywhere on the site for now, so the "Films from $249" line goes.
- Replace the two black pill buttons.
- Research the type for a photographer audience. Harry left the choice to Claude.
- Keep the photo-with-gradient background. **Changed later the same day:** the photo becomes a film, under exactly the same fade.

**Research (3 passes, about 30 sites):** photographers trust restraint: real work, one calm line, an editorial serif over a plain sans, and quiet text-led actions. Twin equal buttons read as software sales.

**Design (option A of `docs/redesign/mocks/hero.html`)**
- **Type, site wide:** Newsreader (headings, optical sizes, italics) and Hanken Grotesk (body), both free (OFL) via `next/font/google`. DM Serif Display stays only for the "Evince" wordmark, since it is part of the logo.
- **Layout:** the headline is three fixed lines ("Listing films from / the photos you / already have.", the last in deep-teal italic), lined up with the header logo at every width. Directly under the headline, the subline is a fact strip: "Live in 48 hours · No shoot · Made for New Zealand real estate", with small teal dots between the facts (on phones the last fact takes its own line). The two doors run side by side across the bottom on wide screens and stack on phones. Harry asked for three lines, not four, and chose the fact strip (option C of three) on 6 Dec 2026.
- **Doors:** two full-width rows separated by thin rules. Each has the audience in the heading face, one line of promise, and a round arrow that fills and turns on hover or focus. Photographers come first. They are real links with 44 px+ touch targets.
- **Cut:** the scroll arrow and the price line.
- **Motion:** the existing staggered rise (EASE_OUT) after the loader reveals the page; parallax on the background as now. Reduced motion: no movement.

**Approaches considered:** B, a bold grotesk with one teal button and a quiet agent link; C, a magazine serif with a photographer/agent switch. A was picked because it reads most like the photography world and gives photographers first place without hiding agents.

## Background film (Harry, 6 Dec 2026)

- **Footage:** Harry's 11 Pacific Parade, Waiheke film from its own start, with the Waiheke Homes title card cut out: 0–4.8 s, then 9.8–89.4 s, stopping before the closing logo (from 89.8 s) and the agent card. That makes 84 s of pure footage with no sound track. It loops from the last bedroom shot back to the beach.
- **File:** `public/videos/hero-film.mp4`, 1280×854, 30 fps, about 0.8 Mbps, 8.6 MB. Poster `public/images/hero-film-poster.jpg` is its first frame (the beach), so the film fades in without a jump.
- **Behaviour:** the poster renders first. The film loads only when allowed, fades in once it plays, loops muted, and pauses while the hero is off screen. Parallax and the cream fade are unchanged.
- **Still frame instead:** reduced motion, Save-Data, or a 2G/3G connection (`lib/hero-film.ts`, tested).
- **Rule change:** this replaces "never a looping background" for the hero only, at Harry's request.
