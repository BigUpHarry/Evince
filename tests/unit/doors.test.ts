import fs from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"
import { DOORS } from "@/lib/doors"

const text = (d: (typeof DOORS)[number]) => [d.title, d.titleEm, ...d.points, d.link.label].join(" ")

describe("pick your path", () => {
  it("shows photographers first, then agents", () => {
    expect(DOORS.map((d) => d.id)).toEqual(["photographers", "agents"])
  })

  it("links each door to its own page", () => {
    expect(DOORS.map((d) => d.link.href)).toEqual(["/photographers", "/agents"])
  })

  it("never offers agents anything free and shows no prices", () => {
    const agents = DOORS.find((d) => d.id === "agents")!
    expect(text(agents)).not.toMatch(/\bfree\b|on us/i)
    for (const d of DOORS) expect(text(d)).not.toMatch(/\$\d|GST/)
  })

  it("only promises 48 hours", () => {
    for (const d of DOORS) expect(text(d)).not.toMatch(/\b(24|30)[ -]?hours?\b/i)
  })

  it("has each door's film on disk", () => {
    for (const d of DOORS)
      for (const f of [d.film.src, d.film.poster]) expect(fs.existsSync(path.resolve(__dirname, "../../public", f.slice(1))), f).toBe(true)
  })
})
