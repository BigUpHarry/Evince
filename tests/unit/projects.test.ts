import { describe, expect, it } from "vitest"
import { PROJECTS, FEATURED_FILM_ID, getProject, SOCIAL_PHONE_VIDEO } from "@/lib/projects"

describe("projects", () => {
  it("keeps the three films, labels and Vimeo ids", () => {
    expect(PROJECTS.map((p) => [p.title, p.location, p.vimeoId])).toEqual([
      ["Modern Family Residence", "Mount Maunganui", "1211906415"],
      ["Boutique Hotel Experience", "New Plymouth", "1161372252"],
      ["Rural Lifestyle Estate", "Taranaki", "1167588372"],
    ])
  })
  it("has a local poster per film", () => {
    for (const p of PROJECTS) expect(p.poster).toBe(`/images/work/${p.id}.jpg`)
  })
  it("resolves the featured film", () => {
    expect(getProject(FEATURED_FILM_ID).title).toBe("Modern Family Residence")
    expect(() => getProject("nope")).toThrow()
  })
  it("has no social phone video until the owner supplies one", () => {
    expect(SOCIAL_PHONE_VIDEO).toBeNull()
  })
})
