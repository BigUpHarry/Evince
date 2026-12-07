# Brief: /photographers page section ideas

You are mocking up **2 or 3 genuinely different design ideas for ONE section** of the Evince "For photographers" page. Harry (co-founder) will compare ideas section by section, then pick. Your job is ideas, shown as a working static HTML mock.

## The business
Evince makes a **listing film** (a 60 to 90 second landscape film plus a 25 to 30 second vertical reel) from a listing's existing photos. No shoot. Live in 48 hours. New Zealand wide.

This page is for **New Zealand real estate photographers** (mostly owner-operators and small studios). They arrive mostly **on a phone**, often from Harry's outreach link. The offer is a **white label partnership**: the photographer sends a delivered gallery, Evince makes the film and reel **in the photographer's branding**, the photographer sells it to their agents at their own price, and Evince invoices the photographer monthly. Evince never contacts their agents. To start, the photographer gets **1 free film** from a recent shoot.

What a photographer worries about, and the page must answer: Will my agents find out it's not me (or be poached)? Is the quality good enough to put my name on? Who owns my photos? How much extra work is it for me? How fast? Am I locked in? What do I earn? (We can't show prices, see below, so answer "what it earns you" without numbers: you set the price, no time on site, no editing, it goes in your bundle.)

The page's ONE main action is the form at the bottom (#order): **"Send my gallery"** to get the free film. Every button on the page leads there.

## Copy rules (never break these)
- Category word is "listing film". Never "cinematic". "Video" is fine in body text ("add video to every shoot").
- The only speed claim is **48 hours** (from the gallery). Never 24 or 30.
- **NO PRICES ANYWHERE** (Harry, 6 Dec 2026). No $ amounts, no suggested resale numbers, no "Prices include GST". The **partner rate never appears** on the site.
- "Free" IS allowed here, only for the **1 free film** (photographers get one; agents don't).
- Never "AI", "artificial intelligence", "generated", "model", "prompt". Describe what happens ("we make the film from your gallery", "a person checks every shot").
- No made-up proof: no "trusted by", no invented testimonials, partner counts or numbers. No photographer testimonial exists yet; don't pretend one does.
- "We're taking 5 partners this summer" is in the old plan; only use it marked as **[only if still true, Harry to confirm]**.
- Staged rooms always carry a visible **"Virtually staged"** label.
- White label wording: "Films carry your branding only" and "We never contact your agents. Your clients stay yours." Don't claim films are hosted on a neutral web address (not set up yet); partner films are delivered as files.
- Contact: evince.help@gmail.com (email first), 027 505 7536, "We reply within 2 hours during business hours."
- No em dashes in copy.

## Facts you can use
- Current hero: "Add video to every shoot. Without filming it." / "We turn your delivered gallery into a listing film and vertical reel in your branding, in 48 hours. You sell it to your agents. We make it." / button "Get my free film" / under it "1 free film from a recent shoot. For photography businesses. No contract, no minimum." You may propose better copy within the rules; mark proposed copy clearly.
- How the partnership works: 1. You send us a gallery (a link, or forward the gallery email). 2. We deliver the film and reel in your branding within 48 hours. 3. You offer it to your agents at your price. 4. We invoice you monthly. "We never contact your agents. Your clients stay yours."
- What it earns you (no numbers): you set the price; put it inside your bundle; no time on site and no editing; we share your partner rate with your free film.
- Your free film: one film from a recent gallery, in your branding, plus a one page sheet you can send your agents. 14 days to try it with them. Show it to three agents and we'll call you in a week to ask what they said.
- Terms in plain words: no minimums, no contract, cancel any time. A one page agreement covers your photo licence, white labelling, no direct contact with your agents, payment terms and data deletion.
- Accuracy: nothing in the home is changed; staged rooms are labelled for as long as they're on screen; a person watches every film before it's sent; one revision round is included.
- Questions: Will agents know it's Evince? (No. Films carry your branding only, and we never contact your agents.) Whose photos are they? (Yours. You license them to us only to make the films you order. We delete raw photos 90 days after delivery.) What if an agent wants a change? (Send it to us. One revision round is included.) How fast? (48 hours from the gallery.) What do I need to do? (Send a gallery link, or forward the gallery email. That's the whole order.)
- Form fields: your name; email or phone; business name; link to a recent gallery. Button "Send my gallery". Under it: "We reply within 2 hours during business hours. Or call Harry on 027 505 7536." Monthly volume is asked on the follow up call, not here. Small print: "By sending a gallery you confirm you can use its photos. See our terms."

