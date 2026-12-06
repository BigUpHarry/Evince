# 00 · Loader

**Job:** a short brand moment on Home that hands over to the hero without getting in the way.

**Decided by Harry, 6 Dec 2026**
- Keep the logo drawing, the letter rise and the 2-second timing.
- Scrap the leaf gust. Replace it with the **aperture**: the logo's teal ring opens like a camera aperture and the page appears through it.
- The progress line under the logo is **solid black** (ink), not a gradient.

**Behaviour**
- 0–2 s: as now (ring and mark draw, letters rise, line fills).
- At 2 s: the logo fades and shrinks slightly (350 ms), then a circular hole opens from the ring's centre to the farthest corner (1000 ms, ease in-out). The hero's entrance starts when the hole is 45% open.
- Reduced motion: no aperture; the loader fades out in 400 ms (unchanged).
- Plays on full loads of Home only, never on client navigation back to Home (unchanged). Skipping it for outreach links is still to come (Harry to name the link tag).

**Mockup:** `docs/redesign/mocks/loader.html`, option A.
