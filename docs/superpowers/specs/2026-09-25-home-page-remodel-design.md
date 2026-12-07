# Home Page Remodel: Design Spec

**Date:** 2026-09-25
**Status:** Approved in brainstorming, awaiting written-spec review
**Scope:** The home page of evincevideos.co.nz plus the site-wide pieces it depends on (theme, loader, nav, footer, route rename, legal pages). The other pages come in later phases.
**Branch:** `remodel/home-page`, forked from `BigUpHarry/Evince@main` (ee4b785)

Approved interactive prototypes live in [`prototypes/`](prototypes/). They are the source of truth for motion, timing and layout. Open them in a browser; the images they reference (`/files/*.jpg`) came from `public/images/`.

| Prototype | Covers |
|---|---|
| `prototypes/loader-leaves.html` | Loader, leaf gust, hero reveal, new hero + nav look |
| `prototypes/how-it-works.html` | Pinned How It Works story (v2, "magic" step) |
| `prototypes/before-after-stack.html` | Stacked before/after cards, 3D depth swap, swap button |
| `prototypes/social-phone.html` | Social Media phone glide + centre turn |

---

## 1. Goals

- The site should feel like a premium, prismatic-quality site: things flow smoothly, sections blend seamlessly, and the page reacts to the user in subtle ways.
- Someone new should understand the offer quickly ("yep, got it"), especially from How It Works.
- Every CTA drives to one consistently named action: **Get a Quote**.
- Keep what already works: copy, the Vimeo films, the job request form (Web3Forms) and the Vercel deploys.

## 2. Tech approach

- **Stack stays:** Next.js 16 (App Router), React 19, Tailwind v4, TypeScript, framer-motion 11, Vercel.
- **Animation:** framer-motion for all component and scroll-linked motion (`useScroll`, `useTransform`, springs). Pinned sections use CSS `position: sticky` driven by Motion scroll progress. No GSAP; there is one animation system.
- **Smooth scroll:** add `lenis`. Anchor links (`#how`, `#what-you-get`) route through Lenis `scrollTo` with header offset.
- **Leaves:** a custom Canvas 2D component, with no library.
- **Vimeo:** add `@vimeo/player` so the carousel's centre card can be unmuted and made fullscreen.
- **Reduced motion:** every animated component checks `prefers-reduced-motion` and falls back to simple opacity fades. The loader skips the leaves and cross-fades in 400ms. Pinned How It Works becomes three static stacked steps.

## 3. Theme (evolved)

CSS variables in `app/globals.css` (`:root`). The existing tokens are kept and these are added:

| Token | Value | Use |
|---|---|---|
| `--background` | `#f6f1e8` (cream) | page |
| `--surface` | `#fffdf9` (warm white) | alt sections (How It Works, Our Story) |
| `--foreground` / `--ink` | `#1a1a1a` | text, **primary CTA background** |
| `--primary` | `#39998e` (teal) | accents, active states, hover glow |
| `--primary-deep` | `#2d7a71` | leaves, gradients |
| `--primary-deeper` | `#1f5f58` | leaves, gradients |
| `--sage` | `#7fbfb5` | leaves, soft accents |
| `--secondary` | `#ffdc7c` (butter) | highlights, swap button, sparkles |
| `--amber` | `#e8b04a` | leaves, warm accents |

- **Fonts:** DM Serif Display (headings) and DM Sans (body). Unchanged.
- **Primary CTA ("Get a Quote"):** ink background, white bold text, 16px radius, and a soft ink shadow. On hover it gets a teal glow shadow, lifts 2px and has a slight magnetic pull toward the cursor (max 6px). It's used for the nav, hero, CTA and footer.
- **Premium layer:**
  - A faint film grain overlay (fixed, `opacity ≈ .04`, `pointer-events:none`).
  - Gradient seams between sections, with no hard colour edges.
  - Cards lift and deepen their shadow on hover.
  - Scroll-reveal entrances use `cubic-bezier(.22,1,.36,1)`.