## The look (match the new Home and /agents pages exactly)
- Background cream `#f6f1e8`; surface `#fffdf9`; white `#ffffff`; ink `#1a1a1a`; muted text `#5c5850`; teal `#39998e`; deeper teal `#1f5f58` (italic emphasis on cream, and the colour of full-width teal bands); light sage `#a8d5cd` (italic emphasis on teal bands); sage `#7fbfb5`; butter `#ffdc7c`; rules `rgba(26,26,26,.15)`.
- Section backgrounds: mostly cream, but Harry wants the beige broken up. Home and /agents each use **one deep teal band** (`#1f5f58`, cream text, light sage italics, light rules) and sometimes a **white** section. You may put an idea on teal or white if it suits it; say so in the label bar.
- Fonts (Google Fonts): **Newsreader** for headings (weight ~350, tracking -0.02em, optical sizing), **Hanken Grotesk** for body. DM Serif Display is ONLY for the "Evince" wordmark.
- Heading signature: plain words, then the last phrase in light italic deep teal, e.g. "Pick your *path.*", "What you can *count on.*", "Three films. *Pick by your listing.*"
- Recurring parts you can reuse: ruled rows with a 44 to 48px round outlined arrow button that rotates -45° and fills ink on hover; rows that open (details/summary) with a round "+" that rotates to "×"; small teal dots as list bullets; a "fact strip" of short facts separated by teal dots; films with a small dark pill "▶ Watch · 1:33"; a before/after staging slider labelled "Virtually staged"; a one-question-at-a-time form; left-aligned layouts on a 1152px max container with 24px side padding; generous space (~96–120px between sections).
- To see how the built /agents page does it, you may READ (never edit) `/Users/harry/Desktop/Evince/components/agents/*.tsx` and `/Users/harry/Desktop/Evince/components/forms/agent-order-steps.tsx`. The /photographers page should feel like a sibling of /agents, not a copy: it speaks business to business, partner to partner.
- Avoid: rounded white cards in a row of three, black pill buttons, small all-caps tracked labels above headings, numbered "01 / 02" eyebrows on every section, gradient text, side-stripe borders, glassmorphism, emoji, big-number hero-metric templates.
- Motion: subtle, ease-out `cubic-bezier(.22,1,.36,1)`, and must respect `prefers-reduced-motion`. Videos are muted, loop, and play only when in view.
- Must work at 375px wide (phones first!) and 1280px, with no sideways scrolling.

## Media you can use (relative to your mock file: `../media/...`)
Films (muted web copies): `72-waiheke-road.mp4`, `bayleys-new-plymouth.mp4`, `22-wharf-road.mp4`, `40-tralee-terrace.mp4`, `11-pacific-parade.mp4`, and a vertical reel `22-wharf-road-reel.mp4`. Posters: `<name>-poster.jpg` for each (reel poster `22-wharf-road-reel-poster.jpg`). Stills: `<name>-still-1.jpg` to `-8.jpg` for 40-tralee-terrace, bayleys-new-plymouth, 72-waiheke-road, 22-wharf-road (use stills as "your gallery"). Staging pair: `before-staging.jpg`, `after-staging.jpg` (the after is virtually staged). Founders: `harry.jpg`, `andre.jpg`. Evince logo mark: a teal ring (r=17 in a 40×40 box) with an ink "E" path `M26 13H15v14h11M15 20h9`.
For "your branding", invent an obviously placeholder studio name like "Your Studio" or "Harbour Light Photography" shown as a simple text logo, and label it as an example. Do not use a real business's name or logo.

## Mock format
- One standalone HTML file (inline CSS/JS, Google Fonts link), written ONLY at the path you are given.
- Each idea starts with a thin full-width dark label bar: "**A · Name.** One line on what it is and why it suits photographers." Then the idea, full width, as it would appear on the page.
- Put a short "Why" note in your final reply: for each idea, one line on its strength and one on its trade-off, and which you'd pick.
- Do NOT edit any other file in the repo. Do not use the browser pane or start servers; the lead will review your file in the browser. Keep the HTML valid and tidy.
