# 10 · Footer (site wide)

**Job:** contact, links and a confident sign-off on every page.

**Decided by Harry, 7 Dec 2026:** idea B, the **big wordmark**, on **solid white**, with the **bouncing dot**, after comparing his current footer with four ideas in the page flow (`docs/redesign/mocks/footer.html`, `compare-footer.html`): A refined, B big wordmark, C ink, D one line.

**Content:** "Listing films from the photos *you already have.*" / For Agents, For Photographers, About, Contact / evince.help@gmail.com, 027 505 7536, Terms · Privacy / "Evince" set large across the bottom / "Made in New Zealand. Serving New Zealand wide." and "© 2026 Evince".

**The dot (`components/site/footer-wordmark.tsx`, `lib/wordmark-dot.ts`, tested)**
- The "i" is drawn without its dot (DM Serif Display's dotless ı, latin-ext subset) and a separate dot sits exactly where the real one is: measured from the font, and checked by overlaying the real word.
- When the wordmark first comes into view, the dot falls onto the E, bounces onto the v, bounces onto the i and settles with one tiny bounce: real gravity, each hop lower, about 1.2 s, no pauses.
- **Once per page load.** It does not replay on hover or when moving to other pages; only a refresh (or a new visit) plays it again.
- Reduced motion or no JavaScript: the dot simply rests in place.
