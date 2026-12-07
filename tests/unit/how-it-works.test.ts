import fs from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"
import { STEPS } from "@/lib/how-it-works"

const onDisk = (p: string) => fs.existsSync(path.resolve(__dirname, "../../public", p.slice(1)))

describe("how it works", () => {
  it("has three steps: send, make and check, publish", () => {
    expect(STEPS.map((s) => s.art.kind)).toEqual(["photos", "checked", "publish"])
  })

  it("keeps the promises the site makes", () => {
    const text = STEPS.map((s) => `${s.title} ${s.titleEm} ${s.body}`).join(" ")
    expect(text).toContain("48 hours")
    expect(text).toContain("A person watches every film")
    expect(text).toContain("Nothing in the home is changed")
    expect(text).not.toMatch(/\b(24|30)[ -]?hours?\b|\$\d/i)
  })

  it("has every picture on disk", () => {
    for (const s of STEPS) {
      const a = s.art
      const files = a.kind === "photos" ? a.images : a.kind === "checked" ? [a.image] : [a.film, a.reel]
      for (const f of files) expect(onDisk(f), f).toBe(true)
    }
  })
})
