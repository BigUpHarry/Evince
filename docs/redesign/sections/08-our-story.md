# 08 · Our story

**Job:** say why Evince exists, plainly, and show there are real people behind it.

**Before:** centred text that faded in word by word as you scrolled (slow on phones), with a small "OUR STORY" label and no faces.

**Decided by Harry, 7 Dec 2026:** option B of `docs/redesign/mocks/story.html`, the manifesto, after comparing A (founders' note with photos), B and C (story beside the accuracy promise) in the page flow (`compare-story.html`). He may change later: A and C are kept as `StoryNote` and `StoryPromise` in `components/home/our-story.tsx`.

**Content**
- "Why Evince *exists.*"
- Four large lines: "Most listings never get a video." / "A shoot costs time and money many listings can't justify." / "So we make the film *from the photos it already has.*" / "Nothing in the home is changed, and a person watches every film."
- Both founders' faces in small overlapping circles: "Harry Wood and Andre Cronin-Nwofor, founders", then "Meet the founders" (→ /about).

**Behaviour:** lines below the screen start dim and light up as they scroll into view. Lines already on screen, reduced motion, and no-JavaScript all show them fully lit.

**Note:** the founder photos don't match (one wide and from above, one a close-up selfie). Matching portraits would help, especially if Harry switches to the founders' note.
