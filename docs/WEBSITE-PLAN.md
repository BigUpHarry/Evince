# Evince Website Plan

Version 2, 9 November 2026. Combines "Website Plan: Structure and Copy" (draft 1) with the Growth Plan (updated 5 November). This file is the source of truth for the site. Text in [square brackets] still needs filling in. Quoted lines are final draft copy.

## 1. What the site is for

Nobody visits until outreach sends them. The site's job is to confirm we are real and make ordering easy. Visitors pick one of two doors: agents order a film, photographers ask for a free film.

Build it in two phases. Phase 1 ships first and must be live while Harry's outreach is running. Phase 2 lands alongside the film tracking work.

## 2. Decisions for the site

| Topic | Decision |
| --- | --- |
| Category word | "Listing film". "Video" stays in meta descriptions and body text for Google. "Cinematic" is dropped. |
| Speed | 48 hours everywhere. Never 24, 30 or "confirmed on booking". Switch to 24 only when the guarantee goes live. |
| Prices | Include GST. Say so under every price. |
| Area | "New Zealand wide". Never just Auckland. |
| Agent tiers | Listing Film $249, Staged Film $349 (Recommended), Campaign Pack $549. Shown cheapest first. |
| Add ons | Same day +$99. Extra staged rooms $39 each. Office pack: 10 Listing Films for $1,990. |
| Wholesale rate | Not shown anywhere on the site. Shared with the free film. |
| Free film | Photography businesses only: 1 free film per business, from a recent shoot, with 14 days from delivery to try it with their agents. Not offered to agents or real estate agencies. |
| Agent risk reversal | No free film. Agents get: pay on delivery, no contract, 48 hours, and the accuracy promise. |
| Scarcity | "5 partner spots this summer". No regions named. |
| AI | Not mentioned anywhere on the site except /terms and /privacy. |
| Email | evince.help@gmail.com |
| Phone | Harry, 027 505 7536 |
| Reply time | "We reply within 2 hours during business hours." Business hours: 8am to 6pm, Monday to Friday. |
| Films used on the site | The three films on the live site (Vimeo): Modern Family Residence, Mount Maunganui (1211906415), Boutique Hotel Experience, New Plymouth (1161372252), Rural Lifestyle Estate, Taranaki (1167588372). Already in lib/projects.ts with posters. Demo film everywhere: Modern Family Residence. |
| Staging example | public/images/before-staging.jpg and after-staging.jpg |
| Film pages | All delivered films live on a neutral domain (recommended: homefilm.nz), never on evincevideos.co.nz. See section 17. |
| Company name, NZBN | Not shown for now. |
| Proof number | Our count, November 2026: 200 current listings, 124 had no video. Auckland 73 of 100 had none. Taranaki 51 of 100 had none. *Changed by Harry, 6 Dec 2026: Home shows Auckland (73 of 100, November 2026) and New Zealand (380 of 545 sampled on Trade Me, OneRoof and realestate.co.nz, December 2026: 7 in 10). Taranaki is no longer shown.* |
| Loader | Home only. Not on /agents or /photographers. |
| Films | Play on click. Never a looping background. *Changed by Harry, 6 Dec 2026: the Home demo film plays muted as it scrolls into view, and the Home hero has a muted, faded background film (see docs/redesign/LOG.md).* |

## 3. Rules for the whole site

- **No made up proof.** Only real testimonials with name and agency (5 video, 2 written). No "trusted by" lines. No numbers we haven't measured. The listing count is ours, so it can be used, always with the month it was taken.
- **One main action per page.** /agents leads to the agent form. /photographers leads to the photographer form. Every other page leads to the two doors.
- **Staged rooms** always carry a small "Virtually staged" note, and the copy says staged rooms are always labelled.
- **No AI words** on marketing pages: no "AI", "generated", "model" or "prompt". Describe what happens ("we make the film from your photos", "a person checks every shot"). Never deny it either. /terms says it plainly.
- **Film Report** stays off every page until Harry has sent at least one real report. Phase 2 switches it on.

## 4. Phases

**Phase 1 (target: weekend of 15 and 16 November)**

- Home, /agents, /photographers
- Short /about (fixes the live 404)
- /contact
- Updated /terms and /privacy
- Two short forms with instant alerts to Harry's phone
- Redirects, nav, footer, page titles
- Loader limited to Home

