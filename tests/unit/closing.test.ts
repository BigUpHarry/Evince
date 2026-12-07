import fs from "node:fs"
import path from "node:path"
import { describe, expect, it } from "vitest"
import { CLOSING_FILM } from "@/components/home/closing"

const src = fs.readFileSync(path.resolve(__dirname, "../../components/home/closing.tsx"), "utf8")
const onDisk = (p: string) => fs.existsSync(path.resolve(__dirname, "../../public", p.slice(1)))

describe("closing section", () => {
  it("has its film and still on disk", () => {
    expect(onDisk(CLOSING_FILM.src)).toBe(true)
    expect(onDisk(CLOSING_FILM.poster)).toBe(true)
  })

  it("uses the real contact details", () => {
    expect(src).toContain('href="tel:+64275057536"')
    expect(src).toContain("027 505 7536")
    expect(src).toContain('href="mailto:evince.help@gmail.com"')
  })

  it("sends each door to its page", () => {
    expect(src).toContain('href: "/photographers"')
    expect(src).toContain('href: "/agents"')
  })
})
