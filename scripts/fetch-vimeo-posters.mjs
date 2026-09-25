// Downloads each film's Vimeo thumbnail (1280px) as a static poster.
// Keep this list in sync with lib/projects.ts.
import { mkdir, writeFile } from "node:fs/promises"

const FILMS = {
  "modern-family-residence": "1211906415",
  "boutique-hotel-experience": "1161372252",
  "rural-lifestyle-estate": "1167588372",
}

await mkdir("public/images/work", { recursive: true })
for (const [slug, id] of Object.entries(FILMS)) {
  const meta = await (await fetch(`https://vimeo.com/api/oembed.json?url=https://vimeo.com/${id}&width=1280`)).json()
  const image = await fetch(meta.thumbnail_url)
  if (!image.ok) throw new Error(`Poster download failed for ${slug}: ${image.status}`)
  await writeFile(`public/images/work/${slug}.jpg`, Buffer.from(await image.arrayBuffer()))
  console.log(`saved ${slug} (${meta.width}x${meta.height})`)
}
