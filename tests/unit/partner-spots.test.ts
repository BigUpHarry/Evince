import { describe, expect, it } from "vitest"
import { PARTNER_SPOTS, spotsLeft } from "@/lib/partner-spots"

describe("partner spots", () => {
  it("counts the open spots", () => {
    expect(spotsLeft({ total: 5, taken: 1 })).toBe(4)
    expect(spotsLeft({ total: 5, taken: 5 })).toBe(0)
  })

  it("never shows fewer than none or more than the total", () => {
    expect(spotsLeft({ total: 5, taken: 7 })).toBe(0)
    expect(spotsLeft({ total: 5, taken: -2 })).toBe(5)
  })

  it("has a sane current setting", () => {
    expect(PARTNER_SPOTS.taken).toBeGreaterThanOrEqual(0)
    expect(PARTNER_SPOTS.taken).toBeLessThanOrEqual(PARTNER_SPOTS.total)
  })
})
