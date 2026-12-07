/**
 * What an agent can order on /agents, without prices (Harry: no pricing on the site for now).
 * The internal price list stays in lib/pricing.ts for Harry's order emails.
 */
export type OrderChoiceId = "listing-film" | "staged-film" | "campaign-pack" | "office-pack"

export type FilmChoice = {
  id: Exclude<OrderChoiceId, "office-pack">
  name: string
  nameEm: string
  situation: string
  situationLine: string
  fits: string
  recommended: boolean
  includes: string[]
  /** "Everything in …" line shown first, if this film builds on another. */
  builds?: string
  media: { kind: "film"; src: string; poster: string } | { kind: "staged"; image: string }
}

export const FILM_CHOICES: FilmChoice[] = [
  {
    id: "listing-film",
    name: "Listing",
    nameEm: "Film",
    situation: "Any listing",
    situationLine: "Good photos, rooms already furnished",
    fits: "For any listing",
    recommended: false,
    includes: ["A 60 to 90 second landscape film", "A vertical reel for Instagram and TikTok", "Your branding and captions", "Music, picked for the home", "One revision round"],
    media: { kind: "film", src: "/videos/films/72-waiheke-road.mp4", poster: "/images/films/72-waiheke-road-poster.jpg" },
  },
  {
    id: "staged-film",
    name: "Staged",
    nameEm: "Film",
    situation: "Empty or dated rooms",
    situationLine: "Buyers need help seeing it lived in",
    fits: "For empty or dated rooms",
    recommended: true,
    builds: "Everything in Listing Film",
    includes: ["Up to 4 empty rooms shown furnished", "Each staged room labelled \"Virtually staged\" while it's on screen", "Nothing else in the home is changed"],
    media: { kind: "staged", image: "/images/after-staging.jpg" },
  },
  {
    id: "campaign-pack",
    name: "Campaign",
    nameEm: "Pack",
    situation: "One to promote hard",
    situationLine: "You want content for the whole sale",
    fits: "For a listing you want to promote hard",
    recommended: false,
    builds: "Everything in Staged Film",
    includes: ["4 reels across the sale: Just Listed, Open Home, Price Update, Sold", "3 short ad cuts", "Same day delivery"],
    media: { kind: "film", src: "/videos/films/bayleys-new-plymouth.mp4", poster: "/images/films/bayleys-new-plymouth-poster.jpg" },
  },
]

export const ORDER_CHOICE_NAMES: Record<OrderChoiceId, string> = {
  "listing-film": "Listing Film",
  "staged-film": "Staged Film",
  "campaign-pack": "Campaign Pack",
  "office-pack": "Office pack (10 Listing Films)",
}

export function parseOrderChoice(value: string | null | undefined): OrderChoiceId | null {
  return value && value in ORDER_CHOICE_NAMES ? (value as OrderChoiceId) : null
}

/** The address that takes an agent to the order form with their choice remembered. */
export function orderHref(choice?: OrderChoiceId | null, extraRooms = false): string {
  const q = new URLSearchParams()
  if (choice) q.set("tier", choice)
  if (extraRooms) q.set("extra", "rooms")
  const s = q.toString()
  return `/agents${s ? `?${s}` : ""}#order`
}
