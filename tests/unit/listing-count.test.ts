import { describe, expect, it } from "vitest"
import { LISTING_COUNT, withoutVideo, countTotals } from "@/lib/listing-count"

describe("listing count", () => {
  it("records the November 2026 count by region", () => {
    expect(LISTING_COUNT.month).toBe("November 2026")
    expect(LISTING_COUNT.regions).toEqual([
      { region: "Auckland", checked: 100, withVideo: 27 },
      { region: "Taranaki", checked: 100, withVideo: 49 },
    ])
  })
  it("works out listings without video", () => {
    expect(LISTING_COUNT.regions.map(withoutVideo)).toEqual([73, 51])
    expect(countTotals(LISTING_COUNT.regions)).toEqual({ checked: 200, withoutVideo: 124 })
  })
})