- Shared easings and durations go in `lib/motion.ts`. There's no dark mode in this phase.

## 4. Site-wide components

### 4.1 Loader + leaf gust (`components/site/loader/`)

Reference: `prototypes/loader-leaves.html`.

- **When it plays:** on every full document load (first visit and reload) on any route. It does **not** play on client-side navigation. It's mounted once in `app/layout.tsx`, which gives this behaviour naturally. No storage is involved.
- **0–2.0s, loader:**
  - The overlay covers the viewport with a cream radial-gradient background.
  - The logo mark draws in: stroke-dashoffset, ring over 0–1.0s, inner mark over 0.25–1.05s.
  - The "Evince" wordmark rises in per letter (start 0.55s, 70ms stagger, 0.5s each).
  - A 140px teal→butter progress line fills across 0–2s.
  - Until the real logo arrives, a placeholder "E" monogram SVG is used.
- **2.0s+, gust:**
  - About 70 leaves (40 on viewports under 768px) spawn beyond the top-right edges. Launch order follows distance from the top-right corner.
  - Physics per leaf:
    - Velocity eases toward a wind vector (`x ≈ -1150`, `y ≈ +560` px/s) with drag 2.6/s.
    - Gusts: `1 + .35·sin(3.1t) + .2·sin(7.3t)`.
    - Gravity 260 px/s².
    - A sinusoidal flutter runs across the direction of travel.
    - Spin, plus a 3D flip simulated by scaling Y by `|cos(flip)|`, with the darker shade shown on the back face.
  - Colours are pairs (front/back): teal/deep teal, deep/deeper teal, sage, butter, amber and pale sage.
- **Reveal:**
  - The loader overlay is masked away with a diagonal wipe (`linear-gradient(to bottom left, transparent f%, #000 f+14%)`) that trails the leaf front. It starts 0.18s into the gust and lasts 1.05s with ease-in-out.
  - Hero content entrance animations fire when the wipe is about 45% complete.
- **Cleanup:** the canvas and overlay unmount at about 3.6s total.
- **Accessibility:** the overlay is `aria-hidden`, and page content is in the DOM underneath (for SEO). Scroll is locked for the ≤2s loader, then released.

### 4.2 Header (`components/site/header.tsx`)

- Same fixed, frosted bar style as today: `bg-card/80 backdrop-blur`, soft shadow.
- **Left:** logo mark (placeholder until supplied), then the "Evince" wordmark. Links to `/`.
- **Links:**
  - How It Works → `/#how`
  - What You Get → `/#what-you-get`
  - Recent Work → `/recent-work`
  - About Us → `/about`
- **Right:** **Get a Quote**, the primary CTA (bold) → `/get-a-quote`.
- **Active state:** the link for the section currently in view gets a teal colour plus a small underline dot.
- **Mobile:** a hamburger opens a full-width sheet with the same links, animated with a staggered fade-down, and the CTA full-width at the bottom.

### 4.3 Footer (`components/site/footer.tsx`)

- Logo, wordmark and a one-line tagline.
- Page links: How It Works, What You Get, Recent Work, About Us, Get a Quote.
- Legal links: Terms & Conditions (`/terms`) and Privacy Policy (`/privacy`).
- Contact: email and LinkedIn icons (see §8, open items).
- Bottom bar: `© 2026 Evince. All rights reserved.`
- The old CTA band moves out of the footer into its own section (§5.6).

### 4.4 Routes

| Route | Change |
|---|---|
| `/request-a-job` | **Renamed to `/get-a-quote`.** Add a permanent (308) redirect in `next.config.mjs`. Rename the page folder, components and lib files (`job-request-*` → `quote-request-*`) and the Web3Forms subject line. The form itself is unchanged. |
| `/recent-work` | New. Styled "coming soon" stub (header, title, short line, Get a Quote CTA, footer). |
| `/about` | New. Same stub pattern. |
| `/privacy` | New. Basic NZ Privacy Act 2020 policy (what we collect via the quote form, Web3Forms as processor, Vercel Analytics, contact for access/correction). For owner review. |
| `/terms` | New. Basic terms of use for the site and services. For owner review. |
| `/pricing`, `/contact` | Unchanged and still routable, but removed from the nav. Links inside them that point to `/request-a-job` update to `/get-a-quote`. |

