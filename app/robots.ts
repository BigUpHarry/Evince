import type { MetadataRoute } from "next"
import { SITE_URL } from "@/lib/site"

/**
 * Everyone may crawl everything, search engines and AI crawlers alike (Harry, 8 Dec 2026: we want to be found and cited).
 * The AI crawlers are named so the choice is explicit and easy to change one by one.
 * OpenAI: GPTBot, OAI-SearchBot, ChatGPT-User. Anthropic: ClaudeBot, Claude-SearchBot, Claude-User.
 * Perplexity: PerplexityBot, Perplexity-User. Google-Extended and Applebot-Extended are opt-in tokens, not crawlers.
 */
export const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
  "CCBot",
]

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/" },
      { userAgent: AI_CRAWLERS, allow: "/" },
    ],
    sitemap: [`${SITE_URL}/sitemap.xml`, `${SITE_URL}/sitemap.txt`],
    host: SITE_URL,
  }
}
