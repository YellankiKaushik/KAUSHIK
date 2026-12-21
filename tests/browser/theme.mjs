import { returningContext } from "./returning-visitor.mjs";
import assert from "node:assert/strict";

const themeKey = "kaushik:appearance";
const trigger = page => page.getByRole("switch", { name: "Dark mode" });
const waitForFocus = (page, locator) => locator.and(page.locator(":focus")).waitFor({ timeout: 8000 });

async function verifyTheme(page, theme) {
  await page.locator(`html[data-theme="${theme}"]`).waitFor();
  const palette = await page.evaluate(() => {
    const style = getComputedStyle(document.documentElement);
    return [style.colorScheme, style.backgroundColor, document.querySelector('meta[name="theme-color"]').content];
  });
  assert.deepEqual(palette, [theme, ...(theme === "dark" ? ["rgb(0, 0, 0)", "#000000"] : ["rgb(255, 255, 255)", "#FFFFFF"])]);
}

export async function checkThemeGeometry(page, width, height, theme) {
  await verifyTheme(page, theme);
  const controls = await page.evaluate(() => {
    const bounds = node => {
      const { left, right, top, bottom, width, height } = node.getBoundingClientRect();
      return { left, right, top, bottom, width, height };
    };
    return [...document.querySelectorAll(".brand, .nav-links, .menu-trigger, .theme-trigger, .minime-control, .pub-link, .scroll-index, .chat-trigger")]
      .map(node => [node.className, bounds(node)]).filter(([, box]) => box.width > 0);
  });
  for (const name of ["theme-trigger", "minime-control"]) {
    const [control, box] = controls.find(([className]) => className.includes(name));
    assert.ok(box.width >= 44 && box.height >= 44, name);
    assert.ok(box.left >= 0 && box.top >= 0 && box.right <= width && box.bottom <= height, name);
    for (const [otherName, other] of controls) {
      if (otherName === control) continue;
      assert.ok(box.left >= other.right || box.right <= other.left || box.top >= other.bottom || box.bottom <= other.top,
        `${name} overlaps ${otherName} at ${width}×${height}`);
    }
  }
  await trigger(page).waitFor();
  assert.equal(await trigger(page).count(), 1);
  assert.equal(await trigger(page).getAttribute("aria-checked"), String(theme === "dark"));
  assert.equal(await trigger(page).locator("svg").count(), 1);
  assert.equal(await page.getByRole("menu", { name: "Appearance" }).count(), 0);
}

export async function checkAmberContrast(page) {
  const pairs = await page.evaluate(() => {
    const styles = selector => getComputedStyle(document.querySelector(selector));
    const pair = selector => [styles(selector).color, styles(selector).backgroundColor];
    return {
      hero: pair(".hero .action"),
      chat: pair(".chat-trigger"),
      nav: [styles(".nav-links a[aria-current]").color,
        getComputedStyle(document.querySelector(".nav-links"), "::before").backgroundColor],
      body: pair("body"),
      supporting: [styles(".hero-intro").color, styles("body").backgroundColor],
      link: [styles(".pub-link").color, styles(".site-header").backgroundColor],
    };
  });
  const luminance = rgb => rgb.match(/\d+/g).slice(0, 3).map(Number).map(channel => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4;
  }).reduce((sum, value, i) => sum + value * [0.2126, 0.7152, 0.0722][i], 0);
  for (const [label, [foreground, background]] of Object.entries(pairs)) {
    const [lighter, darker] = [luminance(foreground), luminance(background)].sort((a, b) => b - a);
    const ratio = (lighter + 0.05) / (darker + 0.05);
    assert.ok(ratio >= 4.5, `${label} contrast: ${ratio.toFixed(2)}:1`);
    if (["hero", "chat", "nav"].includes(label)) assert.equal(foreground, "rgb(32, 33, 36)");
  }
}

