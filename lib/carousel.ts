export type Slot = "left" | "center" | "right"

export function slotFor(index: number, active: number, count: number): Slot {
  const offset = (index - active + count) % count
  if (offset === 0) return "center"
  return offset === 1 ? "right" : "left"
}

export const stepIndex = (active: number, dir: 1 | -1, count: number) => (active + dir + count) % count

/** Pill order mirrors the cards: [left, centre, right]. */
export const pillOrder = (active: number, count: number) => [
  stepIndex(active, -1, count),
  active,
  stepIndex(active, 1, count),
]
