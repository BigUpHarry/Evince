import { describe, expect, it } from "vitest"
import { SOCIAL_PLAYED_COOKIE, readCookie, hasSessionFlag } from "@/lib/session-flag"

describe("session flag", () => {
  it("uses the spec cookie name", () => {
    expect(SOCIAL_PLAYED_COOKIE).toBe("evince_social_played")
  })
  it("reads a cookie out of a cookie string", () => {
    expect(readCookie("a=1; evince_social_played=1; b=x%20y", "evince_social_played")).toBe("1")
    expect(readCookie("a=1; b=x%20y", "b")).toBe("x y")
    expect(readCookie("", "a")).toBeNull()
  })
  it("detects the flag only when set to 1", () => {
    expect(hasSessionFlag("evince_social_played", "evince_social_played=1")).toBe(true)
    expect(hasSessionFlag("evince_social_played", "evince_social_played=0")).toBe(false)
    expect(hasSessionFlag("evince_social_played", "other=1")).toBe(false)
  })
})
