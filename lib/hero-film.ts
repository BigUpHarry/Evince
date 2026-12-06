/** The hero's background film: 32s of 11 Pacific Parade, Waiheke (bedrooms onward, no logos or agent), muted. */
export const HERO_FILM = {
  src: "/videos/hero-film.mp4",
  poster: "/images/hero-film-poster.jpg",
} as const

const SLOW = ["slow-2g", "2g", "3g"]

/** Reduced motion, Save-Data and slow connections get the still frame instead of the film. */
export function shouldPlayHeroFilm({
  reducedMotion,
  saveData = false,
  effectiveType,
}: {
  reducedMotion: boolean
  saveData?: boolean
  effectiveType?: string
}) {
  if (reducedMotion || saveData) return false
  return !(effectiveType && SLOW.includes(effectiveType))
}
