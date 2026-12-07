import { describe, expect, it } from "vitest"
import { DOT, E_TOP, V_TOP, dotPath } from "@/lib/wordmark-dot"

const em = 200
const frames = dotPath({ eCenter: -230, vCenter: -110, em })
const r = (DOT.size / 2) * em
const landings = frames.filter((f) => f.sy < 1)

describe("bouncing wordmark dot", () => {
  it("fades in, then ends exactly in place over the i", () => {
    expect(frames[0].opacity).toBe(0)
    const last = frames.at(-1)!
    expect([last.x, last.y, last.sx, last.sy]).toEqual([0, 0, 1, 1])
  })

  it("lands on the E, then the v, then the i, then settles with one tiny bounce", () => {
    expect(landings).toHaveLength(4)
    expect(landings[0].x).toBe(-230)
    expect(landings[0].y).toBeCloseTo((DOT.cy - E_TOP) * em - r)
    expect(landings[1].x).toBe(-110)
    expect(landings[1].y).toBeCloseTo((DOT.cy - V_TOP) * em - r)
    for (const l of landings.slice(2)) expect([l.x, l.y]).toEqual([0, 0])
  })

  it("squashes less with each landing after the first hop", () => {
    const squash = landings.slice(1).map((l) => 1 - l.sy)
    for (let i = 1; i < squash.length; i++) expect(squash[i]).toBeLessThan(squash[i - 1])
  })

  it("never stops: no gap between frames longer than a frame and a squash", () => {
    for (let i = 1; i < frames.length; i++) expect(frames[i].t - frames[i - 1].t).toBeLessThanOrEqual(1 / 60 + 0.03 + 1e-9)
    expect(frames.at(-1)!.t).toBeLessThan(1.4)
  })

  it("moves left to right and only forwards in time", () => {
    for (let i = 1; i < frames.length; i++) {
      expect(frames[i].t).toBeGreaterThan(frames[i - 1].t)
      expect(frames[i].x).toBeGreaterThanOrEqual(frames[i - 1].x - 1e-9)
    }
  })
})
