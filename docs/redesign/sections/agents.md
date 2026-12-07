# /agents · For agents

**Job:** show an agent what they get, help them pick a film, earn their trust, and take the order. One main action: the order form (#order).

**Process (7 Dec 2026):** a shared brief from the Home design (`docs/redesign/mocks/agents/BRIEF.md`), six agents each mocked 3 ideas for one section (`docs/redesign/mocks/agents/index.html`), Harry picked per section.

| Section | Pick | Component |
| --- | --- | --- |
| Hero | A · Film behind: "Your listing, as a film, *in 48 hours.*", 72 Waiheke Road under a cream fade, one ruled "Send my listing" row | `components/agents/agents-hero.tsx` |
| What you get | A · 22 Wharf Road film beside its vertical reel, then the staging slider (Virtually staged) | `components/agents/what-you-get.tsx` |
| The three films | A · "Pick by your listing" chooser; Staged Film Recommended; extra rooms and office pack | `components/agents/film-chooser.tsx`, `lib/agent-films.ts` |
| Promises | **B or C, not decided.** B (ruled rows) shows by default; `?promise=c` shows C (accuracy proof) | `components/agents/promises.tsx` |
| How it works + questions | C · a message thread, questions as tap-to-open replies | `components/agents/how-thread.tsx` |
| Order form | C · one question at a time; film choice from the page (?tier=, ?extra=rooms), changeable; Phone/Email switch; Paste | `components/forms/agent-order-steps.tsx` |

**Rules kept:** no prices, never "free" or "Most popular", 48 hours only, "Virtually staged" on every staged room (copy-rules test covers /agents). The order email to Harry now also names an office pack and extra rooms.

**Open:** promises B or C; what "captions" means (on-screen subtitles or post text); the demo reel runs longer than the 25 to 30 seconds the page promises.
