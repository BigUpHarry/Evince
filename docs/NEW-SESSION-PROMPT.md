# New Claude session prompt (laptop)

Open Claude Code in the project folder on the laptop, then paste everything inside the box below as your first message.

---

```
I'm continuing the remodel of my website evincevideos.co.nz on a new machine.
The project folder you're in is a Next.js 16 + Tailwind v4 + framer-motion 11
site (GitHub: BigUpHarry/Evince). All the work so far is on the git branch
`remodel/home-page`; `main` is the live site on Vercel.

Before doing anything else:
1. Read docs/HANDOFF.md fully. It's the complete context: what's built, the
   decisions made, the owner items still outstanding, the next phases and
   the environment gotchas.
2. Skim docs/superpowers/specs/2026-09-25-home-page-remodel-design.md (the
   agreed design) and the "Global Constraints" section of
   docs/superpowers/plans/2026-09-25-home-page-remodel.md. Those constraints
   (palette, fonts, "Get a Quote" → /get-a-quote everywhere, reduced-motion
   support, pnpm 9 only) still apply to all new work.
3. Check the setup:
   - confirm we're on branch remodel/home-page with a clean tree
   - check that node_modules exists (if not, run `pnpm install`)
   - run `pnpm typecheck` and `pnpm test` (54 tests should pass)
   - check which of these Claude plugins are available: superpowers,
     frontend-design, context-mode, claude-mem, and my personal skills
     (design-taste-frontend, emil-design-eng, ui-ux-pro-max, site-copy,
     site-effects)
   Tell me about anything missing, using HANDOFF.md §3–4 for the fix.
4. Then give me a short status summary and ask what I'd like to do next.
   The options in HANDOFF.md §7 are: decide how to land the home page
   branch (PR with Vercel preview / merge / keep), swap in owner assets,
   or start the next phase (Recent Work page, About Us page, or the Get a
   Quote form remodel).

How I like to work:
- Use the superpowers workflow for each new phase: brainstorming (with the
  visual companion for anything visual, and lots of questions about
  animations so we get them right), then a written spec, then writing-plans,
  then subagent-driven-development, then finishing-a-development-branch.
- Keep the premium feel: smooth, flowing, subtle reactions to the user.
  Match the existing theme and components in components/site and
  components/home.
- Don't push, merge, or submit the live quote form without asking me first.
```
