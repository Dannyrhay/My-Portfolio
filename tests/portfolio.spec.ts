import { expect, test } from "@playwright/test"

test("the production site loads its assets and opens a featured project", async ({ page }) => {
  const errors: string[] = []
  page.on("pageerror", error => errors.push(error.message))
  await page.goto("./")

  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Daniel Oppong-Boah")
  const portrait = page.getByRole("img", { name: "Daniel Oppong-Boah", exact: true })
  await expect(portrait).toBeVisible()
  await expect.poll(() => portrait.evaluate(image => (image as HTMLImageElement).naturalWidth)).toBeGreaterThan(0)

  await page.getByRole("link", { name: "Explore my work" }).click()
  await expect(page).toHaveURL(/\/preview\/#projects$/)
  await page.getByRole("button", { name: "View details for ONA Play" }).click()
  await expect(page.getByRole("dialog", { name: "ONA Play" })).toBeVisible()
  expect(errors).toEqual([])
})

test("a mobile visitor can open a section link and navigate to contact", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 })
  await page.goto("./#testimonials")
  await expect(page.getByRole("heading", { name: "Testimonials" })).toBeInViewport()
  await page.getByRole("button", { name: "Open navigation" }).click()
  await page.getByRole("dialog").getByRole("link", { name: "Contact" }).click()
  await expect(page.getByRole("link", { name: "Gmail", exact: true })).toBeInViewport()
  await expect(page).toHaveURL(/\/preview\/#contact$/)
})

test("nested project links scroll the featured article into position", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 480 })
  const article = page.locator("#featured-projects")
  async function expectArticleAtStart() {
    await expect(page).toHaveURL(/#featured-projects$/)
    await expect.poll(() => article.evaluate(target => {
      const panel = target.closest("[data-scene]")!
      const inset = target.getBoundingClientRect().top - panel.getBoundingClientRect().top
      return panel.hasAttribute("data-current") && Math.abs(inset) <= parseFloat(getComputedStyle(target).scrollMarginTop) + 1
    })).toBe(true)
  }

  await page.goto("./#projects")
  await page.getByRole("link", { name: "Featured", exact: true }).click()
  await expectArticleAtStart()
  await page.goto("about:blank")
  await page.goto("./#featured-projects")
  await expectArticleAtStart()

  // Deliver a same-panel hash change independently of the browser's native anchor scrolling.
  await page.evaluate(() => {
    history.replaceState(history.state, "", "#projects")
    document.getElementById("projects")!.scrollTop = 0
    history.pushState(history.state, "", "#featured-projects")
    window.dispatchEvent(new HashChangeEvent("hashchange"))
  })
  await expectArticleAtStart()
})

test("a swipe advances only when its scene stays at the boundary", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 480 })
  await page.goto("./#experience")
  const panel = page.locator("#experience[data-current]")
  const swipeUp = (startRoom: number, liveRoom: number) => panel.evaluate((scene, room) => {
    const bottom = scene.scrollHeight - scene.clientHeight
    const touch = (clientY: number) => new Touch({ identifier: 1, target: scene, clientX: 80, clientY })
    scene.scrollTop = bottom - room.startRoom
    scene.dispatchEvent(new TouchEvent("touchstart", { bubbles: true, touches: [touch(200)] }))
    scene.scrollTop = bottom - room.liveRoom
    const move = new TouchEvent("touchmove", { bubbles: true, cancelable: true, touches: [touch(140)] })
    scene.dispatchEvent(move)
    scene.dispatchEvent(new TouchEvent("touchend", { bubbles: true }))
    return move.defaultPrevented
  }, { startRoom, liveRoom })

  expect(await swipeUp(0, 80)).toBe(false)
  expect(await swipeUp(80, 0)).toBe(false)
  await expect(page).toHaveURL(/#experience$/)
  expect(await swipeUp(0, 0)).toBe(true)
  await expect(page).toHaveURL(/#about$/)
})

// Paged mode hides native page scrolling, so a broken key handler would trap keyboard users.
test("keyboard paging moves between scenes and focuses each heading", async ({ page }) => {
  await page.addInitScript(() => sessionStorage.setItem("dob-portfolio-intro-seen", "1"))
  await page.goto("./#home")
  await expect(page.locator("#home[data-current]")).toBeVisible()

  // PageDown scrolls a tall scene first, then turns to the next one at its end.
  await expect(async () => {
    await page.keyboard.press("PageDown")
    await expect(page).toHaveURL(/#projects$/, { timeout: 500 })
  }).toPass()
  await expect(page.getByRole("heading", { name: "Projects", exact: true })).toBeFocused()

  await page.keyboard.press("End")
  await expect(page).toHaveURL(/#contact$/)
  await expect(page.getByRole("heading", { name: "Let’s talk" })).toBeFocused()

  await page.keyboard.press("Home")
  await expect(page).toHaveURL(/#home$/)
  await expect(page.getByRole("heading", { level: 1 })).toBeFocused()
})
