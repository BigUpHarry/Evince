/**
 * The "photos to film" section on Home. Harry picked 40 Tralee Terrace on 7 Dec 2026 and may swap it:
 * change PHOTOS_TO_FILM_ID to any key below. Each film's eight stills are frames from the film, standing in
 * for the listing photos until the real photo set is supplied.
 */
export type FilmSet = { name: string; src: string; poster: string; photos: string[] }

const set = (slug: string, name: string): FilmSet => ({
  name,
  src: `/videos/films/${slug}.mp4`,
  poster: `/images/films/${slug}-poster.jpg`,
  photos: Array.from({ length: 8 }, (_, i) => `/images/films/${slug}/still-${i + 1}.jpg`),
})

export const FILM_SETS = {
  "40-tralee-terrace": set("40-tralee-terrace", "40 Tralee Terrace"),
  "bayleys-new-plymouth": set("bayleys-new-plymouth", "Bayleys New Plymouth"),
  "72-waiheke-road": set("72-waiheke-road", "72 Waiheke Road"),
  "22-wharf-road": set("22-wharf-road", "22 Wharf Road"),
} satisfies Record<string, FilmSet>

export const PHOTOS_TO_FILM_ID: keyof typeof FILM_SETS = "40-tralee-terrace"

/** Where each photo starts, as fractions of the stage (x, y) and a tilt in degrees. */
export const SCATTER: ReadonlyArray<readonly [number, number, number]> = [
  [-0.34, -0.12, -6], [-0.12, -0.2, 4], [0.12, -0.16, -3], [0.34, -0.1, 5],
  [-0.36, 0.16, 3], [-0.12, 0.22, -4], [0.13, 0.2, 6], [0.35, 0.15, -5],
]

const clamp01 = (x: number) => Math.max(0, Math.min(1, x))
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3)

/** Scroll progress (0–1) to the two phases: photos gathering, then the film revealing. */
export function photosToFilmPhase(progress: number) {
  return {
    gather: easeOutCubic(clamp01(progress / 0.6)),
    reveal: clamp01((progress - 0.5) / 0.3),
  }
}
