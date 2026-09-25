import { expect, test } from "@playwright/test"

test("old quote route permanently redirects", async ({ request }) => {
  const res = await request.get("/request-a-job", { maxRedirects: 0 })
  expect(res.status()).toBe(308)
  expect(res.headers()["location"]).toContain("/get-a-quote")
})

test("loader plays on load and reload, never on client navigation", async ({ page }) => {
  await page.goto("/")
  await expect(page.locator("[data-loader]")).toBeVisible()
  await expect(page.locator("[data-loader]")).toHaveCount(0, { timeout: 8_000 })

  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "About Us" }).click()
  await expect(page).toHaveURL(/\/about$/)
  await expect(page.locator("[data-loader]")).toHaveCount(0)

  await page.reload()
  await expect(page.locator("[data-loader]")).toBeVisible()
})

test("nav and CTAs point at the right places", async ({ page }) => {
  await page.goto("/")
  const nav = page.getByRole("navigation", { name: "Main" })
  await expect(nav.getByRole("link", { name: "Get a Quote" })).toHaveAttribute("href", "/get-a-quote")
  await expect(nav.getByRole("link", { name: "Recent Work" })).toHaveAttribute("href", "/recent-work")
  await expect(nav.getByRole("link", { name: "About Us" })).toHaveAttribute("href", "/about")
  await expect(page.locator('a[href="/request-a-job"]')).toHaveCount(0)
  await expect(page.getByRole("contentinfo").getByRole("link", { name: "Privacy Policy" })).toHaveAttribute("href", "/privacy")
})

test("social phone renders its final state once played this session", async ({ page, context }) => {
  await context.addCookies([{ name: "evince_social_played", value: "1", url: "http://localhost:3000" }])
  await page.goto("/")
  await expect(page.locator("#social-media")).toHaveAttribute("data-social-state", "final")
})

test("reduced motion skips the leaf gust", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" })
  const page = await context.newPage()
  await page.goto("/")
  await page.waitForTimeout(2_300)
  await expect(page.locator("canvas")).toHaveCount(0)
  await expect(page.locator("[data-loader]")).toHaveCount(0, { timeout: 3_000 })
  await context.close()
})
