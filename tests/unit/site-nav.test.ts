import { describe, expect, it } from "vitest"
import { NAV_LINKS, QUOTE_HREF, QUOTE_LABEL, LEGAL_LINKS, CONTACT } from "@/lib/site-nav"

describe("site nav config", () => {
  it("has the four nav links in order", () => {
    expect(NAV_LINKS.map((l) => [l.label, l.href])).toEqual([
      ["How It Works", "/#how"],
      ["What You Get", "/#what-you-get"],
      ["Recent Work", "/recent-work"],
      ["About Us", "/about"],
    ])
  })
  it("anchors know their section ids", () => {
    expect(NAV_LINKS[0].sectionId).toBe("how")
    expect(NAV_LINKS[1].sectionId).toBe("what-you-get")
  })
  it("uses the single CTA wording and route", () => {
    expect(QUOTE_LABEL).toBe("Get a Quote")
    expect(QUOTE_HREF).toBe("/get-a-quote")
  })
  it("links the legal pages", () => {
    expect(LEGAL_LINKS).toEqual([
      { label: "Terms & Conditions", href: "/terms" },
      { label: "Privacy Policy", href: "/privacy" },
    ])
  })
  it("has a contact email", () => {
    expect(CONTACT.email).toBe("evince.help@gmail.com")
  })
})
