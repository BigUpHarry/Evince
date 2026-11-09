import { afterEach, describe, expect, it, vi } from "vitest"
import {
  normaliseLink,
  isEmailOrPhone,
  agentOrderSchema,
  partnerRequestSchema,
  AGENT_ORDER_DEFAULTS,
  PARTNER_REQUEST_DEFAULTS,
} from "@/lib/forms/lead-schemas"
import { buildLeadPayload, submitLead, LEAD_ERROR } from "@/lib/forms/submit-lead"

const agent = {
  ...AGENT_ORDER_DEFAULTS,
  name: "Jane Agent",
  contact: "027 505 7536",
  listingLink: "trademe.co.nz/a/123",
  tier: "staged-film",
}
const partner = {
  ...PARTNER_REQUEST_DEFAULTS,
  name: "Sam",
  contact: "sam@lens.co.nz",
  businessName: "Lens Co",
  galleryLink: "lens.co.nz/g/1",
}

describe("contact field", () => {
  it("accepts common NZ phone shapes and emails", () => {
    for (const ok of ["027 505 7536", "+64 27 505 7536", "(09) 123 4567", "021-123-4567", "jane@agency.co.nz"]) {
      expect(isEmailOrPhone(ok), ok).toBe(true)
    }
  })
  it("rejects things that are neither", () => {
    for (const bad of ["hello", "12345", "", "   "]) expect(isEmailOrPhone(bad), bad).toBe(false)
  })
})

describe("links", () => {
  it("adds https to links pasted without a scheme", () => {
    expect(normaliseLink(" www.dropbox.com/sh/abc ")).toBe("https://www.dropbox.com/sh/abc")
    expect(normaliseLink("realestate.co.nz/123")).toBe("https://realestate.co.nz/123")
    expect(normaliseLink("http://x.co.nz")).toBe("http://x.co.nz")
    expect(normaliseLink("HTTPS://x.co.nz")).toBe("HTTPS://x.co.nz")
  })
})

describe("agent order schema", () => {
  it("accepts a real order and normalises the link", () => {
    expect(agentOrderSchema.parse(agent).listingLink).toBe("https://trademe.co.nz/a/123")
  })
  it("rejects a link that isn't one", () => {
    expect(agentOrderSchema.safeParse({ ...agent, listingLink: "not a link" }).success).toBe(false)
  })
  it("gives the agreed messages for an empty form", () => {
    const r = agentOrderSchema.safeParse(AGENT_ORDER_DEFAULTS)
    expect(r.success).toBe(false)
    const messages = r.success ? [] : r.error.issues.map((i) => i.message)
    expect(messages).toEqual(
      expect.arrayContaining(["Enter your name", "Enter a phone number or email", "Paste the listing or gallery link"]),
    )
  })
})

describe("partner request schema", () => {
  it("needs a business name", () => {
    expect(partnerRequestSchema.safeParse({ ...partner, businessName: "" }).success).toBe(false)
  })
  it("gives the agreed messages for an empty form", () => {
    const r = partnerRequestSchema.safeParse(PARTNER_REQUEST_DEFAULTS)
    const messages = r.success ? [] : r.error.issues.map((i) => i.message)
    expect(messages).toEqual(
      expect.arrayContaining([
        "Enter your name",
        "Enter a phone number or email",
        "Enter your business name",
        "Paste a link to a recent gallery",
      ]),
    )
  })
})

describe("payloads", () => {
  it("labels an agent order for Harry's inbox", () => {
    expect(buildLeadPayload("agent-order", agentOrderSchema.parse(agent), "KEY")).toMatchObject({
      access_key: "KEY",
      subject: "New film order: Jane Agent",
      from_name: "Jane Agent",
      Name: "Jane Agent",
      "Phone or email": "027 505 7536",
      "Listing link": "https://trademe.co.nz/a/123",
      Tier: "Staged Film ($349)",
    })
  })
  it("says when no tier was picked", () => {
    expect(buildLeadPayload("agent-order", agentOrderSchema.parse({ ...agent, tier: "" }), "KEY").Tier).toBe("Not chosen")
  })
  it("labels a partner request", () => {
    expect(buildLeadPayload("partner-request", partnerRequestSchema.parse(partner), "KEY")).toMatchObject({
      subject: "New partner request: Lens Co",
      Name: "Sam",
      Business: "Lens Co",
      "Email or phone": "sam@lens.co.nz",
      "Gallery link": "https://lens.co.nz/g/1",
    })
  })
})

describe("submitLead", () => {
  afterEach(() => {
    vi.unstubAllGlobals()
    vi.unstubAllEnvs()
  })

  it("has an error that gives Harry's phone and the email", () => {
    expect(LEAD_ERROR).toBe(
      "We couldn't send that just now. Please call Harry on 027 505 7536 or email evince.help@gmail.com.",
    )
  })
  it("quietly drops bot submissions", async () => {
    const fetchSpy = vi.fn()
    vi.stubGlobal("fetch", fetchSpy)
    vi.stubEnv("NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY", "KEY")
    await expect(submitLead("agent-order", { ...agent, botcheck: "x" })).resolves.toEqual({ success: true })
    expect(fetchSpy).not.toHaveBeenCalled()
  })
  it("fails with the contact message when the key is missing", async () => {
    vi.stubEnv("NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY", "")
    vi.spyOn(console, "error").mockImplementation(() => {})
    await expect(submitLead("agent-order", agent)).resolves.toEqual({ success: false, error: LEAD_ERROR })
  })
  it("fails with the contact message when the network fails", async () => {
    vi.stubEnv("NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY", "KEY")
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("offline")))
    vi.spyOn(console, "error").mockImplementation(() => {})
    await expect(submitLead("partner-request", partner)).resolves.toEqual({ success: false, error: LEAD_ERROR })
  })
  it("posts to Web3Forms and succeeds", async () => {
    vi.stubEnv("NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY", "KEY")
    const fetchSpy = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ success: true }) })
    vi.stubGlobal("fetch", fetchSpy)
    await expect(submitLead("agent-order", agent)).resolves.toEqual({ success: true })
    expect(fetchSpy.mock.calls[0][0]).toBe("https://api.web3forms.com/submit")
    expect(JSON.parse(fetchSpy.mock.calls[0][1].body).subject).toBe("New film order: Jane Agent")
  })
})
