# Search, AI crawlers and security (8 Dec 2026)

Harry's list: about.txt, SEO, sitemap, robots.txt (AI crawlers must be able to read the site), honeypot, security check, rate limiting, HTTPS routing, Google Search Console (and submitting pages), page health, ranking, articles, Google Business Profile.

Branch: `seo-security`. 127 unit tests and 16 browser tests pass.

## Blocker: the live site is still the old one

On 8 Dec 2026 www.evincevideos.co.nz still served the old site ("Cinematic Property Videos"; /agents returned 404). The new code is on `main` in Evince-Videos/Evince-Webiste, but Vercel isn't deploying it. Most likely the Vercel project is still connected to the old repo (BigUpHarry/Evince).

**Harry:** in Vercel, open the project, then Settings, then Git, and connect it to Evince-Videos/Evince-Webiste with `main` as the production branch. Check the Web3Forms key (`NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY`) is still set under Environment Variables. Nothing below helps Google until the new site is live.

## Done on this branch

| Item | What | Where |
| --- | --- | --- |
| robots.txt | Every crawler may read every page. The AI crawlers are named one by one and allowed: OpenAI (GPTBot, OAI-SearchBot, ChatGPT-User), Anthropic (ClaudeBot, Claude-SearchBot, Claude-User), Perplexity, Google-Extended, Applebot-Extended, Common Crawl. Points to the sitemap. | `app/robots.ts` |
| Sitemap | /sitemap.xml lists all 7 pages on https www. A test fails if a new page is added without a sitemap entry. /sitemap.txt (added 9 Dec 2026) lists the same addresses as plain text, and robots.txt names both. | `app/sitemap.ts`, `lib/site.ts` |
| "about.txt" | Read as **llms.txt**: a plain-English summary of the business and its pages for AI assistants (llmstxt.org). Google says Search doesn't use it and few crawlers read it yet; it's cheap and harmless. It points to the contact page rather than repeating the email. | `public/llms.txt` |
| security.txt | Where to report a security problem (RFC 9116), pointing to the contact page. Expires 8 Dec 2027; a test fails 30 days before. | `public/.well-known/security.txt` |
| SEO basics | Each page has its own canonical address, title, description and share preview (Open Graph and X/Twitter card, with the hero still). The site address is set once. Page language is en-NZ. | `lib/page-meta.ts`, every `page.tsx`, `app/layout.tsx` |
| Structured data | Organization and WebSite in schema.org JSON-LD: name, logo, NZ service area, both founders with LinkedIn, phone and the contact page. No address (no storefront), no ratings or prices. | `components/site/structured-data.tsx` |
| Security headers | Content-Security-Policy (only this site and Web3Forms), HSTS with subdomains, no framing by other sites, nosniff, a strict referrer policy, camera/microphone/location off, and the "powered by Next.js" header removed. Checked in the browser: nothing on the pages is blocked. | `next.config.mjs` |
| Honeypot | Already on both forms (a hidden field). Added: an answer faster than 2.5 seconds counts as a bot and gets a quiet "thanks" with nothing sent. | `lib/forms/bot-guard.ts` |
| Rate limiting (form) | One browser can send 5 leads per 10 minutes; after that it's asked to call. | `lib/forms/bot-guard.ts` |

## Honest limits

- The forms post straight from the browser to Web3Forms with a public key, so the honeypot and time checks stop careless bots only. A determined bot can skip the page. The real protection is in Web3Forms' own settings (see recommendations).
- The Content-Security-Policy allows inline scripts, because Next.js needs them unless every page is rendered per visit. It still blocks scripts and connections to any other site.

## Needs Harry (accounts I can't use for you)

1. **Search Console.** Add a **Domain** property for evincevideos.co.nz (covers www, apex, http and https). Verify with the TXT record Google gives you, added wherever the domain's DNS lives (Vercel's Domains page, or your registrar). Then go to Sitemaps and submit `https://www.evincevideos.co.nz/sitemap.xml`. Use URL Inspection, then Request indexing, for the Home, /agents and /photographers pages. Requesting indexing helps Google find pages; it doesn't guarantee or speed up ranking.
2. **Apex redirect.** evincevideos.co.nz redirects to www with a 307 (temporary). In Vercel, open Domains and set the apex to redirect to www with **308 (permanent)**, so Google treats www as the one address.
3. **Google Business Profile.** Set it up as a **service area business** with no address shown (Evince has no storefront), category along the lines of "Video production service", service areas up to 20 regions, the website, phone and hours. Verification is now mostly by video. Ask agents you've worked with for reviews once it's live.

