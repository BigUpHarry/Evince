import { describe, expect, it } from "vitest"
import nextConfig from "@/next.config.mjs"

describe("redirects", () => {
  it("sends every old route to its new home, permanently", async () => {
    const redirects = await (nextConfig.redirects as () => Promise<unknown[]>)()
    expect(redirects).toEqual([
      { source: "/pricing", destination: "/agents", permanent: true },
      { source: "/get-a-quote", destination: "/agents", permanent: true },
      { source: "/request-a-job", destination: "/agents", permanent: true },
      { source: "/recent-work", destination: "/", permanent: true },
    ])
  })
})
