import type { Metadata } from "next"

const OG_IMAGE = { url: "/images/hero-film-poster.jpg", width: 1280, height: 854, alt: "A home from a listing film by Evince" }

/**
 * One page's metadata: title, description, its own canonical address, and the preview shown when it's shared.
 * Each page sets its own canonical, because a canonical set in the layout would be inherited by every page.
 */
export function pageMeta(path: string, title: string, description: string): Metadata {
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "en_NZ", siteName: "Evince", url: path, title, description, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title, description, images: [OG_IMAGE.url] },
  }
}
