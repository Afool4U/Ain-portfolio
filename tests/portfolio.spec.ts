import { test, expect } from "@playwright/test";

test("first visit, theme and locale preferences", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveURL(/\/zh\/$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "zh-CN");
  await expect(page.locator(".welcome")).toBeVisible();
  await page.keyboard.press("Enter");
  await expect(page.locator(".welcome")).toBeHidden();
  await page.getByRole("button", { name: "切换深浅色" }).click();
  await page.getByRole("link", { name: "EN", exact: true }).click();
  await expect(page.locator("h1")).toHaveText("Hi, I’m Ain.");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await expect(page.locator(".welcome")).toBeHidden();
  await expect
    .poll(() => page.evaluate(() => localStorage.getItem("ain.locale")))
    .toBe("en");
  await page.goto("/");
  await expect(page).toHaveURL(/\/en\/$/);
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
});

test("arrow, keyboard navigation and return to the selected project", async ({
  page,
}) => {
  await page.goto("/zh/");
  await page.getByRole("button", { name: "跳过开场" }).click();
  const link = page.locator(".descent");
  await expect(link).toHaveAttribute("href", "#screenpaper");
  await link.focus();
  await link.press("Enter");
  await expect(page.locator("#screenpaper")).toBeInViewport();
  await page.locator("#screenpaper .text-link").click();
  await expect(page).toHaveURL(/\/zh\/work\/screenpaper\/$/);
  await expect(page.locator(".document h1")).toHaveText("屏纸 · 中文原作");
  await page.locator(".back").click();
  await expect(page.locator("#screenpaper")).toBeInViewport();
});

for (const width of [360, 768, 1440]) {
  test(`bilingual layout at ${width}px with reduced motion`, async ({
    page,
  }) => {
    await page.setViewportSize({ width, height: 850 });
    await page.emulateMedia({ reducedMotion: "reduce" });
    for (const locale of ["zh", "en"]) {
      await page.goto("/" + locale + "/");
      await expect(page.locator(".welcome")).toBeHidden();
      await expect(page.locator(".hero .flow i").first()).toHaveCSS(
        "animation-name",
        "none",
      );
      await expect(page.locator(".feature")).toHaveCount(3);
      await expect(page.locator(".tool[aria-label]")).toHaveCount(7);
      await expect(page.locator(".cursor")).toBeHidden();
      await expect(page.locator(".descent g").first()).toHaveCSS(
        "animation-name",
        "none",
      );
      await expect(page.locator(".descent")).toBeVisible();
      await expect(page.locator(".brand")).toContainText(
        locale === "zh" ? "ZHANG Xueying" : "Camille Zhang",
      );
      await expect(page.locator("h1")).toHaveAccessibleName("Hi, I’m Ain.");
      await expect(page.locator("h1")).toHaveText("Hi, I’m Ain.");
      await expect(page.locator(".lab a")).toHaveCount(2);
      await page.evaluate(() => document.fonts.ready);
      const title = await page.locator("h1").evaluate((el) => {
        const range = document.createRange();
        range.selectNodeContents(el);
        const { left, right } = range.getBoundingClientRect();
        return { left, right };
      });
      expect(title.left).toBeGreaterThan(0);
      expect(title.right).toBeLessThan(width);
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
      if (width === 360) {
        const menu = page.locator(".mobile-menu");
        await menu.click();
        await expect(page.locator("nav")).toBeVisible();
        await page.keyboard.press("Escape");
        await expect(menu).toBeFocused();
        await expect(page.locator("nav")).toBeHidden();
      }
    }
  });
}

test("unlock by drag, including a cancelled attempt", async ({ page }) => {
  await page.goto("/zh/");
  const control = page.getByRole("button", { name: "滑动或点击进入" });
  await expect(control).toBeFocused();
  const box = (await control.boundingBox())!;
  const drag = async (to: number) => {
    await page.mouse.move(box.x + 35, box.y + 35);
    await page.mouse.down();
    await page.mouse.move(box.x + to, box.y + 35, { steps: 6 });
    await page.mouse.up();
  };
  await drag(86);
  await expect(control).toBeVisible();
  await drag(box.width - 26);
  await expect(control).toBeHidden();
  await expect(page.locator("h1")).toBeFocused();
  await page.reload();
  await expect(page.locator(".welcome")).toBeHidden();
});

test("dark fill and contextual cursor", async ({ page }) => {
  await page.goto("/en/");
  await expect(page.locator(".unlock")).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.locator(".welcome")).toBeHidden();
  await page.getByRole("button", { name: "Toggle color theme" }).click();
  const action = page.getByRole("link", { name: "About me", exact: true });
  await action.hover();
  const filled = action.locator(".fill");
  await expect(filled).toHaveCSS("background-color", "rgb(0, 226, 247)");
  await expect(filled).toHaveCSS("color", "rgb(11, 17, 27)");
  await expect(filled).toHaveCSS("clip-path", /^polygon\(0(px|%)? -3%/);
  await page.locator("#journey .media").hover();
  await expect(page.locator(".cursor")).toHaveText("VIEW");
  await page.locator("#zhihu").hover();
  await expect(page.locator(".cursor")).toHaveText("OPEN");
});

test("glass follows the mouse and respects reduced motion", async ({
  page,
}) => {
  await page.goto("/zh/");
  await page.getByRole("button", { name: "跳过开场" }).click();
  const word = page.locator(".signature");
  const greeting = page.locator(".salute");
  const aperture = () =>
    word.evaluate((el) =>
      parseFloat(getComputedStyle(el).getPropertyValue("--aperture")),
    );
  await word.hover();
  await expect.poll(aperture).toBeGreaterThan(0);
  await expect(greeting).not.toHaveAttribute("data-lit");
  await greeting.hover();
  await expect(greeting).toHaveAttribute("data-lit");
  await expect.poll(aperture).toBe(0);
  await word.hover();
  await expect.poll(aperture).toBeGreaterThan(0);
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect.poll(aperture).toBe(0);
  await expect(word).not.toHaveAttribute("data-lit");
  await expect(page.locator(".pigment")).toHaveCSS("mask-image", "none");
});