**Phase 2 (alongside week 4 tracking, from 26 November)**

- /how-it-works, including the examples section
- /faq
- Film Report sections on Home, /agents and /photographers, once a real report exists
- Tracked link and Film Report added to the tier lists
- Privacy update for film pages and the video host
- Optional standalone /accuracy-promise page (in phase 1 the promise sits on /agents)

## 5. Sitemap, nav and footer

| Page | URL | Phase | Main action |
| --- | --- | --- | --- |
| Home | / | 1 | Pick a door |
| For agents | /agents | 1 | Send my listing |
| For photographers | /photographers | 1 | Send my gallery |
| About | /about | 1 (short), 2 (full) | Contact |
| Contact | /contact | 1 | Pick a door |
| Terms | /terms | 1 | None |
| Privacy | /privacy | 1, updated in 2 | None |
| How it works | /how-it-works | 2 | Pick a door |
| FAQ | /faq | 2 | Pick a door |

**Top nav, phase 1:** logo, For Agents, For Photographers, About, Contact. Phase 2 adds How it works and FAQ.

**Nav button:** on /agents "Get my first film". On /photographers "Get my free film". Elsewhere "Pick your path", which goes to the two doors on Home.

**Footer:** Contact, Terms, Privacy, evince.help@gmail.com, 027 505 7536, "Made in New Zealand. Serving New Zealand wide."

**Redirects (permanent):**

| From | To |
| --- | --- |
| /pricing | /agents |
| /get-a-quote | /agents |
| /request-a-job | /agents (replaces the current redirect to /get-a-quote) |
| /recent-work | / in phase 1, /how-it-works#examples in phase 2 |

The old #work and #how nav links go.

## 6. Home (/)

1. **Hero.**
   - Headline: "Listing films from the photos you already have."
   - Sub: "Live in 48 hours. No shoot. Made for New Zealand real estate."
   - Buttons: "I'm an agent" (to /agents) and "I'm a photographer" (to /photographers).
   - Small line: "Films from $249. Prices include GST."
2. **Demo film.** Modern Family Residence, plays on click. (The live site autoplays it as a background. That stops.)
3. **One video testimonial.** The strongest, with name and agency. [None are on the live site. Supply the files. If none are ready for phase 1, drop this section until they are.]
4. **The number.**
   - Big line: "124 of 200 listings had no video."
   - Under it: "We checked 200 current listings in November 2026. In Auckland, 73 out of 100 had no video. In Taranaki, 51 out of 100. Those are the listings Evince is for."
5. **Two doors.**
   - Agents: "A film for every listing that doesn't get one. A landscape film and a vertical reel, made from your listing photos." Button: "See films and prices".
   - Photographers: "Add video to every shoot. Without filming it. Films in your branding that you sell to your agents." Button: "Become a partner".
6. **Examples, small.** The three live site films in a row, each with its title and location. Phase 2 adds the link "See more examples" to /how-it-works#examples.
7. **How it works in three lines.** "Send us the photos. We make and check the film. You publish it."
8. **Why Evince exists.** "Most listings never get a video. A shoot costs time and money that many listings can't justify. Evince turns the photos a listing already has into a film that shows how the home feels to move through, with no film crew. Nothing in the home is changed, and a person watches every film before it goes out." Link: "Meet the founders" (to /about).
9. **Closing split.** "Ready to start?" with the two door buttons.

## 7. For agents (/agents)

1. **Hero.**
   - Headline: "A listing film from the photos you already have."
   - Sub: "A landscape film and a vertical reel for Instagram and TikTok. Live in 48 hours. No shoot, and nothing extra for you to organise."
   - Button: "Get my first film" (scrolls to the form).
   - Under the button: "Pay when it's delivered. No contract, no minimum."
