export type BeforeAfterPair = {
  id: string
  label: string
  before: string
  after: string
  beforeFilter?: string
  placeholder?: boolean
}

/** Card 2 is a PLACEHOLDER until the owner supplies a before/after pair (spec §8). */
export const BEFORE_AFTER_PAIRS: [BeforeAfterPair, BeforeAfterPair] = [
  { id: "living-room", label: "Living room", before: "/images/before-staging.jpg", after: "/images/after-staging.jpg" },
  {
    id: "coming-soon",
    label: "New example coming soon",
    before: "/images/hero-property.jpg",
    after: "/images/hero-property.jpg",
    beforeFilter: "grayscale(1) brightness(.75) contrast(.9)",
    placeholder: true,
  },
]

export const clampPercent = (v: number) => Math.max(0, Math.min(100, v))

export const percentFromPointer = (clientX: number, left: number, width: number) =>
  clampPercent(((clientX - left) / width) * 100)

export function keyStep(percent: number, key: string): number | null {
  switch (key) {
    case "ArrowLeft": return clampPercent(percent - 5)
    case "ArrowRight": return clampPercent(percent + 5)
    case "Home": return 0
    case "End": return 100
    default: return null
  }
}

/** All values are percentages of the container (aspect = width / height). Cards are 16:10. */
export type StackGeometry = { cardWidth: number; backLeft: number; frontTop: number; aspect: number }

export const stackGeometry = (wide: boolean): StackGeometry =>
  wide
    ? { cardWidth: 68, backLeft: 32, frontTop: 28.5, aspect: 820 / 490 }
    : { cardWidth: 86, backLeft: 14, frontTop: 16, aspect: 1.5625 }

export const cardHeightPct = (g: StackGeometry) => g.cardWidth * 0.625 * g.aspect

export type CardRole = "front" | "back"

export function pose(role: CardRole, g: StackGeometry) {
  return role === "front"
    ? { left: "0%", top: `${g.frontTop}%`, z: 0, rotateY: 0, rotateX: 0 }
    : { left: `${g.backLeft}%`, top: "0%", z: -90, rotateY: 0, rotateX: 0 }
}

/** 3D depth pass: the rising card lifts toward the viewer, the other falls away. */
export function swapKeyframes(role: CardRole, g: StackGeometry) {
  const midLeft = `${g.backLeft / 2}%`
  const midTop = `${g.frontTop / 2}%`
  return role === "front"
    ? {
        left: [`${g.backLeft}%`, midLeft, "0%"],
        top: ["0%", midTop, `${g.frontTop}%`],
        z: [-90, 140, 0],
        rotateY: [0, 12, 0],
        rotateX: [0, 5, 0],
      }
    : {
        left: ["0%", midLeft, `${g.backLeft}%`],
        top: [`${g.frontTop}%`, midTop, "0%"],
        z: [0, -280, -90],
        rotateY: [0, -30, 0],
        rotateX: [0, 0, 0],
      }
}
