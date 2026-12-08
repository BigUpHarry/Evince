/**
 * PLACEHOLDER mark: swap the two paths for the real logo SVG when supplied (spec §8).
 * The loader animates these same two shapes (ring + mark), so keep that structure.
 */
export const LOGO_RING = { cx: 20, cy: 20, r: 17 }
export const LOGO_MARK_PATH = "M26 13H15v14h11M15 20h9"

export function LogoMark({ size = 28, className }: { size?: number; className?: string }) {
  return (
    <svg width={`${size / 16}rem`} height={`${size / 16}rem`} viewBox="0 0 40 40" className={className} aria-hidden>
      <circle {...LOGO_RING} fill="none" stroke="var(--primary)" strokeWidth={3} />
      <path d={LOGO_MARK_PATH} fill="none" stroke="var(--ink)" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
