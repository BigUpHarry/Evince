import { clamp01, easeInOutCubic, easeOutBack, easeOutCubic, lerp, segment } from "./motion"

/** Fixed coordinate space of the scene; the component scales it to fit. */
export const STAGE = { width: 540, height: 440 }
export const ROW_X = [22, 150, 278, 406]
export const ROW_Y = 150
/** Progress windows for each step (mobile loops play one window). */
export const STEP_RANGES: [number, number][] = [[0.02, 0.24], [0.27, 0.66], [0.68, 1]]
export const VIEWS_TARGET = 12480

export const activeStep = (p: number) => (p < 0.25 ? 0 : p < 0.67 ? 1 : 2)

export type TileState = { x: number; y: number; rotate: number; scale: number; opacity: number; magic: number }

export const wandProgress = (p: number) => segment(p, 0.36, 0.56)

export const wandTip = (u: number) => ({ x: lerp(-30, 570, u), y: 112 - 44 * Math.sin(Math.PI * u) })

/** Tiles 0-3 are photos, tile 4 is the floor plan. */
export function tileState(i: number, p: number, t: number): TileState {
  // Step 1: quick springy fly-in to a fanned stack.
  const a = easeOutBack(segment(p, 0.02 + i * 0.015, 0.12 + i * 0.015))
  const sx = -420, sy = -40 + i * 90, sr = -30 + i * 14
  const fx = 210 + (i - 2) * 16, fy = 120 + (i - 2) * 6, fr = (i - 2) * 6 + Math.sin(t / 900 + i) * 1.2
  const visible = a > 0 ? 1 : 0

  if (i === 4) {
    const dz = easeOutCubic(segment(p, 0.28, 0.36))
    return {
      x: lerp(sx, fx, a) + dz * 20,
      y: lerp(sy, fy, a) - dz * 30,
      rotate: lerp(sr, fr, a),
      scale: 1 - dz * 0.6,
      opacity: visible * (1 - dz),
      magic: 0,
    }
  }

  // Step 2: spread into a row, get touched by the wand, then merge into one film.
  const r = easeInOutCubic(segment(p, 0.27 + i * 0.01, 0.35 + i * 0.01))
  const centre = (ROW_X[i] + 60 + 30) / 600
  const magic = segment(wandProgress(p), centre - 0.03, centre + 0.05)
  const g = easeInOutCubic(segment(p, 0.58, 0.65))
  const scale = lerp(1, 2.6, g)
  const x = lerp(lerp(lerp(sx, fx, a), ROW_X[i], r), 270 - 60, g) + (1 - scale) * 60
  const y = lerp(lerp(lerp(sy, fy, a), ROW_Y, r), 145 - 40, g) + (1 - scale) * 40
  return {
    x, y,
    rotate: lerp(lerp(sr, fr, a), 0, r),
    scale,
    opacity: visible * (1 - segment(p, 0.61, 0.65)),
    magic,
  }
}

export function wandState(p: number, t: number) {
  const u = wandProgress(p)
  return {
    ...wandTip(u),
    u,
    rotate: -28 + 10 * Math.sin(t / 220),
    opacity: segment(p, 0.33, 0.37) * (1 - segment(p, 0.56, 0.6)),
  }
}

export function filmState(p: number) {
  const v = easeOutCubic(segment(p, 0.6, 0.66))
  const w3 = easeInOutCubic(segment(p, 0.68, 0.8))
  return {
    opacity: v,
    x: lerp(lerp(160, 90, v), 14, w3),
    y: lerp(lerp(85, 40, v), 84, w3),
    width: lerp(lerp(220, 360, v), 300, w3),
    height: lerp(lerp(120, 210, v), 170, w3),
    flash: (1 - segment(p, 0.6, 0.66)) * v,
    ready: segment(p, 0.64, 0.67) * (1 - w3),
    play: clamp01(easeOutBack(segment(p, 0.64, 0.68))),
  }
}

export function chipsState(p: number) {
  return {
    received: clamp01(easeOutBack(segment(p, 0.15, 0.2)) * (1 - segment(p, 0.26, 0.3))),
    magic: clamp01(easeOutBack(segment(p, 0.35, 0.39)) * (1 - segment(p, 0.56, 0.6))),
  }
}

export function publishState(p: number) {
  return {
    chrome: easeInOutCubic(segment(p, 0.68, 0.8)),
    lines: easeOutCubic(segment(p, 0.76, 0.82)),
    phone: easeOutBack(segment(p, 0.74, 0.86)),
    hearts: segment(p, 0.84, 0.9),
    views: Math.round(VIEWS_TARGET * easeOutCubic(segment(p, 0.84, 0.98))),
    viewsPop: easeOutBack(segment(p, 0.84, 0.9)),
    live: easeOutBack(segment(p, 0.9, 0.96)),
    sparkles: segment(p, 0.9, 0.95),
  }
}