2. **Demo film and one video testimonial**, side by side. (Demo: Modern Family Residence. Testimonial as per Home. Without one, the film runs full width.)
3. **Staging strip.** Before and after of one room. "Empty room? We can show it furnished. Staged rooms are always labelled Virtually staged." Link to the Staged Film tier.
4. **Pricing.** Three tiers. Staged Film marked "Recommended". Never "Most popular" until order data backs it.

   |  | Listing Film $249 | Staged Film $349 (Recommended) | Campaign Pack $549 |
   | --- | --- | --- | --- |
   | Who it's for | Any listing | Listings with empty or dated rooms | Listings you want to promote hard |
   | Included | 60 to 90 second film, vertical reel, your branding, captions, music, 1 revision round | Everything in Listing Film, plus up to 4 empty rooms shown furnished | Everything in Staged Film, plus 4 reels across the sale (Just Listed, Open Home, Price Update, Sold), 3 short ad cuts, same day delivery |

   - Phase 2 adds "tracked share link and Film Report" to the Listing Film row.
   - Every tier button reads "Get my first film" and scrolls to the form with the tier remembered in a hidden field.
   - Below the tiers: "Same day delivery +$99. Extra staged rooms $39 each."
   - "Office pack: 10 Listing Films for $1,990, prepaid. Any agent in your office can use them. Valid 6 months."
   - "Prices include GST."
5. **Three promises**, side by side.
   - "Live in 48 hours." From when we have your photos.
   - "Pay on delivery." You pay by link when the film arrives. No contract, no minimum.
   - "Accuracy promise." Nothing in the home is changed. Staged rooms are labelled for as long as they are on screen. A person watches every film before it is sent. If anything is wrong, we fix it within 12 hours or refund you.
6. **How it works, three steps.** "1. Send the listing or gallery link. 2. We make the film and check every shot. 3. You get the film, the reel and your captions."
7. **More testimonials.** The other video testimonials, then the two written ones, each with name and agency.
8. **Five questions.**
   - How fast? "48 hours from when we have your photos. Same day is +$99."
   - What do I send? "A listing link or gallery link. Add the floor plan if you have it."
   - Does it change my property? "No. Nothing in the home is changed. Staged rooms are labelled."
   - What if I want a change? "One revision round is included."
   - Do I need a contract? "No. You pay per film, by link, when it's delivered."
9. **The form.**
   - Fields: name, phone or email, listing or gallery link. Hidden: tier.
   - Button: "Send my listing".
   - Under it: "We reply within 2 hours during business hours. Or call Harry on 027 505 7536."
   - Small print: "By sending a listing you confirm you can use its photos. See our terms."

## 8. For photographers (/photographers)

1. **Hero.**
   - Headline: "Add video to every shoot. Without filming it."
   - Sub: "We turn your delivered gallery into a listing film and vertical reel in your branding, in 48 hours. You sell it to your agents. We make it."
   - Button: "Get my free film" (scrolls to the form).
   - Under the button: "1 free film from a recent shoot. For photography businesses. No contract, no minimum."
2. **Demo film**, with the staging strip under it: "Staged rooms are always labelled Virtually staged."
3. **How the partnership works.**
   1. You send us a gallery.
   2. We deliver the film and reel in your branding within 48 hours.
   3. You offer it to your agents at your price.
   4. We invoice you monthly.
   - Under the steps: "We never contact your agents. Your clients stay yours."
4. **What it earns you.** "Suggested resale: $229 to $279 a film, inside your bundle. You set the price. No time on site and no editing. We share your partner rate with your free film."
5. **What agents say.** The testimonials, under the line "Made from supplied listing photos." No photographer testimonial yet, and the page doesn't pretend otherwise.
6. **Your free film.** "One film from a recent gallery, in your branding, plus a one page sheet you can send your agents. You have 14 days to try it with them. Show it to three agents and we'll call you in a week to ask what they said."
7. **Honest scarcity.** "We're taking 5 partners this summer." Update the number as spots fill. Remove it when it stops being true.
8. **Terms in plain words.** "No minimums. No contract. Cancel any time. A one page agreement covers your photo licence, white labelling, no direct contact with your agents, payment terms and data deletion."
9. **Five questions.**
   - Will agents know it's Evince? "No. Films carry your branding only, they're hosted on a neutral web address, and we never contact your agents." (Only true once section 17 is set up. Until then, deliver partner films as files.)
   - Whose photos are they? "Yours. You license them to us only to make the films you order. We delete raw photos 90 days after delivery."
   - What if an agent wants a change? "Send it to us. One revision round is included."
   - How fast? "48 hours from the gallery."
   - What do I need to do? "Send a gallery link, or forward the gallery email. That's the whole order."
10. **The form.**
    - Fields: name, email or phone, business name, link to a recent gallery.
    - Button: "Send my gallery".
    - Under it: "We reply within 2 hours during business hours. Or call Harry on 027 505 7536."
    - Monthly volume is asked on the follow up call, not here.

## 9. About (/about)

