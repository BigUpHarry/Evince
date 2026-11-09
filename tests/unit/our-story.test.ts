import { describe, expect, it } from "vitest"
import { STORY, plainText, pieces, isSpace, wordCount } from "@/lib/our-story"

describe("our story copy", () => {
  it("tells the new story in two paragraphs, verbatim", () => {
    expect(STORY.map(plainText)).toEqual([
      "Most listings never get a video. A shoot costs time and money that many listings can't justify.",
      "Evince turns the photos a listing already has into a film that shows how the home feels to move through, with no film crew. Nothing in the home is changed, and a person watches every film before it goes out.",
    ])
  })
  it("highlights the three key phrases", () => {
    const marked = STORY.flat().filter((t) => t.mark).map((t) => [t.text, t.mark])
    expect(marked).toEqual([
      ["never get a video", "teal"],
      ["the photos a listing already has", "butter"],
      ["a person watches every film", "teal"],
    ])
  })
  it("splits text into words and preserved spaces", () => {
    expect(pieces("a big  house")).toEqual(["a", " ", "big", "  ", "house"])
    expect(isSpace("  ")).toBe(true)
    expect(isSpace("big")).toBe(false)
    // "." after the highlighted phrase is its own piece, so 17 words count as 18.
    expect(wordCount(STORY[0])).toBe(18)
  })
})
