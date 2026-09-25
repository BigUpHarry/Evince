import { easeInOutCubic, segment } from "./motion"

/** Front/back colour pairs from the Evince palette. */
export const LEAF_COLORS: ReadonlyArray<readonly [string, string]> = [
  ["#39998e", "#2d7a71"],
  ["#2d7a71", "#1f5f58"],
  ["#7fbfb5", "#5fa79c"],
  ["#ffdc7c", "#e8b94f"],
  ["#e8b04a", "#c98f2c"],
  ["#a8d5cd", "#86bdb3"],
]

const WIND = { x: -1150, y: 560, drag: 2.6, gravity: 260 }
/** The prototype was tuned on a 900px-wide stage; forces scale with viewport width. */
export const BASE_WIDTH = 900
export const GUST_START_S = 2
export const REVEAL_AT = 0.45
export const GUST_MAX_S = 3
const WIPE_START_S = 0.18
const WIPE_DURATION_S = 1.05

export type Leaf = {
  x: number; y: number; vx: number; vy: number
  rot: number; spin: number; flip: number; flipSpeed: number
  size: number; color: number; delay: number; seed: number; flutter: number; curl: number
}

export const scaleFor = (width: number) => Math.max(0.8, Math.min(1.6, width / BASE_WIDTH))

export const leafCountFor = (width: number) => (width < 768 ? 40 : 70)

export function spawnLeaves(count: number, width: number, height: number, rng: () => number = Math.random): Leaf[] {
  const r = (a: number, b: number) => a + rng() * (b - a)
  const scale = scaleFor(width)
  return Array.from({ length: count }, () => {
    const onTop = rng() < 0.55
    const x = onTop ? r(width * 0.25, width + 120) : width + r(30, 220)
    const y = onTop ? -r(30, 220) : r(-120, height * 0.75)
    // Leaves nearest the top-right corner launch first.
    const dist = width - x + y
    return {
      x, y,
      vx: r(-500, -300) * scale,
      vy: r(100, 250) * scale,
      rot: r(0, Math.PI * 2),
      spin: r(-7, 7),
      flip: r(0, Math.PI * 2),
      flipSpeed: r(6, 14),
      size: r(9, 20) * scale,
      color: Math.floor(rng() * LEAF_COLORS.length),
      delay: Math.max(0, dist / 1400) + r(0, 0.25),
      seed: r(0, 100),
      flutter: r(40, 140) * scale,
      curl: r(-0.35, 0.35),
    }
  })
}

const gustFactor = (t: number) => 1 + 0.35 * Math.sin(t * 3.1) + 0.2 * Math.sin(t * 7.3)

/** Advances one leaf by dt seconds at gust time t (mutates). */
export function stepLeaf(leaf: Leaf, t: number, dt: number, scale: number) {
  if (t < leaf.delay) return
  const g = gustFactor(t)
  const k = WIND.drag * dt
  leaf.vx += (WIND.x * g * scale - leaf.vx) * k
  leaf.vy += (WIND.y * g * scale - leaf.vy) * k + WIND.gravity * scale * dt
  const flutter = Math.sin(t * 9 + leaf.seed) * leaf.flutter
  leaf.x += (leaf.vx + flutter * 0.55) * dt
  leaf.y += (leaf.vy + flutter) * dt
  leaf.rot += (leaf.spin + Math.sin(t * 5 + leaf.seed) * 3) * dt
  leaf.flip += leaf.flipSpeed * dt
}

/** A leaf is gone once it has left through the left or bottom edge. */
export const isLeafGone = (leaf: Leaf, _width: number, height: number) =>
  leaf.x < -80 || leaf.y > height + 80

export const wipeProgress = (t: number) =>
  easeInOutCubic(segment(t, WIPE_START_S, WIPE_START_S + WIPE_DURATION_S))

export function wipeMask(progress: number) {
  const f = Math.round((-15 + progress * 135) * 100) / 100
  return `linear-gradient(to bottom left, transparent ${f}%, #000 ${f + 14}%)`
}
