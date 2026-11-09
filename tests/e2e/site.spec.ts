import { expect, test } from "@playwright/test"

test("old quote route permanently redirects", async ({ request }) => {
  const res = await request.get("/request-a-job", { maxRedirects: 0 })
  expect(res.status()).toBe(308)
  expect(res.headers()["location"]).toContain("/get-a-quote")
})

test("loader plays on Home only, never on client navigation", async ({ page }) => {
  await page.goto("/about")
  // Checked once, straight away: a retrying toHaveCount(0) would pass after the loader finishes.
  expect(await page.locator("[data-loader]").count()).toBe(0)
  await expect(page.locator("h1")).toBeVisible({ timeout: 1_000 })

  await page.goto("/")
  await expect(page.locator("[data-loader]")).toBeVisible()
  await expect(page.locator("[data-loader]")).toHaveCount(0, { timeout: 8_000 })

  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "About", exact: true }).click()
  await expect(page).toHaveURL(/\/about$/)
  await page.getByRole("banner").getByRole("link", { name: "Evince" }).click()
  await expect(page).toHaveURL(/\/$/)
  expect(await page.locator("[data-loader]").count()).toBe(0)
  await expect(page.locator("h1")).toBeVisible()

  await page.reload()
  await expect(page.locator("[data-loader]")).toBeVisible()
})

test("nav and CTAs point at the right places", async ({ page }) => {
  await page.goto("/")
  const nav = page.getByRole("navigation", { name: "Main" })
  await expect(nav.getByRole("link", { name: "For Agents" })).toHaveAttribute("href", "/agents")
  await expect(nav.getByRole("link", { name: "For Photographers" })).toHaveAttribute("href", "/photographers")
  await expect(nav.getByRole("link", { name: "About", exact: true })).toHaveAttribute("href", "/about")
  await expect(nav.getByRole("link", { name: "Contact" })).toHaveAttribute("href", "/contact")
  await expect(nav.getByRole("link", { name: "Pick your path" })).toHaveAttribute("href", "/#doors")
  const footer = page.getByRole("contentinfo")
  await expect(footer.getByRole("link", { name: "Privacy" })).toHaveAttribute("href", "/privacy")
  await expect(footer.locator('a[href="tel:+64275057536"]')).toHaveCount(1)
})

test.fixme("funnel pages have their own nav CTA", async ({ page }) => {
  await page.goto("/agents")
  await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Get my first film" })).toBeVisible()
  await page.goto("/photographers")
  await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Get my free film" })).toBeVisible()
})

test("social phone renders its final state once played this session", async ({ page, context }) => {
  await context.addCookies([{ name: "evince_social_played", value: "1", url: "http://localhost:3000" }])
  await page.goto("/")
  await expect(page.locator("#social-media")).toHaveAttribute("data-social-state", "final")
})

test("reduced motion skips the leaf gust", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" })
  const page = await context.newPage()

  const consoleErrors: string[] = []
  page.on("console", (msg) => {
    if (msg.type() === "error") consoleErrors.push(msg.text())
  })
  const pageErrors: string[] = []
  page.on("pageerror", (err) => pageErrors.push(err.message))

  await page.goto("/")
  await page.waitForTimeout(2_300)
  await expect(page.locator("canvas")).toHaveCount(0)
  await expect(page.locator("[data-loader]")).toHaveCount(0, { timeout: 3_000 })

  await expect(page.locator("h1")).toBeVisible()

  // Console noise unrelated to our fix (e.g. the Vercel Analytics script 404ing outside of a
  // Vercel deployment) is expected in this environment; what matters is that reduced-motion
  // users never hit a server/client markup mismatch.
  const hydrationIssues = [...consoleErrors, ...pageErrors].filter((m) => /hydrat/i.test(m))
  expect(hydrationIssues).toEqual([])

  await context.close()
})

test("social media section plays on a short landscape phone viewport", async ({ browser }) => {
  const context = await browser.newContext({ viewport: { width: 740, height: 340 } })
  const page = await context.newPage()
  await page.goto("/")
  await expect(page.locator("[data-loader]")).toHaveCount(0, { timeout: 8_000 })

  await page.locator("#social-media").scrollIntoViewIfNeeded()
  await expect(page.locator("#social-media h2")).toBeVisible()
  await expect(page.locator("#social-media")).toHaveAttribute("data-social-state", "final", { timeout: 8_000 })

  await context.close()
})
