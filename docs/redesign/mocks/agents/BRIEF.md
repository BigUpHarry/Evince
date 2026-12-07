# Brief: /agents page section ideas

You are mocking up **2 or 3 genuinely different design ideas for ONE section** of the Evince "For agents" page. Harry (co-founder) will compare ideas section by section, then pick. Your job is ideas, shown as a working static HTML mock.

## The business
Evince makes a **listing film** (a 60 to 90 second landscape film plus a 25 to 30 second vertical reel) from a listing's existing photos. No shoot. Live in 48 hours. New Zealand wide. This page is for **real estate agents** who arrive mostly **on a phone**, often from Harry's outreach link. The page's ONE main action is the order form at the bottom ("Send my listing"); every button on the page leads there (#order).

## Copy rules (never break these)
- Category word is "listing film". Never "cinematic". "Video" only in body text if needed.
- The only speed claim is **48 hours**. Never 24 or 30. Never mention "same day" with a time.
- **NO PRICES ANYWHERE** (Harry, 6 Dec 2026). No $ amounts, no "from $", no "Prices include GST", no "+$99".
- **Never the word "free"** on this page. Agents get no free film.
- Never "AI", "artificial intelligence", "generated", "model", "prompt". Describe what happens ("we make the film from your photos", "a person checks every shot").
- Never "Most popular". The Staged Film may be marked "Recommended".
- No made-up proof: no "trusted by", no invented testimonials or numbers. (No testimonials exist yet: don't make any.)
- Staged rooms always carry a visible **"Virtually staged"** label.
- Contact: evince.help@gmail.com (email first), 027 505 7536, "We reply within 2 hours during business hours."
- No em dashes in copy.

## Facts you can use
- Tiers (names only, no prices): **Listing Film** (any listing: 60 to 90 second film, vertical reel, your branding, captions, music, 1 revision round), **Staged Film** (Recommended; for listings with empty or dated rooms: everything in Listing Film, plus up to 4 empty rooms shown furnished), **Campaign Pack** (listings you want to promote hard: everything in Staged Film, plus 4 reels across the sale (Just Listed, Open Home, Price Update, Sold), 3 short ad cuts, same day delivery).
- Extra staged rooms available. Office pack: 10 Listing Films, prepaid, any agent in the office can use them, valid 6 months.
- Promises: Live in 48 hours (from when we have your photos). Pay on delivery (by link, when the film arrives; no contract, no minimum). Accuracy promise: nothing in the home is changed; staged rooms are labelled for as long as they're on screen; a person watches every film before it's sent; if anything is wrong, we fix it within 12 hours or refund you.
- Steps: 1. Send the listing or gallery link. 2. We make the film and check every shot. 3. You get the film, the reel and your captions.
- Questions: How fast? (48 hours from when we have your photos.) What do I send? (A listing link or gallery link. Add the floor plan if you have it.) Does it change my property? (No. Nothing in the home is changed. Staged rooms are labelled.) What if I want a change? (One revision round is included.) Do I need a contract? (No. You pay per film, by link, when it's delivered.)
- Form: three fields: name; phone or email; listing or gallery link. Button "Send my listing". Under it: "We reply within 2 hours during business hours." Small print: "By sending a listing you confirm you can use its photos. See our terms."
- Current hero copy: "A listing film from the photos you already have." / "A landscape film and a vertical reel for Instagram and TikTok. Live in 48 hours. No shoot, and nothing extra for you to organise." / button "Get my first film" / under it "Pay when it's delivered. No contract, no minimum." You may propose better copy within the rules; mark proposed copy clearly.

## The look (match the new Home page exactly)
- Background cream `#f6f1e8`; surface `#fffdf9`; ink `#1a1a1a`; muted text `#5c5850`; teal `#39998e`; deep teal `#2d7a71`; deeper teal `#1f5f58` (italic emphasis); sage `#7fbfb5`; butter `#ffdc7c`; rules `rgba(26,26,26,.15)`. The footer is pure white.
- Fonts (Google Fonts): **Newsreader** for headings (weight ~350, tracking -0.02em, optical sizing), **Hanken Grotesk** for body. DM Serif Display is ONLY for the "Evince" wordmark.
- Heading signature: plain words, then the last phrase in light italic deep teal, e.g. "Pick your *path.*", "How it *works.*", "From the listing photos *to one film.*"
- Recurring parts on Home you can reuse: ruled rows with a 48px round outlined arrow button that rotates -45° and fills ink on hover; small teal dots as list bullets; a "fact strip" of short facts separated by teal dots; films with a small dark pill "▶ Watch · 1:33"; layouts left-aligned on a 1152px max container with 24px side padding; generous space (~96–120px between sections).
- Avoid: rounded white cards in a row of three (the old look Harry disliked), black pill buttons, small all-caps tracked labels above headings, gradient text, side-stripe borders, glassmorphism, emoji, hero-metric big-number templates.
- Motion: subtle, ease-out `cubic-bezier(.22,1,.36,1)`, and must respect `prefers-reduced-motion`.
- Must work at 375px wide (phones first!) and 1280px, with no sideways scrolling.

## Media you can use (relative to your mock file: `../media/...`)
Films (muted web copies): `72-waiheke-road.mp4`, `bayleys-new-plymouth.mp4`, `22-wharf-road.mp4`, `40-tralee-terrace.mp4`, `11-pacific-parade.mp4`, and a vertical reel `22-wharf-road-reel.mp4`. Posters: `<name>-poster.jpg` for each (reel poster `22-wharf-road-reel-poster.jpg`). Stills: `<name>-still-1.jpg` to `-8.jpg` for 40-tralee-terrace, bayleys-new-plymouth, 72-waiheke-road, 22-wharf-road. Staging pair: `before-staging.jpg`, `after-staging.jpg` (the after is virtually staged). Founders: `harry.jpg`, `andre.jpg`. Logo mark: a teal ring (r=17 in a 40×40 box) with an ink "E" path `M26 13H15v14h11M15 20h9`.

## Mock format
- One standalone HTML file (inline CSS/JS, Google Fonts link), written ONLY at the path you are given.
- Each idea starts with a thin full-width dark label bar: "**A · Name.** One line on what it is and why it suits agents." Then the idea, full width, as it would appear on the page.
- Put a short "Why" note in your final reply: for each idea, one line on its strength and one on its trade-off, and which you'd pick.
- Do NOT edit any other file in the repo. Do not use the browser pane or start servers; Claude (the lead) will review your file in the browser. Keep the HTML valid and tidy.