Phase 1 is short. Phase 2 can add more of the story.

1. **Heading and intro.** "Who makes your films." "Evince is a small team based in Auckland, making listing films for agents and photographers across New Zealand."
2. **The founders.** Photo, name, role line, LinkedIn.
   - Andre Cronin-Nwofor. "Co-founder. Builds the system behind every film."
     - Photo: https://www.ngaro.net/assets/img/founder-andre.jpg (400 x 400)
     - LinkedIn: https://www.linkedin.com/in/andre-cronin-nwofor-71669a34b/
   - Harry Wood. "Co-founder. Makes the films and looks after our agents and photographers."
     - Photo: https://www.ngaro.net/assets/img/founder-harry.jpg (400 x 400)
     - LinkedIn: https://www.linkedin.com/in/harry-wood-a959ab337/
   - Download the Ngaro photos into public/images at build time. They replace the older andre-nwofor.jpg and harry-wood.jpg.
3. **What we promise.** "Nothing in the home is changed." "A person watches every film." "Staged rooms are always labelled."
4. **For photographers.** "We never contact your agents." "Your photos are used only for the films you order."
5. **Talk to us.** Email, phone, link to /contact.

## 10. Contact (/contact)

"Ordering a film? Go to For Agents. Partnering as a photographer? Go to For Photographers. Anything else:" then evince.help@gmail.com, 027 505 7536 (Harry), and "We reply within 2 hours during business hours."

## 11. Terms and Privacy

These are the only pages that mention AI.

**/terms, phase 1 update.** Plain language. Covers:

- How films are made: "Films are made from your photos using AI video tools. A person checks every shot and watches every film before it is delivered."
- What each tier includes, and that 1 revision round is included.
- Free film: one per photography business, made from a recent shoot, in their branding. They have 14 days from delivery to try it with their agents before we discuss paid terms. Not available to real estate agents or agencies.
- Accuracy promise and its remedy: fixed within 12 hours or refunded.
- Photo rights: the person sending photos confirms they are allowed to use them for marketing the listing.
- Payment: agents pay by payment link on delivery. Partners are invoiced monthly, 7 day terms. Office packs are paid upfront. Prices include GST.
- Data: raw photos deleted 90 days after delivery.

**/privacy, phase 1 update.**

- What the forms collect and why. Who can see it (our team only).
- Photos are processed by third party tools, including AI video and image tools, some of which are based overseas. This covers the cross border rule in the Privacy Act 2020.
- Raw photos deleted 90 days after delivery.

**/privacy, phase 2 addition.** Film pages and the video host. The Film Report uses anonymous, combined numbers only and no personal details about viewers.

## 12. Phase 2 pages

**/how-it-works**

1. Intro: "From your photos to a finished film in 48 hours."
2. Process, five stages:
   1. Send the photos. "A listing link or gallery link. That's the whole order."
   2. We plan the film. "We go through every photo and the floor plan and pick the shots, in walkthrough order."
   3. We make and check every shot. "Each shot is compared to your original photo. Anything that adds, removes or warps something is redone."
   4. A person watches the finished film. "The whole film and the reel, start to finish, before anything is sent."
   5. You publish. "Film, reel, captions and a tracked link."
3. What you get: landscape film for listing pages and ads, vertical reel for Instagram, TikTok and Shorts, captions, tracked link.
4. Film Report, explained. [Metrics to define.]
5. Examples (id: examples): all five video testimonials with their films, one staged before and after, each labelled with suburb and tier.
6. Closing split.

**/faq.** The agent and photographer questions above, plus: What formats do I get? Do prices include GST? Where do you work? What does a staged room look like on screen? ("It carries a Virtually staged label for as long as it is on screen.") What's in the Film Report? No "Is it AI?" question.

## 13. Page titles and descriptions

| Page | Title | Meta description |
| --- | --- | --- |
| Home | Listing Films for NZ Real Estate \| Evince | Listing films and real estate video made from your listing photos. Live in 48 hours. No shoot. |
| /agents | Listing Films for Agents \| Evince | A listing film and vertical reel for every listing, from photos you already have. From $249. |
| /photographers | Real Estate Video for Photographers \| Evince | Add property video to every shoot without filming it. White label listing films for NZ photographers. |
| /about | About Evince \| Real Estate Film Makers NZ | Meet the two founders behind Evince listing films. |
| /contact | Contact Evince \| Listing Films NZ | Talk to Evince about listing films and real estate video, New Zealand wide. |
| /how-it-works | How Listing Films Are Made \| Evince | How we turn listing photos into a film and reel in 48 hours, and how every shot is checked. |