## Recommendations for Harry to approve

1. **Hero text appears late (page health).** Done 8 Dec 2026: the same fade and slide now run on the browser's own animation, so the headline is visible at about 0.2s instead of 3.7 to 4s on /agents and /photographers (local test). Home and the loader are unchanged. Was: On a phone the main text on /agents and /photographers was first visible 3.5 to 4 seconds after load in a local test: it waits for the page's code, then fades in. Google's "good" mark is 2.5 seconds. Fix: draw the headline straight away and keep only a gentle slide. A small change to the look.
2. **Turn on image optimisation (page health).** Done 8 Dec 2026: AVIF or WebP at quality 90, sized to the screen. The hero stills go from about 390 KB to 124 KB on a phone, and looked identical side by side; /photographers loads about 40% less. Films are untouched. Watch the image allowance on Vercel's usage page. Was: Images are served at full size (the hero stills are 200 to 380 KB each, and /photographers loads about 2 MB). Turning `images.unoptimized` off lets Vercel send phone-sized WebP or AVIF versions. Vercel's free plan includes a monthly image quota.
3. **Web3Forms spam settings (security).** In the Web3Forms dashboard, restrict the form key to the evincevideos.co.nz domain and turn on its spam filter. If spam gets through, add hCaptcha (free) to the forms.
4. **Vercel firewall (rate limiting).** Keep Vercel's built-in attack protection on. Don't turn on the "AI bots" managed rule, because it would block the crawlers we want. Optionally add one rate-limit rule (the free plan allows one), for example 120 requests a minute per IP.
5. **Stop hiding build errors.** Done 8 Dec 2026: `typescript.ignoreBuildErrors` is gone, so the build now checks the code and a broken build can't deploy. Probes for common attack paths (/.env, /wp-login.php, /admin, /.git/config and others) all get a plain 404. No page ever answers 403.
6. **HSTS preload (later).** Once everything on every subdomain is HTTPS for good, add `preload` and submit to hstspreload.org. It's hard to undo, so not yet.
7. **Articles (ranking).** Google doesn't penalise how content is written, but it does penalise many thin pages made to game rankings ("scaled content abuse"). What ranks is useful, original pages. Suggested: a small "Guides" section with a few real pieces, for example "How to film a listing without a shoot", "What virtually staged means and how it's labelled", and "Video for real estate photographers: adding it to your packages", each with a real film from your own work. Written or checked by you, one at a time.
8. **Bing Webmaster Tools.** Import the site from Search Console in one click. ChatGPT search and Copilot draw on Bing's index.
9. **Search Console's new AI controls.** Google is testing a setting for whether content appears in AI Overviews and AI Mode (UK first). Leave it on when it reaches NZ.

## Sources

- AI crawler names: [Search Engine Journal crawler list](https://www.searchenginejournal.com/ai-crawler-user-agents-list/558130/), [flaviocopes on robots.txt for AI](https://flaviocopes.com/robots-txt-ai-crawlers/)
- llms.txt: [Ahrefs study](https://ahrefs.com/blog/llmstxt-study/), [Optimizely](https://www.optimizely.com/field-notes/articles/does-llms-txt-work/)
- Google and AI features: [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features), [AI optimisation guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide)
- Scaled content: [Google on generative AI content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content)
- Structured data: [Organization](https://developers.google.com/search/docs/data-types/logo), [LocalBusiness](https://developers.google.com/search/docs/appearance/structured-data/local-business)
- Security headers: [Next.js Content Security Policy](https://nextjs.org/docs/app/guides/content-security-policy)
- Vercel: [WAF rate limiting](https://vercel.com/docs/vercel-firewall/vercel-waf/rate-limiting), [bot management](https://vercel.com/kb/guide/how-to-utilize-vercels-bot-management-features)
- Business Profile: [service area businesses](https://support.google.com/business/answer/14271705), [verification](https://support.google.com/business/answer/7107242)
- Search Console: [verifying on Vercel](https://dev.to/ducknation_7000_538016ec0/how-to-verify-your-domain-on-google-search-console-vercel-namecheap-583l)