All internal links across the codebase that point to `/request-a-job` update to `/get-a-quote`.

### 4.5 Web icons

The favicon, apple-touch icon, web-manifest icons and OG image are regenerated from the logo SVG once it's supplied. Until then the current set stays. `themeColor` stays `#f6f1e8`.

## 5. Home page sections (in order)

`app/page.tsx` renders: Hero → Recent Work → How It Works → What You Get (Featured film → Visual Enhancement → Social Media) → Our Story → CTA. The old `HomepageCTA` ("Ready to elevate your next listing?") is **removed**.

### 5.1 Hero (`components/home/hero.tsx`)

Reference: the hero in `prototypes/loader-leaves.html`.

- Keeps `hero-property.jpg` as the background, with the existing parallax (0→150px over 500px of scroll) and the cream scrim gradient.
- Centred text, same copy:
  - Eyebrow "Cinematic Property Videos"
  - H1 "First impressions become emotional connections"
  - Subcopy "Cinematic property videos crafted from your listing photos. Let buyers feel the space before they step inside."
- **One button:** **Get a Quote** (primary CTA, large) → `/get-a-quote`. The old "View Recent Work" button and "Learn how it works" link are removed.
- **Scroll cue:** a mouse-outline icon with a teal dot bouncing down (1.6s loop) at the bottom centre. Clicking it scrolls to Recent Work.
- **Entrance:** eyebrow → H1 → subcopy → CTA → cue, staggered by about 0.1s, starting with the loader reveal (§4.1).

### 5.2 Recent Work (`components/home/recent-work-carousel.tsx`)

- Keeps the eyebrow "Recent Work" and H2 "Live it before you arrive".
- **Data:** `lib/projects.ts`:
  - Modern Family Residence (Mount Maunganui, Vimeo `1211906415`)
  - Boutique Hotel Experience (New Plymouth, `1161372252`)
  - Rural Lifestyle Estate (Taranaki, `1167588372`)
  - Each has a static `poster` image in `public/images/work/`, taken from its Vimeo thumbnail.
- **Layout:** three cards.
  - The centre card is large (≈ max-w-4xl, 16:9).
  - Side cards are smaller, sit partly behind the centre card left and right, are dimmed (≈ 55% brightness, slight desaturation) and show their static poster.
- **Centre card:**
  - A Vimeo player (`@vimeo/player`) autoplays muted on loop with no Vimeo chrome.
  - A title and location overlay runs along the bottom.
  - Corner controls: **sound toggle** (mute/unmute) and **fullscreen**.
  - Only one player exists at a time.
- **Rotation:**
  - Clicking or tapping a side card rotates the carousel. The clicked card moves to the centre, and the other two rotate round to the sides.
  - Motion: a smooth 3D-ish arc, about 0.8s, `cubic-bezier(.65,0,.35,1)`.
  - The centre player swaps to the new video once rotation settles.
- **Input:** swipe/drag on touch, and ←/→ keys when the carousel has focus. It's `role="region"`, `aria-roledescription="carousel"`, and side cards are buttons labelled with the project name.
- **Label row:** three pills under the carousel re-order in sync with the cards. The active title sits in the middle, filled teal, and the pills are also clickable.
- **View More:** a large button under the pills → `/recent-work`. It uses the secondary style (outlined or butter), so it doesn't compete with Get a Quote.

### 5.3 How It Works (`components/home/how-it-works/`)

Reference: `prototypes/how-it-works.html` (v2).

