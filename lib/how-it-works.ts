import { FILM_SETS } from "@/lib/photos-to-film"
import { WORK_REEL } from "@/lib/work"

/** "How it works" on Home: three real steps, each with a picture of the real thing (option A, Harry, 7 Dec 2026). */
const tralee = FILM_SETS["40-tralee-terrace"]

export const STEPS = [
  {
    title: "Send us the photos.",
    titleEm: "",
    body: "The listing photos you already have. No shoot, no visit.",
    art: { kind: "photos" as const, images: [tralee.photos[1], tralee.photos[4], tralee.photos[6]] },
  },
  {
    title: "We make the film",
    titleEm: "and check it.",
    body: "A person watches every film. Nothing in the home is changed.",
    art: { kind: "checked" as const, image: tralee.photos[2] },
  },
  {
    title: "You publish it.",
    titleEm: "",
    body: "A landscape film and a vertical reel, live in 48 hours.",
    art: { kind: "publish" as const, film: tralee.poster, reel: WORK_REEL.poster },
  },
]
