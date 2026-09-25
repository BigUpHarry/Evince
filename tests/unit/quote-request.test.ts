import { describe, expect, it } from "vitest"
import { quoteRequestSchema, QUOTE_REQUEST_DEFAULT_VALUES } from "@/lib/quote-request-schema"
import nextConfig from "@/next.config.mjs"

const valid = {
  ...QUOTE_REQUEST_DEFAULT_VALUES,
  fullName: "Jane Agent",
  email: "jane@example.com",
  phone: "0211234567",
  address: "Mount Maunganui",
  listingType: "residential",
  serviceInterest: "single-listing",
  timeline: "flexible",
}

describe("quote request", () => {
  it("accepts a valid request", () => {
    expect(quoteRequestSchema.safeParse(valid).success).toBe(true)
  })
  it("rejects a bad email", () => {
    expect(quoteRequestSchema.safeParse({ ...valid, email: "nope" }).success).toBe(false)
  })
  it("permanently redirects the old route", async () => {
    const redirects = await (nextConfig.redirects as () => Promise<Array<any>>)()
    expect(redirects).toContainEqual({
      source: "/request-a-job",
      destination: "/get-a-quote",
      permanent: true,
    })
  })
})
