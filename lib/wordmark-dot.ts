/**
 * The bouncing dot on the footer's big "Evince". Glyph measurements are for DM Serif Display, in em, measured by
 * comparing "i" with the dotless "ı" (7 Dec 2026). y is up from the baseline.
 */
export const DOT = { cx: 0.1375, cy: 0.6275, size: 0.16 } as const
/** The font's descent: an inline span's box ends this far below the baseline. */
export const DESCENT = 0.335
export const E_TOP = 0.665
export const V_TOP = 0.485

export type DotFrame = { t: number; x: number; y: number; rotate: number; sx: number; sy: number; opacity: number }

/** Gravity in em per second squared: high enough that the bounces feel snappy at this size. */
const G = 22
/** How long a landing squash lasts, in seconds. */
const SQUASH = 0.03

/**
 * A ball's flight, sampled every frame: it drops onto the E, bounces onto the v, bounces onto the i, then settles
 * with one tiny bounce. No pauses: each landing leads straight into the next hop, and each hop is lower.
 * Positions are px offsets from the dot's resting place (x right, y down); eCenter/vCenter are px from that place.
 */
export function dotPath({ eCenter, vCenter, em, fps = 60 }: { eCenter: number; vCenter: number; em: number; fps?: number }): DotFrame[] {
  const r = (DOT.size / 2) * em
  const g = G * em
  // Heights of the landing spots, as y offsets from the resting place (down is +).
  const onE = (DOT.cy - E_TOP) * em - r
  const onV = (DOT.cy - V_TOP) * em - r
  type Hop = { x0: number; y0: number; x1: number; y1: number; apex: number }
  const hops: Hop[] = [
    { x0: eCenter - 0.35 * em, y0: onE - 0.95 * em, x1: eCenter, y1: onE, apex: onE - 0.95 * em }, // the drop
    { x0: eCenter, y0: onE, x1: vCenter, y1: onV, apex: onE - 0.34 * em },
    { x0: vCenter, y0: onV, x1: 0, y1: 0, apex: -0.24 * em },
    { x0: 0, y0: 0, x1: 0, y1: 0, apex: -0.025 * em }, // one tiny settle, no big recoil
  ]

  const frames: DotFrame[] = []
  const dt = 1 / fps
  let t = 0
  let rolled = 0
  hops.forEach((h, i) => {
    // Rise from y0 up to the apex, then fall to y1 (screen y: up is negative).
    const up = Math.max(0, h.y0 - h.apex)
    const down = h.y1 - h.apex
    const tUp = Math.sqrt((2 * up) / g)
    const tDown = Math.sqrt((2 * down) / g)
    const T = tUp + tDown
    const vy0 = -g * tUp
    for (let s = 0; s < T; s += dt) {
      const k = s / T
      const x = h.x0 + (h.x1 - h.x0) * k
      const y = h.y0 + vy0 * s + 0.5 * g * s * s
      frames.push({ t: t + s, x, y, rotate: ((rolled + (x - h.x0)) / (2 * Math.PI * r)) * 360, sx: 1, sy: 1, opacity: i === 0 && s < 0.08 ? s / 0.08 : 1 })
    }
    rolled += h.x1 - h.x0
    t += T
    // A short squash on landing, which flows straight into the next hop.
    const squash = Math.min(1, (down / em) * 2.4) * (i >= 2 ? 0.16 : 0.24)
    frames.push({ t, x: h.x1, y: h.y1, rotate: (rolled / (2 * Math.PI * r)) * 360, sx: 1 + squash, sy: 1 - squash, opacity: 1 })
    t += SQUASH
  })
  frames.push({ t, x: 0, y: 0, rotate: (rolled / (2 * Math.PI * r)) * 360, sx: 1, sy: 1, opacity: 1 })
  return frames
}