- `id="how"`. Eyebrow "Process", H2 "How It Works".
- **Desktop (≥1024px):** a pinned scroll story, with the section about 400vh tall, a sticky stage and progress `p` from 0 to 1.
  - **Left column:** three steps with numbered circles. The active step is teal with a halo, completed steps turn butter. A vertical progress rail fills teal→butter with `p`.
    - Copy:
      - 01 Send Your Assets: "Share your listing photos and floor plan. That's all we need."
      - 02 We Create the Magic: "We bring your still photos to life as a cinematic film that makes buyers feel the space."
      - 03 Publish & Impress: "Get a premium film ready for your listing page, socials and ads."
    - Active step: `p < .25` → 1, `p < .67` → 2, else 3.
  - **Right stage.** All imagery is **placeholder illustration**: stylised SVG scenes of sky, sun, hills and a house silhouette in four palette variants, plus a floor-plan tile. No real photos.
  - **Step 1 (p .02–.20):** four scene tiles and a floor plan fly in from the left with springy overshoot (70ms stagger) and land in a fanned stack. A "✓ 5 files received" chip pops at .15–.20.
  - **Step 2 (p .27–.67), the magic:**
    1. Tiles spread into a row (.27–.39). The floor plan shrinks and dissolves. Tiles are desaturated and static.
    2. A magic wand (ink stick, glowing butter tip) sweeps left→right in an arc (.36–.56), with a trailing sparkle stream and an "✦ Adding the magic…" chip.
    3. As the tip passes each tile, that tile flashes (radial white-butter glow), throws a 6-star burst, and **becomes a video**: full saturation, a camera pan and slight zoom loop, sun drift, a play badge, a "0:0X" duration chip and a running butter progress bar.
    4. The four clips fly together and merge into one film (.58–.65) with a white flash. "✓ Film ready" and a springy play button follow.
  - **Step 3 (p .68–1):**
    - The film becomes a listing page: browser chrome with "yourlisting.co.nz" and text lines.
    - A phone springs up from below with a slight tilt and a placeholder vertical scene.
    - Hearts float up from the phone, a "● N views" chip counts to 12,480, sparkles twinkle around the phone, and a "✓ Listing live" badge pops.
  - **Energy:** springy pops (back-ease) mixed with smooth cinematic glides and light. Time-based micro-loops (pans, hearts, twinkles) run on top of the scroll-driven choreography.
- **Mobile/tablet (<1024px):** no pinning. Three stacked step blocks, each with a compact auto-playing version of its scene (about 3–4s, loops), which starts when scrolled into view.

### 5.4 What You Get (`components/home/what-you-get.tsx`)

- `id="what-you-get"`.
- Eyebrow "What You Get", H2 "Everything your listing needs to stand out", and intro line "One cinematic film, enhanced visuals and a social-ready cut, all from your listing photos." (Draft copy, for owner review.)
- **Featured film:** a large 16:9 player. It defaults to Modern Family Residence and is configured in `lib/projects.ts` as `featuredFilmId`. It's lazy-loaded and shows its poster until it's near the viewport.
- **Three deliverable cards:** Cinematic Film, Visual Enhancement and Social Cut.
  - Each has an icon, a title and one line.
  - Visual Enhancement and Social Cut smooth-scroll to §5.4a and §5.4b. Cinematic Film scrolls to the featured film.

#### 5.4a Visual Enhancement (`components/home/before-after-stack.tsx`)

Reference: `prototypes/before-after-stack.html` (v3).

- Keeps the eyebrow "Visual Enhancement", the H2 "See the Difference" and the existing subcopy.
- **Two before/after cards** (16:10) overlap on a diagonal:
  - **The main card sits bottom-left.**
  - **The inactive card sits top-right**, pushed back in depth (`translateZ(-90px)`).
  - They overlap by roughly half.
- **Inactive card:**
  - Grayscale with a 50% cream veil.
  - A "View this one →" chip on hover.
  - Its slider **animates back to 50% and is locked**: the handle shows a lock icon and no dragging is possible.
