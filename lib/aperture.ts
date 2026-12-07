import { easeInOutCubic, segment } from "./motion"

/** The loader holds for 2s, then the logo's ring opens like a camera aperture to reveal the page. */
export const APERTURE_START_S = 2
/** Time for the logo to fade before the hole starts opening. */
export const APERTURE_DELAY_S = 0.2
export const APERTURE_DURATION_S = 1
/** The hero's entrance starts when the aperture is this far open. */
export const REVEAL_AT = 0.45

export const apertureProgress = (t: number) =>
  easeInOutCubic(segment(t, APERTURE_DELAY_S, APERTURE_DELAY_S + APERTURE_DURATION_S))

/** Distance from (x, y) to the farthest corner of a width × height viewport. */
export const farthestCorner = (x: number, y: number, width: number, height: number) =>
  Math.hypot(Math.max(x, width - x), Math.max(y, height - y))

/** Hole radius in px; a couple of px past the corner so no cream edge is left. */
export const apertureRadius = (progress: number, maxRadius: number) =>
  progress <= 0 ? 0 : Math.round(progress * (maxRadius + 2) * 100) / 100

export const apertureMask = (radius: number, x: number, y: number) =>
  `radial-gradient(circle at ${x}px ${y}px, transparent ${radius}px, #000 ${radius + 1}px)`
