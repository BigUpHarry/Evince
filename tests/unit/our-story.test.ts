import { describe, expect, it } from "vitest"
import { STORY, plainText, pieces, isSpace, wordCount } from "@/lib/our-story"

describe("our story copy", () => {
  it("keeps the three paragraphs verbatim", () => {
    expect(STORY.map(plainText)).toEqual([
      "Real estate listings often rely on static images or traditional walkthrough videos. While these show the layout, they rarely capture the feeling of a property or help buyers imagine themselves living there.",
      "Evince was created to bridge that gap. By transforming listing photos into cinematic property films, we help agents present homes with more atmosphere and emotional impact, without requiring a full video shoot.",
      "The result is marketing that feels more premium, more memorable, and more engaging for buyers browsing online.",
    ])
  })
  it("highlights the four key phrases", () => {
    const marked = STORY.flat().filter((t) => t.mark).map((t) => [t.text, t.mark])
    expect(marked).toEqual([
      ["capture the feeling", "teal"],
      ["cinematic property films", "butter"],
      ["emotional impact", "teal"],
      ["more premium, more memorable", "butter"],
    ])
  })
  it("splits text into words and preserved spaces", () => {
    expect(pieces("a big  house")).toEqual(["a", " ", "big", "  ", "house"])
    expect(isSpace("  ")).toBe(true)
    expect(isSpace("big")).toBe(false)
    expect(wordCount(STORY[2])).toBe(18)
  })
})
