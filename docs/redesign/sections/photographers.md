# /photographers · For photographers

**Job:** show a real estate photographer they can sell video on every shoot under their own name, answer the white label worries, and take the free film request. One main action: the form (#order, "Send my gallery").

**Process (7 Dec 2026):** a shared brief (`docs/redesign/mocks/photographers/BRIEF.md`), six agents each mocked 3 ideas for one section (`docs/redesign/mocks/photographers/index.html`), a second round for the partnership section and a film-behind hero (D), Harry picked per section.

| Section | Pick | Component |
| --- | --- | --- |
| Hero | D · 40 Tralee Terrace behind the cream fade, "Add video to every shoot. *Without filming it.*", one ruled "Get my free film" row | `components/photographers/photographers-hero.tsx` |
| What your agents get | A · the 22 Wharf Road gallery, "48 hours later", film beside reel with a "Your Studio" branding marker, staging slider. No button (Harry) | `components/photographers/your-gallery.tsx` |
| How the partnership works | D (round two) · one listing through four hand-offs with You / Evince / Your agent pills, "We never contact your agents", what it earns you (no numbers). On white | `components/photographers/partnership-steps.tsx` |
| Your free film | C · deep teal band, the one page agreement as a sheet, plus the partner spots block (butter): "4 of 5 partner spots left", five markers, "Claim a spot." | `components/photographers/free-film.tsx`, `lib/partner-spots.ts` |
| Questions | C · a thread answered by Harry and Andre by name, with their photos; both titled "Co-founder" (Harry) | `components/photographers/ask-us.tsx` |
| Form | B · "One gallery. *One free film.*" on a second deep teal band: gallery link first with Paste, name and business side by side, email or phone, a "Forward the gallery email instead" row with Copy and Open email. Under it "Or email us:" instead of "Or call Harry" (Harry) | `components/photographers/send-gallery.tsx`, `components/forms/partner-request-form.tsx` |

**Harry's answers:** the free film includes the vertical reel; five partners this summer, one taken (7 Dec 2026).

**Rules kept:** no prices or GST line (copy-rules test now covers /photographers); "free" only for the one free film; 48 hours only; "Virtually staged" on the staged room; no claim of a neutral hosting address.

**Keep true:** update `PARTNER_SPOTS.taken` in `lib/partner-spots.ts` each time a partner signs on. A "spots left" count that isn't real would be misleading (Fair Trading Act). At 5 of 5 the block says all spots are taken.

**Open:** two teal bands on this page (free film and the form, by Harry's picks); a link to the full one page agreement once it's written; "Your Studio" is a marker for the partner's branding, not a real business.
