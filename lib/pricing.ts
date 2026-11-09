export type TierId = "listing-film" | "staged-film" | "campaign-pack"

export type Tier = {
  id: TierId
  name: string
  price: number
  recommended: boolean
  whoFor: string
  includes: string[]
}

/** Agent tiers, cheapest first. Prices include GST. */
export const TIERS: Tier[] = [
  {
    id: "listing-film",
    name: "Listing Film",
    price: 249,
    recommended: false,
    whoFor: "Any listing",
    includes: ["60 to 90 second film", "Vertical reel", "Your branding", "Captions", "Music", "1 revision round"],
  },
  {
    id: "staged-film",
    name: "Staged Film",
    price: 349,
    recommended: true,
    whoFor: "Listings with empty or dated rooms",
    includes: ["Everything in Listing Film", "Up to 4 empty rooms shown furnished"],
  },
  {
    id: "campaign-pack",
    name: "Campaign Pack",
    price: 549,
    recommended: false,
    whoFor: "Listings you want to promote hard",
    includes: [
      "Everything in Staged Film",
      "4 reels across the sale (Just Listed, Open Home, Price Update, Sold)",
      "3 short ad cuts",
      "Same day delivery",
    ],
  },
]

export const ADD_ONS_LINE = "Same day delivery +$99. Extra staged rooms $39 each."
export const OFFICE_PACK_LINE =
  "Office pack: 10 Listing Films for $1,990, prepaid. Any agent in your office can use them. Valid 6 months."
export const GST_LINE = "Prices include GST."

export const FROM_PRICE = Math.min(...TIERS.map((t) => t.price))

export function formatPrice(n: number): string {
  return `$${n.toLocaleString("en-NZ")}`
}

export function parseTier(value: string | null | undefined): TierId | null {
  return TIERS.find((t) => t.id === value)?.id ?? null
}

export function tierById(id: TierId): Tier {
  const tier = TIERS.find((t) => t.id === id)
  if (!tier) throw new Error(`Unknown tier: ${id}`)
  return tier
}
