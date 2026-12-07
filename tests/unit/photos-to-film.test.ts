import fs from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"
import { FILM_SETS, PHOTOS_TO_FILM_ID, SCATTER, photosToFilmPhase } from "@/lib/photos-to-film"

const pub = (p: string) => path.resolve(__dirname, "../../public", p.replace(/^\//, ""))

describe("photos to film", () => {
  it("uses 40 Tralee Terrace for now", () => {
    expect(PHOTOS_TO_FILM_ID).toBe("40-tralee-terrace")
  })

  it("has a film, a poster and eight photos on disk for every set", () => {
    for (const s of Object.values(FILM_SETS)) {
      expect(s.photos).toHaveLength(8)
      for (const f of [s.src, s.poster, ...s.photos]) expect(fs.existsSync(pub(f)), f).toBe(true)
    }
  })

  it("has a scatter position for every photo", () => {
    expect(SCATTER).toHaveLength(8)
  })

  it("gathers the photos first, then reveals the film", () => {
    expect(photosToFilmPhase(0)).toEqual({ gather: 0, reveal: 0 })
    expect(photosToFilmPhase(0.5).reveal).toBe(0)
    expect(photosToFilmPhase(0.6).gather).toBe(1)
    expect(photosToFilmPhase(0.8).reveal).toBeCloseTo(1)
    expect(photosToFilmPhase(1)).toEqual({ gather: 1, reveal: 1 })
  })
})
