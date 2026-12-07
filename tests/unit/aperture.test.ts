import { describe, expect, it } from "vitest"
import {
  APERTURE_START_S, APERTURE_DELAY_S, APERTURE_DURATION_S, REVEAL_AT,
  apertureProgress, apertureRadius, apertureMask, farthestCorner,
} from "@/lib/aperture"

describe("aperture loader", () => {
  it("keeps the 2-second loader and the reveal point", () => {
    expect(APERTURE_START_S).toBe(2)
    expect(REVEAL_AT).toBe(0.45)
    expect(APERTURE_DELAY_S + APERTURE_DURATION_S).toBeLessThanOrEqual(1.3)
  })

  it("stays closed while the logo fades, then opens fully", () => {
    expect(apertureProgress(0)).toBe(0)
    expect(apertureProgress(APERTURE_DELAY_S)).toBe(0)
    const mid = apertureProgress(APERTURE_DELAY_S + APERTURE_DURATION_S / 2)
    expect(mid).toBeGreaterThan(0.4)
    expect(mid).toBeLessThan(0.6)
    expect(apertureProgress(APERTURE_DELAY_S + APERTURE_DURATION_S)).toBe(1)
    expect(apertureProgress(10)).toBe(1)
  })

  it("only ever opens, never closes", () => {
    let last = -1
    for (let t = 0; t <= 1.5; t += 0.01) {
      const p = apertureProgress(t)
      expect(p).toBeGreaterThanOrEqual(last)
      last = p
    }
  })

  it("reaches the farthest corner from an off-centre ring", () => {
    expect(farthestCorner(100, 100, 400, 300)).toBeCloseTo(Math.hypot(300, 200))
    expect(farthestCorner(0, 0, 400, 300)).toBeCloseTo(500)
    expect(apertureRadius(1, 500)).toBeGreaterThanOrEqual(500)
    expect(apertureRadius(0, 500)).toBe(0)
  })

  it("cuts a transparent hole at the ring centre", () => {
    expect(apertureMask(120, 50, 60)).toBe("radial-gradient(circle at 50px 60px, transparent 120px, #000 121px)")
  })
})