- **Swap: 3D depth pass.**
  - The rising card lifts toward the viewer (mid-point `translateZ(140px) rotateY(12deg) rotateX(5deg)`).
  - The departing card falls away (mid-point `translateZ(-280px) rotateY(-30deg)`).
  - The cards pass through each other at the midpoint. 1.0s, `cubic-bezier(.65,0,.35,1)`.
  - Veil and grayscale cross-fade over about 0.9s.
- **Swap triggers:**
  1. Clicking or tapping the inactive card.
  2. The **swap button**: a 52px butter circle with a rotate-arrows icon, **centred vertically on the main card's right edge**. It turns teal on hover, spins a full turn per swap (same duration) and always renders above both cards during the swap. It has `aria-label="Show the other before and after example"`.
- **Slider:** a shared `BeforeAfterSlider` using pointer events, with Before and After chips. On the active card it can also be moved with the keyboard (←/→ in 5% steps), exposed as `role="slider"` with `aria-valuenow`.
- **Card data:**
  - Card 1: existing `before-staging.jpg` / `after-staging.jpg`.
  - **Card 2: placeholder until the owner supplies a before/after pair** (see §8).
- **Mobile:** the cards stack with a smaller offset. The swap button stays on the main card's edge.

#### 5.4b Social Media (`components/home/social-phone.tsx`)

Reference: `prototypes/social-phone.html` (v3).

- **Copy (draft, for owner review):**
  - Eyebrow "Included with every film"
  - Title "Social Media Ready."
  - Body: "Every Evince property film comes with a cut made for the feed, at no extra cost. Post it straight to Reels, TikTok and Shorts, where buyers are already scrolling."
  - Pills: Instagram Reels · TikTok · YouTube Shorts
- **Sequence (desktop).** Triggered once when the section is ≥40% in view:
  1. Title rises in (0.6s) as the phone rises in (0.7s, 150ms later), centred under the title.
  2. **Hold 1s.**
  3. The phone glides right into the right column (1.1s, `cubic-bezier(.45,.05,.25,1)`). At the same time the text block slides out from **behind** the phone to the left (from +300px, blurred and faded, into place over about 1.25s). The text sits beneath the phone in stacking order.
  4. 0.3s after arriving, the phone **turns 90° clockwise around its own centre** (0.9s, `cubic-bezier(.65,0,.35,1)`). It stays in its column throughout; it never jumps back to the middle.
  5. It **stays down.** No loop, no re-trigger.
- **Screen content:**
  - The video is **locked to the phone** and fills the whole screen edge to edge.
  - It is a **16:9 film** laid sideways within the upright phone, so it reads correctly once the phone turns. This represents someone rotating their phone to watch.
  - It's a muted, looping, inline `<video>` with a poster. The **source is a placeholder** until the owner supplies the MP4 (see §8).
- **Replay rule:** plays once per browser session. After it has played, a session cookie (`evince_social_played`, no expiry, so it clears on browser restart) is set. When the cookie is present, the section renders in its **final state** (text left, phone on its side) with no animation.
- **Phone frame:** the minimal stylised frame from the prototype (ink body, 22px radius, notch, soft shadow).
- **Mobile (<1024px):** stacked: title → phone (centred) → the phone turns in place → the text fades in underneath.

### 5.5 Our Story (`components/home/our-story.tsx`)

- Keeps the eyebrow "Our Story", the H2 "Why Evince Exists" and the existing three paragraphs, verbatim.
- **Scroll-lit text:** each word starts at about 20% ink opacity and animates to 100% as the paragraph passes the viewport's middle band, driven by scroll progress, word by word.
- Key phrases get highlights that draw in when reached:
  - "capture the feeling" and "emotional impact" get a teal underline sweep.
  - "cinematic property films" and "more premium, more memorable" get a butter highlighter sweep.
- It sits on the `--surface` background with gradient seams.

### 5.6 Call to action (`components/home/cta.tsx`)

