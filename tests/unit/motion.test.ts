import { describe, expect, it } from "vitest"
import {
  clamp01, segment, lerp, easeOutCubic, easeInOutCubic, easeOutBack,
  EASE_OUT, EASE_IN_OUT, EASE_GLIDE, HEADER_OFFSET,
} from "@/lib/motion"

describe("motion helpers", () => {
  it("clamps to 0..1", () => {
    expect(clamp01(-2)).toBe(0)
    expect(clamp01(0.4)).toBe(0.4)
    expect(clamp01(3)).toBe(1)
  })
  it("maps a progress window with segment", () => {
    expect(segment(0.1, 0.2, 0.4)).toBe(0)
    expect(segment(0.3, 0.2, 0.4)).toBeCloseTo(0.5)
    expect(segment(0.9, 0.2, 0.4)).toBe(1)
  })
  it("lerps", () => {
    expect(lerp(10, 20, 0.25)).toBe(12.5)
  })
  it("eases hit their endpoints", () => {
    for (const f of [easeOutCubic, easeInOutCubic, easeOutBack]) {
      expect(f(0)).toBeCloseTo(0)
      expect(f(1)).toBeCloseTo(1)
    }
    expect(easeInOutCubic(0.5)).toBeCloseTo(0.5)
  })
  it("easeOutBack overshoots before settling", () => {
    expect(easeOutBack(0.75)).toBeGreaterThan(1)
  })
  it("exposes the spec easings and header offset", () => {
    expect(EASE_OUT).toEqual([0.22, 1, 0.36, 1])
    expect(EASE_IN_OUT).toEqual([0.65, 0, 0.35, 1])
    expect(EASE_GLIDE).toEqual([0.45, 0.05, 0.25, 1])
    expect(HEADER_OFFSET).toBe(88)
  })
})
