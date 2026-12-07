import fs from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"

const src = fs.readFileSync(path.resolve(__dirname, "../../components/home/our-story.tsx"), "utf8")

describe("our story", () => {
  it("keeps the trust lines", () => {
    expect(src).toContain("Most listings never get a video.")
    expect(src).toContain("Nothing in the home is changed, and a person watches every film.")
  })

  it("links to the founders", () => {
    expect(src).toContain('href="/about"')
    expect(src).toContain("Meet the founders")
  })

  it("lights every line by default, so nothing stays faint without JavaScript", () => {
    expect(src).toContain("useState(true)")
  })
})
