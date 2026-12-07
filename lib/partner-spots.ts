/**
 * Founding partner spots on /photographers (Harry, 7 Dec 2026: five partners this summer, one taken).
 * Update TAKEN every time a partner signs on. The page must never show more spots left than are really open.
 * When all are taken, the spots block says so and the free film offer closes.
 */
export const PARTNER_SPOTS = { total: 5, taken: 1 } as const

export function spotsLeft({ total, taken }: { total: number; taken: number } = PARTNER_SPOTS) {
  return total - Math.min(Math.max(taken, 0), total)
}
