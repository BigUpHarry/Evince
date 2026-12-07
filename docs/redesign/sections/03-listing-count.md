# 03 · Listing count and "worked with"

**Job:** show the gap (most listings have no video) with our own numbers, then show that agents at real agencies already have Evince films.

## Listing count (dot grids)

**Decided by Harry, 6 Dec 2026**
- Dot grid layout (option A of `docs/redesign/mocks/proof.html`).
- Drop Taranaki; show Auckland and New Zealand as a whole.

**Numbers (`lib/listing-count.ts`, tested)**
- Auckland, November 2026: 100 current listings checked one by one; 73 had no video.
- New Zealand, December 2026: 545 listings sampled across Trade Me (132), OneRoof (201) and realestate.co.nz (212); 165 had a video, 380 didn't, which is 70 in 100. No site offers a "has video" filter and no reliable published figure exists, so this is a sample, taken a page at a time: about ±7 points. Virtual tours and 3D walkthroughs don't count as video.
- Copy rule kept: every number on the page carries its month and how it was taken.

**Design**
- Left: "7 in 10 New Zealand listings have no video." ("have no video." in deep-teal italic), then one short note on how we counted.
- Right: two 10×10 dot grids, Auckland and New Zealand. Hollow dot = no video, teal dot = had a video. A small key below.
- Phones: the sentence, then the two grids side by side, then the key.

## Worked with (rolling credits, grey logos)

**Changed by Harry, 7 Dec 2026 (later):** logos about twice as big, white on a **deep teal band** (`--primary-deeper`) to break up the cream; chosen over a white band. The box logos (Bayleys, Barfoot & Thompson) have white versions with the names showing in teal (`public/images/agencies/*-white.svg`).

**Decided by Harry, 6 Dec 2026:** option 5 of the mockup, rolling credits, with grey logos instead of names (compared in `docs/redesign/mocks/credits.html`).

- Heading: "Already rolling for agents at *these agencies.*"
- Logos, in grey (#8c877e): Waiheke Homes, Bayleys, Harcourts, Ray White, Barfoot & Thompson. They roll slowly upward in a window that fades at the top and bottom, and pause on hover.
- Reduced motion: no rolling; the logos stand in a still column.
- Each logo has its agency name as alt text; the repeated copy used for the loop is hidden from screen readers.
- **Before this goes live:** Harry gets an OK from each agency to show its logo (some films were demos). Logos came from each agency's own website, except Waiheke Homes, taken from the title card in Harry's film.
