/**
 * Films shown in "Our work". Addresses only, no agencies (Harry, 7 Dec 2026).
 * Web copies are clean (no logos or agent cards) and carry each film's own sound, evened out to -16 LUFS and faded
 * out where the clean copy ends (Harry, 10 Dec 2026). Runtimes are these web copies' lengths, so the label matches
 * what plays. Pointer previews stay muted; sound plays only in the full film after a click or tap.
 */
export type WorkFilm = { slug: string; title: string; runtime: string; src: string; poster: string }

const film = (slug: string, title: string, runtime: string, src = `/videos/films/${slug}.mp4`, poster = `/images/films/${slug}-poster.jpg`): WorkFilm => ({
  slug, title, runtime, src, poster,
})

export const WORK: WorkFilm[] = [
  film("72-waiheke-road", "72 Waiheke Road", "1:18"),
  film("bayleys-new-plymouth", "New Plymouth", "1:29"),
  film("22-wharf-road", "22 Wharf Road", "1:09"),
  film("40-tralee-terrace", "40 Tralee Terrace", "0:40"),
  film("11-pacific-parade", "11 Pacific Parade", "1:24", undefined, "/images/hero-film-poster.jpg"),
]

/** The vertical reel shown beside the films. */
export const WORK_REEL: WorkFilm = film("22-wharf-road-reel", "22 Wharf Road", "")
