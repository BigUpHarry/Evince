# 01 · Hero

**Job:** tell a photographer (first) or an agent (second) what Evince makes in one line, and send each through their own door.

**Must carry:** "Listing films from the photos you already have." / "Live in 48 hours. No shoot. Made for New Zealand real estate." / a door for photographers and a door for agents.

**Decided by Harry, 6 Dec 2026**
- No pricing anywhere on the site for now, so the "Films from $249" line goes.
- Replace the two black pill buttons.
- Research the type for a photographer audience. Harry left the choice to Claude.
- Keep the photo-with-gradient background.

**Research (3 passes, about 30 sites):** photographers trust restraint: real work, one calm line, an editorial serif over a plain sans, and quiet text-led actions. Twin equal buttons read as software sales.

**Design (option A of `docs/redesign/mocks/hero.html`)**
- **Type, site wide:** Newsreader (headings, optical sizes, italics) and Hanken Grotesk (body), both free (OFL) via `next/font/google`. DM Serif Display stays only for the "Evince" wordmark, since it is part of the logo.
- **Layout:** the headline sits low and left, with "already have." in deep-teal italic. On wide screens the two doors sit to its right; on phones they stack under it.
- **Doors:** two full-width rows separated by thin rules. Each has the audience in the heading face, one line of promise, and a round arrow that fills and turns on hover or focus. Photographers come first. They are real links with 44 px+ touch targets.
- **Cut:** the scroll arrow and the price line.
- **Motion:** the existing staggered rise (EASE_OUT) after the loader reveals the page; parallax on the background as now. Reduced motion: no movement.

**Approaches considered:** B, a bold grotesk with one teal button and a quiet agent link; C, a magazine serif with a photographer/agent switch. A was picked because it reads most like the photography world and gives photographers first place without hiding agents.
