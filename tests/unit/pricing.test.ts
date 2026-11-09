import { describe, expect, it } from "vitest"
import {
  TIERS,
  tierById,
  formatPrice,
  parseTier,
  FROM_PRICE,
  ADD_ONS_LINE,
  OFFICE_PACK_LINE,
  GST_LINE,
} from "@/lib/pricing"

describe("pricing", () => {
  it("lists the three agent tiers cheapest first, with Staged Film recommended", () => {
    expect(TIERS.map((t) => [t.id, t.name, t.price, t.recommended])).toEqual([
      ["listing-film", "Listing Film", 249, false],
      ["staged-film", "Staged Film", 349, true],
      ["campaign-pack", "Campaign Pack", 549, false],
    ])
  })
  it("says who each tier is for", () => {
    expect(TIERS.map((t) => t.whoFor)).toEqual([
      "Any listing",
      "Listings with empty or dated rooms",
      "Listings you want to promote hard",
    ])
  })
  it("lists what each tier includes", () => {
    expect(tierById("listing-film").includes).toEqual([
      "60 to 90 second film", "Vertical reel", "Your branding", "Captions", "Music", "1 revision round",
    ])
    expect(tierById("staged-film").includes).toEqual(["Everything in Listing Film", "Up to 4 empty rooms shown furnished"])
    expect(tierById("campaign-pack").includes).toEqual([
      "Everything in Staged Film",
      "4 reels across the sale (Just Listed, Open Home, Price Update, Sold)",
      "3 short ad cuts",
      "Same day delivery",
    ])
  })
  it("formats prices in NZ style", () => {
    expect(formatPrice(249)).toBe("$249")
    expect(formatPrice(1990)).toBe("$1,990")
    expect(FROM_PRICE).toBe(249)
  })
  it("reads a tier from a link and ignores anything else", () => {
    expect(parseTier("staged-film")).toBe("staged-film")
    expect(parseTier("bogus")).toBeNull()
    expect(parseTier(null)).toBeNull()
    expect(parseTier(undefined)).toBeNull()
    expect(parseTier("")).toBeNull()
  })
  it("has the add on, office pack and GST lines", () => {
    expect(ADD_ONS_LINE).toBe("Same day delivery +$99. Extra staged rooms $39 each.")
    expect(OFFICE_PACK_LINE).toBe(
      "Office pack: 10 Listing Films for $1,990, prepaid. Any agent in your office can use them. Valid 6 months.",
    )
    expect(GST_LINE).toBe("Prices include GST.")
  })
})
