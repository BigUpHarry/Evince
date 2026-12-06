import { FILM_SETS } from "@/lib/photos-to-film"

/** The two doors in "Pick your path". Photographers come first. Agent copy never says "free" or shows a price. */
export type Door = {
  id: "photographers" | "agents"
  title: string
  titleEm: string
  points: string[]
  link: { label: string; href: string }
  film: { src: string; poster: string; name: string }
}

const film = (key: keyof typeof FILM_SETS) => ({ src: FILM_SETS[key].src, poster: FILM_SETS[key].poster, name: FILM_SETS[key].name })

export const DOORS: Door[] = [
  {
    id: "photographers",
    title: "Add video to every shoot.",
    titleEm: "Without filming it.",
    points: ["Films in your branding, to sell to your agents", "Your first film is on us, from a recent shoot", "We never contact your agents"],
    link: { label: "Become a partner", href: "/photographers" },
    film: film("72-waiheke-road"),
  },
  {
    id: "agents",
    title: "A film for every listing",
    titleEm: "that doesn't get one.",
    points: ["A landscape film and a vertical reel", "From your listing photos, live in 48 hours", "A person checks every film"],
    link: { label: "See films for agents", href: "/agents" },
    film: film("bayleys-new-plymouth"),
  },
]
