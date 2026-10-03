# New Claude session prompt: site changes

Open a new Claude Code session (desktop app, **Code** tab) in the project folder:
`C:\Users\andre\OneDrive\Desktop\Ai builder App\Evince Webiste Remodel\Evince New Site`

Then paste everything inside the box below as your first message.

---

```
I'm continuing the remodel of my website evincevideos.co.nz. This folder is a
Next.js 16 + Tailwind v4 + framer-motion 11 site (GitHub: BigUpHarry/Evince).
All the work is on branch `remodel/home-page` (pushed, not merged); `main` is
the live site on Vercel.

This session is for working through a list of changes I want to make to the
site, while I watch them live on localhost.

Before anything else:
1. Read docs/HANDOFF.md, starting with §0 "Current status". It covers what's
   built, the decisions made, the owner items still outstanding and the
   environment gotchas. Also read the "Global Constraints" section of
   docs/superpowers/plans/2026-09-25-home-page-remodel.md. Those still apply
   (palette, fonts, "Get a Quote" → /get-a-quote everywhere, reduced-motion
   support, pnpm 9 only). Skim the design spec at
   docs/superpowers/specs/2026-09-25-home-page-remodel-design.md so you know
   how each section is meant to look and behave.
2. Check the setup:
   - confirm we're on remodel/home-page with a clean tree
   - check that node_modules exists (if not, run `pnpm install`)
   - run `pnpm typecheck` and `pnpm test` (54 tests should pass)
3. Open the site on localhost for me. Start the dev server with the preview
   tool using the "evince-dev" configuration in .claude/launch.json
   (pnpm dev on port 3100). Open http://localhost:3100 in the browser pane so
   I can see it, and give me the link too. Wait for the first compile, then
   reload once so the 2-second loader and leaf transition play properly.
   Don't run `pnpm build` or `pnpm test:e2e` while the dev server is running.
4. Give me a 3–4 line status summary, then ask me for my list of changes.

How to handle my changes:
- Take them one at a time. Restate each change in a sentence and ask
  clarifying questions if anything is ambiguous, especially about animation,
  timing and feel. I care about getting the motion right.
- Small, clear tweaks (copy, spacing, colours within the palette, timings,
  sizes): just make them, then show me the result live in the browser pane
  (scroll to the section, screenshot it) and wait for my OK before moving on.
- Anything bigger (a new section, a redesigned interaction, a new animation):
  use superpowers:brainstorming first, with the visual companion or a quick
  prototype for anything visual, before touching the real code.
- After each approved change: run `pnpm typecheck` and `pnpm test`, then
  commit on remodel/home-page with a focused message.
- Keep the premium feel: smooth, flowing, subtle reactions to the user.
  Reuse the existing components in components/site and components/home and
  the helpers in lib/ (e.g. lib/motion.ts easings) rather than inventing new
  patterns.
- Don't push, merge, or submit the live quote form without asking me first.
```
