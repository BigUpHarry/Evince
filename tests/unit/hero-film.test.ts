import { describe, expect, it } from "vitest"
import { HERO_FILM, shouldPlayHeroFilm } from "@/lib/hero-film"

describe("hero film", () => {
  it("plays on a normal connection", () => {
    expect(shouldPlayHeroFilm({ reducedMotion: false })).toBe(true)
    expect(shouldPlayHeroFilm({ reducedMotion: false, effectiveType: "4g" })).toBe(true)
  })

  it("shows the still for reduced motion", () => {
    expect(shouldPlayHeroFilm({ reducedMotion: true, effectiveType: "4g" })).toBe(false)
  })

  it("shows the still when the visitor saves data or is on a slow connection", () => {
    expect(shouldPlayHeroFilm({ reducedMotion: false, saveData: true })).toBe(false)
    for (const t of ["slow-2g", "2g", "3g"]) expect(shouldPlayHeroFilm({ reducedMotion: false, effectiveType: t })).toBe(false)
  })

  it("points at the files in public/", () => {
    expect(HERO_FILM.src).toBe("/videos/hero-film.mp4")
    expect(HERO_FILM.poster).toBe("/images/hero-film-poster.jpg")
  })
})
