import { describe, expect, it } from "vitest"
import { NAV_LINKS, LEGAL_LINKS, CONTACT, navCtaFor, pathOf } from "@/lib/site-nav"

describe("site nav config", () => {
  it("has the four nav links in order", () => {
    expect(NAV_LINKS.map((l) => [l.label, l.href])).toEqual([
      ["For Agents", "/agents"],
      ["For Photographers", "/photographers"],
      ["About", "/about"],
      ["Contact", "/contact"],
    ])
  })
  it("links the legal pages", () => {
    expect(LEGAL_LINKS).toEqual([
      { label: "Terms", href: "/terms" },
      { label: "Privacy", href: "/privacy" },
    ])
  })
  it("has the agreed contact details", () => {
    expect(CONTACT).toMatchObject({
      email: "evince.help@gmail.com",
      phone: "027 505 7536",
      phoneHref: "tel:+64275057536",
      replyLine: "We reply within 2 hours during business hours.",
      hours: "8am to 6pm, Monday to Friday",
    })
  })
  it("gives each funnel page its own CTA", () => {
    expect(navCtaFor("/agents")).toEqual({ label: "Get my first film", href: "/agents#order", sectionId: "order" })
    expect(navCtaFor("/photographers")).toEqual({ label: "Get my free film", href: "/photographers#order", sectionId: "order" })
  })
  it("sends every other page to the two doors", () => {
    for (const p of ["/", "/about", "/contact", "/terms"]) {
      expect(navCtaFor(p)).toEqual({ label: "Pick your path", href: "/#doors", sectionId: "doors" })
    }
  })
  it("takes the path part of an href", () => {
    expect(pathOf("/#doors")).toBe("/")
    expect(pathOf("/agents?tier=staged-film#order")).toBe("/agents")
    expect(pathOf("/about")).toBe("/about")
  })
})
