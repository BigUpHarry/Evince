import { describe, expect, it } from "vitest"
import { slotFor, stepIndex, pillOrder } from "@/lib/carousel"

describe("carousel maths", () => {
  it("puts the active card in the centre, next on the right, previous on the left", () => {
    expect([0, 1, 2].map((i) => slotFor(i, 0, 3))).toEqual(["center", "right", "left"])
    expect([0, 1, 2].map((i) => slotFor(i, 2, 3))).toEqual(["right", "left", "center"])
  })
  it("steps with wrap-around", () => {
    expect(stepIndex(2, 1, 3)).toBe(0)
    expect(stepIndex(0, -1, 3)).toBe(2)
  })
  it("orders pills to mirror the cards (left, centre, right)", () => {
    expect(pillOrder(0, 3)).toEqual([2, 0, 1])
    expect(pillOrder(1, 3)).toEqual([0, 1, 2])
  })
})
