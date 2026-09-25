/** Placeholder "photo": sky, sun, hills and a house silhouette. No real imagery (spec §5.3). */
export const PALETTES: [string, string, string, string][] = [
  ["#bfe3dc", "#39998e", "#2d7a71", "#f6f1e8"],
  ["#ffe6a8", "#e0a458", "#b97b3c", "#fff7e6"],
  ["#cfe0ee", "#6f93b3", "#4d6f8f", "#eef4f9"],
  ["#f3d3c4", "#c9876b", "#9c5d45", "#fbeee8"],
]

export function PlaceholderScene({
  palette,
  orientation = "landscape",
  className,
}: {
  palette: number
  orientation?: "landscape" | "portrait"
  className?: string
}) {
  const [sky, hill, hillDark, house] = PALETTES[palette % PALETTES.length]
  if (orientation === "portrait") {
    return (
      <svg viewBox="0 0 100 200" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
        <rect width="100" height="200" fill={sky} />
        <circle data-part="sun" cx="70" cy="50" r="14" fill="#fff" opacity=".8" />
        <path d="M0 130 Q30 105 60 125 T100 118 V200 H0z" fill={hill} />
        <path d="M0 160 Q40 140 100 155 V200 H0z" fill={hillDark} />
        <path d="M30 150 l20-16 20 16 v22 h-40z" fill={house} />
        <rect x="45" y="158" width="10" height="14" fill={hillDark} />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 240 100" preserveAspectRatio="xMidYMid slice" className={className} aria-hidden>
      <rect width="240" height="100" fill={sky} />
      <circle data-part="sun" cx="170" cy="30" r="12" fill="#fff" opacity=".8" />
      <path d="M0 70 Q50 45 100 62 T240 55 V100 H0z" fill={hill} />
      <path d="M0 85 Q80 68 160 80 T240 78 V100 H0z" fill={hillDark} />
      <path d="M82 72 l18-14 18 14 v16 h-36z" fill={house} />
      <rect x="95" y="78" width="9" height="10" fill={hillDark} />
    </svg>
  )
}
