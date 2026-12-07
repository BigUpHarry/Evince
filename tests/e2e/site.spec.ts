import { expect, test } from "@playwright/test"

test("old routes permanently redirect", async ({ request }) => {
  const routes: [string, string][] = [
    ["/pricing", "/agents"],
    ["/get-a-quote", "/agents"],
    ["/request-a-job", "/agents"],
    ["/recent-work", "/"],
  ]
  for (const [from, to] of routes) {
    const res = await request.get(from, { maxRedirects: 0 })
    expect(res.status(), from).toBe(308)
    expect(new URL(res.headers()["location"], "http://localhost:3000").pathname, from).toBe(to)
  }
})

test("loader plays on Home only, never on client navigation", async ({ page }) => {
  await page.goto("/agents")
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

test("funnel pages have their own nav CTA", async ({ page }) => {
  await page.goto("/agents")
  await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Get my first film" })).toBeVisible()
  await page.goto("/photographers")
  await expect(page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Get my free film" })).toBeVisible()
})

test("reduced motion skips the aperture", async ({ browser }) => {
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

test("home says what we are and splits visitors", async ({ page }) => {
  await page.goto("/")
  await expect(page.locator("[data-loader]")).toHaveCount(0, { timeout: 8_000 })
  await expect(page.locator("h1")).toHaveText("Listing films from the photos you already have.")
  // No pricing on the site for now (Harry, 6 Dec 2026).
  await expect(page.getByText(/\$\d/)).toHaveCount(0)

  // Pick your path: a split screen, photographers first.
  const doors = page.locator("#doors").getByRole("link")
  await expect(doors.nth(0)).toHaveAttribute("href", "/photographers")
  await expect(doors.nth(0)).toContainText("Become a partner")
  await expect(doors.nth(1)).toHaveAttribute("href", "/agents")
  await expect(doors.nth(1)).toContainText("See films for agents")

  await expect(page.getByText("7 in 10 New Zealand listings have no video.")).toBeVisible()
  // Our work: an index of films; nothing plays until asked, and any film opens full size in a dialog.
  const work = page.locator("#work")
  await expect(work.getByRole("button", { name: /^Watch / })).toHaveCount(5)
  await expect(work.locator("video")).toHaveCount(0)
  await work.getByRole("button", { name: /^Watch 72 Waiheke Road/ }).click()
  await expect(page.getByRole("dialog", { name: "72 Waiheke Road" })).toBeVisible()
  await page.keyboard.press("Escape")
  await expect(page.getByRole("dialog")).toHaveCount(0)

  await expect(page.getByRole("link", { name: "Meet the founders" })).toHaveAttribute("href", "/about")
  await expect(page.getByRole("heading", { name: "Ready when you are." })).toBeVisible()
})

test("agents page shows the films without prices and takes an order", async ({ page }) => {
  await page.goto("/agents")
  expect(await page.locator("[data-loader]").count()).toBe(0)
  await expect(page.locator("h1")).toHaveText("Your listing, as a film, in 48 hours.")

  // No pricing on the site for now (Harry, 6 Dec 2026), and never "free" or "Most popular" for agents.
  const main = page.locator("main")
  await expect(main).not.toContainText(/\$\d|Prices include GST/)
  await expect(main).not.toContainText(/most popular/i)
  await expect(main).not.toContainText(/\bfree\b/i)
  await expect(page.locator("#films").getByText("Recommended")).toBeVisible()
  await expect(main.getByText("Virtually staged", { exact: true }).first()).toBeVisible()

  // Picking a film carries it to the form.
  await page.locator("#films").getByRole("button", { name: /One to promote hard/ }).click()
  await page.locator("#films").getByRole("link", { name: /Choose Campaign Pack/ }).click()
  await expect(page).toHaveURL(/tier=campaign-pack/)
  await expect(page.locator("#order")).toBeInViewport()
  await expect(page.locator("#order").getByText("Your film:")).toContainText("Campaign Pack")

  // One question at a time: each must be answered before the next.
  await page.locator("#order").getByRole("button", { name: "Next" }).click()
  await expect(page.locator("#order").getByText("Enter your name")).toBeVisible()
  await expect(page.locator('#order a[href="tel:+64275057536"]')).toHaveCount(1)
})

test("agents order link from outreach keeps the tier", async ({ page }) => {
  const errors: string[] = []
  page.on("pageerror", (e) => errors.push(e.message))
  await page.goto("/agents?tier=campaign-pack#order")
  await expect(page.locator("#order").getByText("Your film:")).toContainText("Campaign Pack")
  await expect(page.locator("#order")).toBeInViewport()

  await page.goto("/agents?tier=bogus")
  await expect(page.locator("h1")).toBeVisible()
  await expect(page.locator("#order").getByText("No film picked yet.")).toBeVisible()
  expect(errors).toEqual([])
})

test("photographers page explains the partnership without the wholesale rate", async ({ page }) => {
  await page.goto("/photographers")
  await expect(page.locator("h1")).toHaveText("Add video to every shoot. Without filming it.")
  const main = page.locator("main")
  await expect(main.getByText("1 free film from a recent shoot. For photography businesses. No contract, no minimum.")).toBeVisible()
  await expect(main.getByText("We never contact your agents. Your clients stay yours.")).toBeVisible()
  await expect(main).toContainText("$229 to $279")
  for (const rate of ["$129", "$109", "+$49"]) await expect(main).not.toContainText(rate)
  await expect(main.getByText("We're taking 5 partners this summer.")).toBeVisible()
  await expect(main).not.toContainText("Auckland and Taranaki")
  await expect(main).toContainText("You have 14 days to try it with them.")

  await page.getByRole("button", { name: "Send my gallery" }).click()
  for (const msg of ["Enter your name", "Enter a phone number or email", "Enter your business name", "Paste a link to a recent gallery"]) {
    await expect(page.locator("#order").getByText(msg)).toBeVisible()
  }
})

test("about and contact show the people and the details", async ({ page }) => {
  await page.goto("/about")
  await expect(page.locator("h1")).toHaveText("Who makes your films.")
  await expect(page.locator('img[alt="Andre Cronin-Nwofor"]')).toBeVisible()
  await expect(page.locator('img[alt="Harry Wood"]')).toBeVisible()
  await expect(page.locator('a[href="https://www.linkedin.com/in/andre-cronin-nwofor-71669a34b/"]')).toHaveCount(1)
  await expect(page.locator('a[href="https://www.linkedin.com/in/harry-wood-a959ab337/"]')).toHaveCount(1)

  await page.goto("/contact")
  const main = page.locator("main")
  await expect(main.locator('a[href="mailto:evince.help@gmail.com"]')).toHaveCount(1)
  await expect(main.locator('a[href="tel:+64275057536"]')).toHaveCount(1)
  await expect(main).toContainText("8am to 6pm, Monday to Friday")
  await expect(main.locator('a[href="/agents"]').first()).toBeVisible()
  await expect(main.locator('a[href="/photographers"]').first()).toBeVisible()
})

test("terms and privacy cover the new offer", async ({ page }) => {
  await page.goto("/terms")
  const terms = page.locator("main")
  for (const text of [
    "using AI video tools",
    "14 days",
    "Not available to real estate agents or agencies",
    "fix it within 12 hours or refund you",
    "Prices include GST",
    "90 days after delivery",
  ]) {
    await expect(terms).toContainText(text)
  }
  await page.goto("/privacy")
  await expect(page.locator("main")).toContainText("overseas")
  await expect(page.locator("main")).toContainText("90 days after delivery")
})

// Final review fixes

test("landing on another page then going Home plays no loader", async ({ page }) => {
  await page.goto("/agents")
  await expect(page.locator("h1")).toBeVisible()
  await page.getByRole("banner").getByRole("link", { name: "Evince" }).click()
  await expect(page).toHaveURL(/\/$/)
  expect(await page.locator("[data-loader]").count()).toBe(0)
  await expect(page.locator("h1")).toHaveCSS("opacity", "1")

  await page.goto("/about")
  await page.getByRole("navigation", { name: "Main" }).getByRole("link", { name: "Pick your path" }).click()
  await expect(page).toHaveURL(/\/#doors$/)
  expect(await page.locator("[data-loader]").count()).toBe(0)
})

test("hero button keeps the tier from an outreach link", async ({ page }) => {
  await page.goto("/agents?tier=campaign-pack")
  await expect(page.locator("#order").getByText("Your film:")).toContainText("Campaign Pack")
  await page.locator("main").getByRole("link", { name: /Send my listing/ }).first().click()
  await expect(page.locator("#order")).toBeInViewport()
  await expect(page).toHaveURL(/tier=campaign-pack/)
  await expect(page.locator("#order").getByText("Your film:")).toContainText("Campaign Pack")
})

test("pressing play starts the film once and keeps keyboard focus", async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: "reduce" })
  const page = await context.newPage()
  await page.goto("/photographers")
  await page.getByRole("button", { name: "Play Modern Family Residence" }).click()
  await expect(page.locator('iframe[src*="vimeo"]')).toHaveAttribute("src", /autoplay=1/)
  await expect(page.locator(":focus")).toHaveAttribute("aria-label", /video/)
  await context.close()
})

test("forms can't be sent before the page is ready", async ({ browser }) => {
  const context = await browser.newContext({ javaScriptEnabled: false })
  const page = await context.newPage()
  await page.goto("/agents")
  await expect(page.locator("#order").getByRole("button", { name: "Next" })).toBeDisabled()
  await page.goto("/photographers")
  await expect(page.getByRole("button", { name: "Send my gallery" })).toBeDisabled()
  await context.close()
})

test("staging image lets phones scroll the page", async ({ page }) => {
  await page.goto("/agents")
  await expect(page.locator(".cursor-ew-resize").first()).toHaveCSS("touch-action", "pan-y")
})

test("photographers page makes no claim about hosting before homefilm.nz exists", async ({ page }) => {
  await page.goto("/photographers")
  await expect(page.locator("main")).not.toContainText("neutral web address")
})
