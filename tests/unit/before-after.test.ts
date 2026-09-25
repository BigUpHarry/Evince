import { describe, expect, it } from "vitest"
import {
  BEFORE_AFTER_PAIRS, clampPercent, percentFromPointer, keyStep,
  stackGeometry, cardHeightPct, pose, swapKeyframes,
} from "@/lib/before-after"

describe("before/after", () => {
  it("keeps the existing living room pair first and a placeholder second", () => {
    expect(BEFORE_AFTER_PAIRS[0].before).toBe("/images/before-staging.jpg")
    expect(BEFORE_AFTER_PAIRS[0].after).toBe("/images/after-staging.jpg")
    expect(BEFORE_AFTER_PAIRS[1].placeholder).toBe(true)
  })

  it("clamps and converts pointer positions", () => {
    expect(clampPercent(-5)).toBe(0)
    expect(clampPercent(140)).toBe(100)
    expect(percentFromPointer(150, 100, 200)).toBe(25)
  })

  it("moves the slider with the keyboard in 5% steps", () => {
    expect(keyStep(50, "ArrowLeft")).toBe(45)
    expect(keyStep(98, "ArrowRight")).toBe(100)
    expect(keyStep(50, "Home")).toBe(0)
    expect(keyStep(50, "End")).toBe(100)
    expect(keyStep(50, "a")).toBeNull()
  })

  it("fits the front card inside the container at both breakpoints", () => {
    for (const wide of [true, false]) {
      const g = stackGeometry(wide)
      expect(g.frontTop + cardHeightPct(g)).toBeLessThanOrEqual(100)
      expect(g.frontTop + cardHeightPct(g)).toBeGreaterThan(99)
      expect(g.backLeft + g.cardWidth).toBe(100)
    }
  })

  it("puts the main card bottom-left and the inactive card top-right", () => {
    const g = stackGeometry(true)
    expect(pose("front", g)).toEqual({ left: "0%", top: "28.5%", z: 0, rotateY: 0, rotateX: 0 })
    expect(pose("back", g)).toEqual({ left: "32%", top: "0%", z: -90, rotateY: 0, rotateX: 0 })
  })

  it("passes the cards through each other in depth mid-swap", () => {
    const g = stackGeometry(true)
    const rising = swapKeyframes("front", g)
    const falling = swapKeyframes("back", g)
    expect(rising.z).toEqual([-90, 140, 0])
    expect(rising.rotateY).toEqual([0, 12, 0])
    expect(rising.rotateX).toEqual([0, 5, 0])
    expect(falling.z).toEqual([0, -280, -90])
    expect(falling.rotateY).toEqual([0, -30, 0])
    expect(rising.left[1]).toBe("16%")
  })
})
