import type { MetadataRoute } from "next"
import { PAGES, pageUrl } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date()
  return PAGES.map((p) => ({ url: pageUrl(p.path), lastModified, changeFrequency: "monthly", priority: p.priority }))
}
