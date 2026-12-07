import { describe, expect, it } from "vitest"
import { FILM_CHOICES, orderHref, parseOrderChoice } from "@/lib/agent-films"
import { buildLeadPayload } from "@/lib/forms/submit-lead"
import { AGENT_ORDER_DEFAULTS, agentOrderSchema } from "@/lib/forms/lead-schemas"

describe("agent film choices", () => {
  it("offers the three films in order, with only Staged Film recommended", () => {
    expect(FILM_CHOICES.map((f) => [f.id, f.recommended])).toEqual([
      ["listing-film", false],
      ["staged-film", true],
      ["campaign-pack", false],
    ])
  })

  it("never shows a price, says free, or says most popular", () => {
    const text = JSON.stringify(FILM_CHOICES)
    expect(text).not.toMatch(/\$\d|\bfree\b|most popular|GST/i)
  })

  it("builds the order link with the choice and extra rooms", () => {
    expect(orderHref()).toBe("/agents#order")
    expect(orderHref("staged-film")).toBe("/agents?tier=staged-film#order")
    expect(orderHref("staged-film", true)).toBe("/agents?tier=staged-film&extra=rooms#order")
    expect(orderHref("office-pack")).toBe("/agents?tier=office-pack#order")
  })

  it("reads only known choices from the address", () => {
    expect(parseOrderChoice("office-pack")).toBe("office-pack")
    expect(parseOrderChoice("gold")).toBeNull()
    expect(parseOrderChoice(null)).toBeNull()
  })

  it("tells Harry about an office pack or extra rooms in the order email", () => {
    const base = { ...AGENT_ORDER_DEFAULTS, name: "Jane", contact: "027 505 7536", listingLink: "trademe.co.nz/a/1" }
    expect(buildLeadPayload("agent-order", agentOrderSchema.parse({ ...base, tier: "office-pack" }), "K").Tier).toBe("Office pack (10 Listing Films)")
    expect(buildLeadPayload("agent-order", agentOrderSchema.parse({ ...base, tier: "staged-film", extras: "rooms" }), "K").Extras).toBe("Extra staged rooms")
    expect(buildLeadPayload("agent-order", agentOrderSchema.parse(base), "K").Extras).toBe("None")
  })
})
