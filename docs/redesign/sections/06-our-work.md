# 06 · Our work

**Job:** show the work, well. The section visitors (especially photographers) study most.

**Research (studios such as Buck, Oddfellows, Giant Ant, Locomotive, Collins, Instrument):** few films shown well; a still first, video after; credits tied to each film; no testimonial carousels (proof sits on the work). Mockups: `docs/redesign/mocks/work.html`, compared in the page flow with `compare-work.html`.

**Changed by Harry, 7 Dec 2026 (later):** switched to **A, the index**, because too many films were playing on Home. Nothing plays until a visitor points at a row (desktop preview) or taps it. The film strip is kept in `components/home/work-strip.tsx`.

**Decided by Harry, 7 Dec 2026 (first)**
- Option C, the film strip (he liked A, the index, almost as much and may switch: `components/home/work-index.tsx` is kept ready).
- Addresses only, no agency names.

**Films (`lib/work.ts`, tested):** 72 Waiheke Road (1:33), New Plymouth (1:41, the Bayleys demo; no street address on file), 22 Wharf Road (1:23), 40 Tralee Terrace (0:44), 11 Pacific Parade (1:37). The vertical reel of 22 Wharf Road is saved for later (`WORK_REEL`).

**Behaviour**
- Large films side by side; swipe, scroll or use the round arrows. The one in the middle is full size and plays muted (only while the strip is on screen); the others sit back, smaller and faded. A counter reads "01 / 05".
- Clicking a film opens it full size in a dialog with controls; Esc or Close shuts it, and focus stays inside while open.
- Reduced motion: nothing plays by itself and arrows jump without smooth scrolling.

**Open**
- The web copies are silent. For full-size viewing, make copies with the music or host the full films on Vimeo.
- The Vimeo examples that used to sit here (Modern Family Residence, Boutique Hotel Experience, Rural Lifestyle Estate) are no longer on Home.
