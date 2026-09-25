import { describe, expect, it } from "vitest"
import {
  activeStep, tileState, wandState, wandTip, filmState, chipsState, publishState,
  ROW_X, ROW_Y, STEP_RANGES, VIEWS_TARGET,
} from "@/lib/how-it-works-timeline"

describe("how it works timeline", () => {
  it("maps progress to the active step", () => {
    expect(activeStep(0.1)).toBe(0)
    expect(activeStep(0.3)).toBe(1)
    expect(activeStep(0.7)).toBe(2)
  })

  it("exposes loop ranges for the mobile scenes", () => {
    expect(STEP_RANGES).toEqual([[0.02, 0.24], [0.27, 0.66], [0.68, 1]])
  })

  it("step 1: tiles start hidden then land in a fan", () => {
    expect(tileState(0, 0, 0).opacity).toBe(0)
    const landed = tileState(0, 0.22, 0)
    expect(landed.opacity).toBe(1)
    expect(landed.x).toBeCloseTo(178)
    expect(landed.y).toBeCloseTo(108)
  })

  it("step 2: tiles spread into a row and the floor plan dissolves", () => {
    const tile = tileState(1, 0.45, 0)
    expect(tile.x).toBeCloseTo(ROW_X[1])
    expect(tile.y).toBeCloseTo(ROW_Y)
    expect(tileState(4, 0.4, 0).opacity).toBe(0)
  })

  it("step 2: the wand turns tiles into video as it passes", () => {
    expect(tileState(1, 0.47, 0).magic).toBe(1) // wand already passed tile 1
    expect(tileState(3, 0.45, 0).magic).toBe(0) // not reached tile 3 yet
    expect(tileState(3, 0.58, 0).magic).toBe(1)
  })

  it("the wand arcs across the row", () => {
    const w = wandState(0.46, 0)
    expect(w.u).toBeCloseTo(0.5)
    expect(wandTip(0.5)).toEqual({ x: 270, y: 68 })
    expect(wandState(0.2, 0).opacity).toBe(0)
  })

  it("step 2: clips merge into one film", () => {
    expect(tileState(0, 0.7, 0).opacity).toBe(0)
    expect(filmState(0.7).opacity).toBe(1)
  })

  it("step 3: the film becomes the listing page", () => {
    const f = filmState(1)
    expect([f.x, f.y, f.width, f.height]).toEqual([14, 84, 300, 170])
  })

  it("chips pop at the right moments", () => {
    expect(chipsState(0.18).received).toBeGreaterThan(0)
    expect(chipsState(0.4).received).toBe(0)
    expect(chipsState(0.45).magic).toBeGreaterThan(0.9)
  })

  it("step 3: views count up to the target", () => {
    expect(publishState(0.5).views).toBe(0)
    expect(publishState(1).views).toBe(VIEWS_TARGET)
    expect(VIEWS_TARGET).toBe(12480)
  })
})