Plus a Google Business Profile.

## 14. Reuse map (remodel/home-page branch)

Confirm each during the build.

| Existing | New use |
| --- | --- |
| components/home/hero.tsx | Home hero, new copy, two door buttons |
| components/home/vimeo-player.tsx | Demo films, click to play. Marketing films stay on Vimeo for now. |
| components/home/before-after-slider.tsx, before-after-stack.tsx | Staging strip |
| components/home/recent-work-carousel.tsx | Three film examples row |
| components/home/how-it-works/ | Three line and three step versions |
| components/home/our-story.tsx | Why Evince exists |
| components/home/cta.tsx | Closing split |
| components/home/social-phone.tsx | Optional: showing the vertical reel on /agents |
| components/home/what-you-get.tsx | Probably cut |
| components/landing/pricing*.tsx, agent-plans-section.tsx, single-listing-*.tsx, agency-partnerships-section.tsx | Replaced by the new tiers on /agents |
| components/landing/quote-request-form.tsx | Base for the two short forms (Web3Forms, client side) |
| components/site/loader/ (mounted in app/layout.tsx) | Move so it runs on Home only |
| app/get-a-quote, app/pricing, app/recent-work | Removed, replaced by redirects |

**Parked:** the 4 October hero and loader redesign spec and plan. The new hero says something different.

The branch merges to main once phase 1 is done.

## 15. Still open

1. Testimonials. None are on the live site. Supply the video files and the names and agencies for all seven. Sections that need them are dropped until they arrive.
2. Neutral domain: register it (section 17).
3. Film Report metrics and design (phase 2).

## 16. Changes outside the website

- Harry's partner opener and pilot steps say 2 free films. Change to 1, with the 14 day window.
- The partner and agent openers say 24 hours. Change to 48.
- The agent opener and the agent track hook ("If you don't use it, you pay nothing") no longer apply. Agents get no free film. The new agent hook: a sample film from a similar home, $249, pay on delivery.
- The growth plan's "Use it or it's free" guarantee is replaced by the 1 free film for photography businesses.
- Put the listing count on page one of every pitch: "124 of 200 current listings had no video."
- The site doesn't mention AI, but if anyone asks, answer honestly. Never deny it.

## 17. Neutral domain for film pages

**Name: homefilm.nz.** Short, easy to read out on a call, and it says what it is. It doesn't repeat our "listing film" wording, so an agent can't connect it to Evince. A film link reads well to buyers too: homefilm.nz/12-smith-st-merrilands. On 9 November no DNS records existed for homefilm.nz or homefilm.co.nz, which suggests both are free. The registrar confirms it. Backups: propertyfilm.nz, filmpage.nz.

**Setup:**

1. Register homefilm.nz, plus homefilm.co.nz to protect it, at a NZ registrar. Roughly $30 to $40 a year each. Do it soon, because it's cheap and names get taken.
2. Add both to the existing Vercel project. homefilm.co.nz redirects to homefilm.nz.
3. Next.js middleware checks the host. On homefilm.nz, only the film page route answers (homefilm.nz/[slug]). Every other path returns a plain 404 and never redirects to evincevideos.co.nz.
4. Each film page takes its branding from the partner's or agent's brand kit: logo, colours, font. No Evince name, logo, favicon, page title or "powered by" line anywhere, including the page source and meta tags.
5. Mark film pages noindex, so searching the address doesn't turn up a list of our films.
6. The Mux player carries no branding of its own, which suits this. (Vimeo shows its logo unless the plan removes it.)
7. Put a short privacy page on homefilm.nz covering anonymous viewing numbers only. The Privacy Act wants the collecting party named, so check whether the company's legal name gives Evince away. If it does, use a neutral trading name there.
8. Use the same domain for agent films too. One code path, and agents' films carry their own branding anyway.
9. Partners get Evince branded delivery emails, because they know us. What they forward to agents is the neutral link.
10. Later, as a premium extra: a partner's own subdomain, such as films.theirbusiness.co.nz, pointed at Vercel with a CNAME record.

Needed before the first partner film goes out on a film page (week 4 tracking). Until then, deliver partner films as files.
