import { describe, expect, it } from "vitest"
import { LISTING_COUNTS, dots, getCount, per100, withoutVideo } from "@/lib/listing-count"

describe("listing count", () => {
  it("records Auckland (November 2026) and New Zealand (December 2026)", () => {
    expect(LISTING_COUNTS.map((c) => [c.place, c.checked, c.withVideo, c.month])).toEqual([
      ["Auckland", 100, 27, "November 2026"],
      ["New Zealand", 545, 165, "December 2026"],
    ])
  })

  it("every count says when and how it was taken", () => {
    for (const c of LISTING_COUNTS) {
      expect(c.month).toMatch(/^(January|February|March|April|May|June|July|August|September|October|November|December) \d{4}$/)
      expect(c.how.length).toBeGreaterThan(10)
    }
  })

  it("works out listings without video, per 100", () => {
    expect(withoutVideo(getCount("Auckland"))).toBe(73)
    expect(withoutVideo(getCount("New Zealand"))).toBe(380)
    expect(per100(getCount("Auckland"))).toBe(73)
    expect(per100(getCount("New Zealand"))).toBe(70)
  })

  it("draws 100 dots with the right number filled", () => {
    const nz = dots(getCount("New Zealand"))
    expect(nz).toHaveLength(100)
    expect(nz.filter(Boolean)).toHaveLength(30)
    expect(dots(getCount("Auckland")).filter((d) => !d)).toHaveLength(73)
  })

  it("throws for a place we haven't counted", () => {
    expect(() => getCount("Taranaki")).toThrow()
  })
})
