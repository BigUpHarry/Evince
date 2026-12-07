import fs from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"
import { WORK, WORK_REEL } from "@/lib/work"
import { AGENCIES } from "@/lib/agencies"

const onDisk = (p: string) => fs.existsSync(path.resolve(__dirname, "../../public", p.slice(1)))

describe("our work", () => {
  it("has every film and poster on disk", () => {
    for (const f of [...WORK, WORK_REEL]) {
      expect(onDisk(f.src), f.src).toBe(true)
      expect(onDisk(f.poster), f.poster).toBe(true)
    }
  })

  it("shows addresses only, never agencies", () => {
    const names = AGENCIES.map((a) => a.name.toLowerCase())
    for (const f of WORK) for (const n of names) expect(f.title.toLowerCase()).not.toContain(n)
  })

  it("gives every film a runtime like 1:33", () => {
    for (const f of WORK) expect(f.runtime).toMatch(/^\d:\d{2}$/)
  })
})
