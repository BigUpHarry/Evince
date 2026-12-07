# 07 · How it works

**Job:** make ordering feel easy, and show both things you get (the film and the reel).

**Before:** one sentence ("Send us the photos. We make and check the film. You publish it.") in a big empty section.

**Decided by Harry, 7 Dec 2026:** option A of `docs/redesign/mocks/how.html`, three steps you can see. (Also mocked: B, a 48-hour line that fills as you scroll; C, the steps paired with the accuracy promise.)

**Steps (`lib/how-it-works.ts`, tested)** — numbered, since they are a real sequence:
1. **Send us the photos.** The listing photos you already have. No shoot, no visit. *Picture:* three listing photos fanned like prints.
2. **We make the film *and check it.*** A person watches every film. Nothing in the home is changed. *Picture:* a frame with a "Checked by a person" tag.
3. **You publish it.** A landscape film and a vertical reel, live in 48 hours. *Picture:* the landscape film beside a phone showing the vertical reel (22 Wharf Road).

**Layout:** three columns on wide screens, stacked on phones. Pictures are decorative (hidden from screen readers); each step is read as "Step 1: …". No motion.

**Note:** the step pictures use stills from the 40 Tralee Terrace film as stand-ins for listing photos, like "photos to film".