export async function checkThemeBehavior(browser, root, pages) {
  for (const base of [root, pages]) {
    for (const saved of [null, "dark"]) {
      const early = await returningContext(browser, { colorScheme: "dark" });
      try {
        if (saved) await early.addInitScript(({ key, saved }) => localStorage.setItem(key, saved), { key: themeKey, saved });
        const page = await early.newPage();
        await page.route(/\/assets\/index-[^/]+\.(?:css|js)$/, route => route.abort());
        const deepLink = base.pathname === "/" ? "projects" : "?/projects";
        await page.goto(new URL(deepLink, base).href);
        await verifyTheme(page, saved ?? "light");
        assert.equal(await page.locator("#root").evaluate(el => el.childElementCount), 0);
        assert.equal(new URL(page.url()).pathname, new URL("projects", base).pathname);
      } finally {
        await early.close();
      }
    }
  }

  const manual = await returningContext(browser, { colorScheme: "dark", reducedMotion: "reduce" });
  try {
    const page = await manual.newPage();
    const other = await manual.newPage();
    await page.goto(root.href);
    await other.goto(root.href);
    await verifyTheme(page, "light");
    await verifyTheme(other, "light");
    assert.equal(await page.evaluate(key => localStorage.getItem(key), themeKey), null);
    await trigger(page).press("Enter");
    await verifyTheme(page, "dark");
    await verifyTheme(other, "dark");
    await waitForFocus(page, trigger(page));
    assert.equal(await trigger(page).evaluate(el => getComputedStyle(el).outlineStyle), "solid");
    await page.emulateMedia({ colorScheme: "light" });
    assert.equal(await page.evaluate(() => matchMedia("(prefers-color-scheme: light)").matches), true);
    assert.equal(await page.locator(".site-header").getByRole("link", { name: "Signal Daily", exact: true }).getAttribute("href"), "https://yellankikaushik.github.io/AI-el-bolet-n/");
    await page.getByRole("navigation", { name: "Footer navigation" }).getByRole("link", { name: "Technical Writing", exact: true }).click();
    await page.waitForURL(new URL("writing", root).href);
    await verifyTheme(page, "dark");
    for (const appearance of ["dark", "light"]) {
      if (appearance === "light") await trigger(page).press("Space");
      await verifyTheme(other, appearance);
      await page.reload();
      await verifyTheme(page, appearance);
      assert.equal(await trigger(page).getAttribute("aria-checked"), String(appearance === "dark"));
      assert.equal(await page.evaluate(key => localStorage.getItem(key), themeKey), appearance);
    }
    await page.goBack();
    await verifyTheme(page, "light");
    await page.goForward();
    await verifyTheme(page, "light");
    for (const saved of ["auto", "System", "bad-value"]) {
      await page.evaluate(({ key, saved }) => localStorage.setItem(key, saved), { key: themeKey, saved });
      await page.reload();
      await verifyTheme(page, "light");
      assert.equal(await page.evaluate(key => localStorage.getItem(key), themeKey), "light", saved);
    }
    await trigger(page).click();
    await verifyTheme(other, "dark");
    await other.evaluate(key => localStorage.removeItem(key), themeKey);
    await verifyTheme(page, "light");
  } finally {
    await manual.close();
  }

  const unavailable = await returningContext(browser, { hasTouch: true, viewport: { width: 390, height: 844 }, reducedMotion: "reduce" });
  try {
    await unavailable.addInitScript(() => {
      Object.defineProperty(window, "localStorage", { get() { throw new Error("QA storage disabled"); } });
    });
    const page = await unavailable.newPage();
    await page.goto(pages.href);
    await verifyTheme(page, "light");
    await trigger(page).tap();
    await verifyTheme(page, "dark");
    assert.equal(await trigger(page).getAttribute("aria-checked"), "true");
    assert.equal(await trigger(page).evaluate(el => getComputedStyle(el).transitionDuration), "0s");
    await page.getByRole("button", { name: "Show certifications page 3" }).click();
    const carousel = page.locator('.credential-grid[data-page="3"]');
    await carousel.waitFor();
    await page.locator(".chat-trigger").click();
    const input = page.getByRole("dialog").getByRole("textbox");
    await input.fill("What is Kaushik's email address?");
    await input.press("Enter");
    const message = page.getByRole("log").getByText(/kaushikyellanki@gmail\.com/);
    await message.waitFor();
    await input.fill("Unsent draft");
    const scroll = await page.evaluate(() => scrollY);
    // Tap the already visible sticky control without asking Playwright to scroll it into view.
    const { x, y, width, height } = await trigger(page).boundingBox();
    await page.touchscreen.tap(x + width / 2, y + height / 2);
    await verifyTheme(page, "light");
    assert.equal(await input.inputValue(), "Unsent draft");
    assert.equal(await message.isVisible(), true);
    assert.equal(await carousel.isVisible(), true);
    assert.equal(await page.evaluate(() => scrollY), scroll);
    assert.equal(await page.locator(".site-header").getByRole("link", { name: "Signal Daily", exact: true }).getAttribute("href"), "https://yellankikaushik.github.io/AI-el-bolet-n/");
    await page.getByRole("navigation", { name: "Footer navigation" }).getByRole("link", { name: "Technical Writing", exact: true }).click();
    await page.waitForURL(new URL("writing", pages).href);
    await trigger(page).tap();
    await verifyTheme(page, "dark");
  } finally {
    await unavailable.close();
  }
  console.log("Both theme states, early rendering, keyboard, touch, cross-tab sync, legacy migration, and state preservation passed.");
}
