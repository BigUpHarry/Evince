import fs from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"

const ROOT = path.resolve(__dirname, "../..")
const files: string[] = []
const walk = (d: string) => {
  for (const e of fs.readdirSync(path.join(ROOT, d), { withFileTypes: true })) {
    const p = path.join(d, e.name)
    if (e.isDirectory()) walk(p)
    else if (/\.tsx$/.test(e.name)) files.push(p)
  }
}
walk("app")
walk("components")

// The how-it-works scene draws on a fixed pixel stage and scales itself to fit, so it keeps its pixels.
const SELF_SCALING = ["components/home/how-it-works/scene.tsx"]

describe("wide screens", () => {
  it("grows the page past 1440px wide, capped at 175%", () => {
    const css = fs.readFileSync(path.join(ROOT, "app/globals.css"), "utf8")
    expect(css).toMatch(/@media \(min-width: 1440px\) \{\s*html \{ font-size: clamp\(100%, calc\(100vw \/ 90\), 175%\); \}/)
  })

  it("sizes things in rem, not fixed pixels, so they grow with it", () => {
    const offenders: string[] = []
    for (const f of files.filter((f) => !SELF_SCALING.includes(f))) {
      const src = fs.readFileSync(path.join(ROOT, f), "utf8")
      for (const m of src.matchAll(/(?<=[-:])\[[^\]\s"'`]*?(\d*\.?\d+)px[^\]\s"'`]*\]/g)) {
        if (Math.abs(Number(m[1])) > 2) offenders.push(`${f}: ${m[0]}`)
      }
      for (const m of src.matchAll(/size=\{\d+\}/g)) if (!/LogoMark|Avatar/.test(src.slice(Math.max(0, m.index! - 40), m.index))) offenders.push(`${f}: ${m[0]}`)
    }
    expect(offenders).toEqual([])
  })
})
