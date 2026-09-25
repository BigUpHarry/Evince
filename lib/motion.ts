export type Bezier = [number, number, number, number]

/** Entrances and reveals. */
export const EASE_OUT: Bezier = [0.22, 1, 0.36, 1]
/** Swaps, turns, rotations. */
export const EASE_IN_OUT: Bezier = [0.65, 0, 0.35, 1]
/** The social phone's glide into its column. */
export const EASE_GLIDE: Bezier = [0.45, 0.05, 0.25, 1]

/** Fixed header height used when scrolling to anchors. */
export const HEADER_OFFSET = 88

export const clamp01 = (x: number) => Math.max(0, Math.min(1, x))

/** Maps p within [start, end] to 0..1 (clamped). */
export const segment = (p: number, start: number, end: number) =>
  clamp01((p - start) / (end - start))

export const lerp = (a: number, b: number, t: number) => a + (b - a) * t

export const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

export const easeInOutCubic = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2

/** Springy overshoot used for "pop" moments. */
export const easeOutBack = (t: number, overshoot = 1.9) => {
  if (t <= 0) return 0
  const c3 = overshoot + 1
  return 1 + c3 * Math.pow(t - 1, 3) + overshoot * Math.pow(t - 1, 2)
}