- Keeps the H2 "Ready to make an unforgettable impression?" and the line "Let's create a cinematic experience that sells your listing before the first showing."
- The button is **Get a Quote** (primary CTA, same as the hero) → `/get-a-quote`.
- A subtle animated background: a slow teal/butter aurora glow behind the text.

## 6. Code structure

```
app/
  layout.tsx              + <Loader/>, <SmoothScroll/>, grain overlay
  page.tsx                new section order
  get-a-quote/page.tsx    (moved from request-a-job)
  recent-work/page.tsx    stub
  about/page.tsx          stub
  privacy/page.tsx        new
  terms/page.tsx          new
components/
  site/  header.tsx, footer.tsx, smooth-scroll.tsx, primary-cta.tsx, coming-soon.tsx,
         loader/loader.tsx, loader/leaf-gust.tsx, logo.tsx (placeholder mark)
  home/  hero.tsx, recent-work-carousel.tsx, what-you-get.tsx, before-after-slider.tsx,
         before-after-stack.tsx, social-phone.tsx, our-story.tsx, cta.tsx,
         how-it-works/{how-it-works.tsx, steps.tsx, scene.tsx, placeholder-scene.tsx, mobile-steps.tsx}
  landing/quote-request-form.tsx (renamed)
lib/
  projects.ts, motion.ts, session-flag.ts, quote-request-schema.ts, quote-request-submit.ts (renamed)
```

- Old `components/landing/*` home sections that are replaced get deleted. Shared pieces still used by `/pricing` and `/contact` stay.
- `components/landing/scroll-reveal.tsx` is kept and reused for simple entrances.
- The stray file `components/landing/nn` gets deleted.

## 7. Performance and quality

- Only one Vimeo iframe is live in the carousel at any time. The featured film loads lazily near the viewport.
- How It Works, the before/after stack and the social phone are dynamically imported, client-only below the fold.
- The hero image uses `priority`, and all images go through `next/image`.
- The leaves canvas uses devicePixelRatio ≤ 2, and the loader unmounts after the reveal.
- **Target:** Lighthouse Performance ≥ 90 on desktop and ≥ 75 on mobile. Accessibility ≥ 95.
- **Keyboard:** everything interactive is reachable by keyboard, with visible focus rings (teal).

## 8. Assets pending from the owner

The page ships with placeholders. Each item is a single-file swap.

1. **Logo SVG.** Used in the nav, loader (draw-in animation), footer, favicon set and OG image.
2. **Second before/after image pair** for the Visual Enhancement card 2.
3. **16:9 MP4 (plus poster)** for the Social Media phone.
4. **LinkedIn URL.** The current footer link is `#`.
5. **Contact email check.** The current footer uses `hello@evince.video`, but the domain is `evincevideos.co.nz`. The owner needs to confirm which is right.
6. Owner review of the draft copy: What You Get intro, Social Media copy, Privacy and Terms.

## 9. Verification

- `pnpm lint`, `tsc --noEmit` and `pnpm build` all pass.
- Browser check of every section at 375px, 768px, 1280px and 1440px, plus with `prefers-reduced-motion: reduce`.
- **Loader:** plays on first load and on reload; does not play on client navigation (e.g. Home → Recent Work stub → Home via nav).
- **Social phone:** plays once; a reload in the same browser session shows the final state; a new browser session replays it.
- **Before/after:** the inactive slider is centred and locked; both swap triggers work; the swap button stays on top mid-swap.
- **Carousel:** click, swipe and arrow keys all rotate it; the label pills stay in sync; sound and fullscreen work.
- **Routes:** `/request-a-job` redirects (308) to `/get-a-quote`; the quote form still submits to Web3Forms; there are no links left pointing to `/request-a-job`.
- Lighthouse targets in §7 are met on the Vercel preview deployment.
- The owner reviews the Vercel preview URL before anything merges to `main`.

## 10. Out of scope (later phases)

- Real Recent Work and About Us pages (team, mission/story).
- Redesigning the Get a Quote form itself (it only moves URL here).
- Restyling `/pricing` and `/contact`.
- Dark mode.
