# 04 · Photos to film

**Job:** show, rather than say, that Evince turns a listing's photos into a film.

**Decided by Harry, 6–7 Dec 2026**
- Replace the plain demo film under the hero with option A of `docs/redesign/mocks/film.html`: listing photos scattered like prints come together as you scroll and become the playing film.
- Line: "From the listing photos *to one film.*" (no photo count: films use more than eight photos).
- Use a different film from the hero's. **40 Tralee Terrace for now**; Harry may swap it later, so the film is one entry in `lib/photos-to-film.ts`.
- Place it right under the hero (Harry compared it with after the listing count and chose this on 7 Dec 2026).

**Behaviour**
- A tall section with a sticky stage. Over the first 60% of the scroll, eight photos slide from scattered positions (small tilts) to the centre; from 50–80%, they fade as the film fades and grows in.
- The film is muted and loops; it loads only as the section comes near and plays only while on screen.
- Phones: the same, with smaller photos.
- Reduced motion: no sticky stage; the heading, a grid of the photos, then the film.

**Honesty note:** the eight photos are frames from the film, standing in for the listing photos. Swap in the real photo set for the chosen film when Harry has it.
