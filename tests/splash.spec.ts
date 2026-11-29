import { expect, test } from "@playwright/test"

test("the first home visit shows the intro before React, then remembers completion in this tab", async ({ page }) => {
  let releaseBundle!: () => void
  const bundleGate = new Promise<void>(resolve => { releaseBundle = resolve })
  await page.route("**/assets/*.js", async route => {
    await bundleGate
    await route.continue()
  }, { times: 1 })

  await page.goto("./#home", { waitUntil: "commit" })
  try {
    await expect(page.locator("html[data-intro] #portfolio-intro")).toBeVisible()
    await expect(page.locator("#root")).toBeEmpty()
    await page.locator(".intro-photo").evaluate((image: HTMLImageElement) => image.decode())
  } finally {
    releaseBundle()
  }

  await expect(page.locator("html")).toHaveAttribute("data-intro", "leaving")
  await expect(page.locator("html[data-intro]")).toHaveCount(0)
  await expect(page.getByRole("link", { name: "Explore my work" })).toBeVisible()
  await page.reload({ waitUntil: "domcontentloaded" })
  expect(await page.locator("html[data-intro]").count()).toBe(0)
  await expect(page.getByRole("link", { name: "Explore my work" })).toBeVisible()
})

test("the intro can be skipped using the keyboard", async ({ page }) => {
  await page.goto("./", { waitUntil: "domcontentloaded" })
  await page.getByRole("button", { name: "Skip intro" }).press("Enter")
  await expect(page.locator("html[data-intro]")).toHaveCount(0)
  await page.getByRole("link", { name: "Explore my work" }).click()
  await expect(page).toHaveURL(/#projects$/)
})

test("a direct project link bypasses the intro on a fresh visit", async ({ page }) => {
  await page.goto("./#projects", { waitUntil: "domcontentloaded" })
  expect(await page.locator("html[data-intro]").count()).toBe(0)
  await expect(page.getByRole("heading", { name: "ONA Play" })).toBeVisible()
})

test("reduced motion bypasses the intro on a fresh home visit", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" })
  await page.goto("./", { waitUntil: "domcontentloaded" })
  expect(await page.locator("html[data-intro]").count()).toBe(0)
  await expect(page.getByRole("link", { name: "Explore my work" })).toBeVisible()
})
