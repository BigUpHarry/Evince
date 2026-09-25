import { describe, expect, it } from "vitest"
import {
  spawnLeaves, stepLeaf, isLeafGone, wipeProgress, wipeMask, leafCountFor, scaleFor,
  GUST_START_S, REVEAL_AT, GUST_MAX_S,
} from "@/lib/leaf-physics"

// Deterministic RNG so the physics is reproducible.
function mulberry32(seed: number) {
  let a = seed
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function simulate(width: number, height: number, seed: number, seconds: number) {
  const leaves = spawnLeaves(leafCountFor(width), width, height, mulberry32(seed))
  const scale = scaleFor(width)
  const dt = 1 / 60
  for (let t = dt; t <= seconds; t += dt) leaves.forEach((l) => stepLeaf(l, t, dt, scale))
  return leaves
}

describe("leaf physics", () => {
  it("uses the spec timings", () => {
    expect(GUST_START_S).toBe(2)
    expect(REVEAL_AT).toBe(0.45)
    expect(GUST_MAX_S).toBe(3)
  })

  it("spawns fewer leaves on small screens", () => {
    expect(leafCountFor(375)).toBe(40)
    expect(leafCountFor(1280)).toBe(70)
  })

  it("spawns every leaf off-screen beyond the top or right edge", () => {
    const leaves = spawnLeaves(70, 1280, 800, mulberry32(1))
    expect(leaves).toHaveLength(70)
    for (const l of leaves) expect(l.y < 0 || l.x > 1280).toBe(true)
  })

  it("blows leaves toward the bottom-left", () => {
    const start = spawnLeaves(70, 1280, 800, mulberry32(7))
    const end = simulate(1280, 800, 7, 1)
    const movedLeft = end.filter((l, i) => l.x < start[i].x).length
    const movedDown = end.filter((l, i) => l.y > start[i].y).length
    expect(movedLeft).toBe(70)
    expect(movedDown).toBe(70)
  })

  it.each([[375, 812], [1280, 800], [1920, 1080], [2560, 1440]])(
    "clears the screen within 2.6s at %ix%i",
    (w, h) => {
      for (const seed of [1, 7, 42]) {
        const leaves = simulate(w, h, seed, 2.6)
        expect(leaves.every((l) => isLeafGone(l, w, h))).toBe(true)
      }
    },
  )

  it("wipes the loader from 0.18s to 1.23s into the gust", () => {
    expect(wipeProgress(0)).toBe(0)
    expect(wipeProgress(0.18)).toBe(0)
    expect(wipeProgress(0.705)).toBeCloseTo(0.5, 2)
    expect(wipeProgress(1.23)).toBe(1)
  })

  it("builds a diagonal top-right to bottom-left mask", () => {
    expect(wipeMask(0)).toBe("linear-gradient(to bottom left, transparent -15%, #000 -1%)")
    expect(wipeMask(1)).toBe("linear-gradient(to bottom left, transparent 120%, #000 134%)")
  })
})
