# 05 · Pick your path

**Job:** let each visitor see what they get, in a few lines, and step through their own door. It's where the header's "Pick your path" button lands (`#doors`).

**Decided by Harry, 7 Dec 2026:** option A of `docs/redesign/mocks/doors.html`, the split screen. (He first picked C, the photographer/agent switch, then compared A and C side by side in the full page flow, `docs/redesign/mocks/compare-doors.html`, and chose A. Not a fan of the old two white cards.)

**Content**
- Heading: "Pick your *path.*"
- Each half: "For *photographers*" / "For *agents*", the promise, three points and a round-arrow link; the whole half is the link.
- Photographers (left, or first on phones): "Add video to every shoot. *Without filming it.*" / Films in your branding, to sell to your agents / Your first film is on us, from a recent shoot / We never contact your agents / link "Become a partner" → /photographers. Film: 72 Waiheke Road.
- Agents: "A film for every listing *that doesn't get one.*" / A landscape film and a vertical reel / From your listing photos, live in 48 hours / A person checks every film / link "See films for agents" → /agents. Film: Bayleys New Plymouth. No "free", no prices.

**Behaviour**
- Two halves side by side on wide screens (stacked on phones), each with its own film behind a cream fade. Pointing at or tabbing to a half widens it (flex 1.35 vs 0.8).
- Films are muted, loop, load only near the section and play only while on screen.
- Reduced motion: the films' still frames, and the halves resize without animating.
