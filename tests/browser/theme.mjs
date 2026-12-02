import assert from "node:assert/strict";

const themeKey = "kaushik:appearance";
const local = time => new Date(`2026-11-01T${time}-05:00`);
const trigger = page => page.getByRole("button", { name: /^Appearance:/ });
const choice = (page, name) => page.getByRole("menuitemradio", { name: new RegExp(`^${name}`) });
const ready = page => trigger(page).waitFor();
const waitForFocus = (page, locator) => locator.and(page.locator(":focus")).waitFor({ timeout: 8000 });

async function verifyTheme(page, theme) {
  await page.locator(`html[data-theme="${theme}"]`).waitFor();
  const palette = await page.evaluate(() => {
    const style = getComputedStyle(document.documentElement);
    return [style.colorScheme, style.backgroundColor, document.querySelector('meta[name="theme-color"]').content];
  });
  assert.deepEqual(palette, [theme, ...(theme === "dark" ? ["rgb(0, 0, 0)", "#000000"] : ["rgb(255, 255, 255)", "#FFFFFF"])]);
}

async function choose(page, name) {
  await trigger(page).click();
  await choice(page, name).click();
  await page.getByRole("menu", { name: "Appearance" }).waitFor({ state: "hidden" });
}

export async function checkThemeGeometry(page, width, height, theme) {
  await verifyTheme(page, theme);
  const controls = await page.evaluate(() => {
    const bounds = node => {
      const { left, right, top, bottom, width, height } = node.getBoundingClientRect();
      return { left, right, top, bottom, width, height };
    };
    return [...document.querySelectorAll(".brand, .nav-links, .menu-trigger, .theme-trigger, .pub-link, .scroll-index, .chat-trigger")]
      .map(node => [node.className, bounds(node)]).filter(([, box]) => box.width > 0);
  });
  const [appearance, box] = controls.find(([name]) => name.includes("theme-trigger"));
  assert.ok(box.width >= 44 && box.height >= 44);
  for (const [name, other] of controls) {
    if (name === appearance) continue;
    assert.ok(box.left >= other.right || box.right <= other.left || box.top >= other.bottom || box.bottom <= other.top,
      `Appearance trigger overlaps ${name} at ${width}×${height}`);
  }
  await trigger(page).click();
  const appearanceMenu = page.getByRole("menu", { name: "Appearance" });
  const menu = await appearanceMenu.boundingBox();
  assert.ok(menu && menu.x >= 0 && menu.y >= 0 && menu.x + menu.width <= width && menu.y + menu.height <= height);
  const checked = appearanceMenu.getByRole("menuitemradio", { checked: true });
  assert.equal(await checked.count(), 1);
  assert.equal(await checked.evaluate(el => getComputedStyle(el).color), "rgb(32, 33, 36)");
  await page.keyboard.press("Escape");
  await appearanceMenu.waitFor({ state: "hidden" });
  await waitForFocus(page, trigger(page));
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
    const early = await browser.newContext({ timezoneId: "America/New_York", colorScheme: "light" });
    try {
      const page = await early.newPage();
      await page.clock.setFixedTime(local("05:59:59"));
      await page.route(/\/assets\/index-[^/]+\.(?:css|js)$/, route => route.abort());
      const path = base.pathname === "/" ? "projects" : "?/projects";
      await page.goto(new URL(path, base).href);
      await verifyTheme(page, "dark");
      assert.equal(await page.locator("#root").evaluate(el => el.childElementCount), 0);
      assert.equal(new URL(page.url()).pathname, new URL("projects", base).pathname);
    } finally {
      await early.close();
    }
  }

  const context = await browser.newContext({ reducedMotion: "reduce", colorScheme: "dark" });
  try {
    const page = await context.newPage();
    const timezone = await context.newCDPSession(page);
    await timezone.send("Emulation.setTimezoneOverride", { timezoneId: "America/New_York" });
    await page.clock.install({ time: local("05:59:58") });
    await page.clock.pauseAt(local("05:59:59"));
    await page.goto(root.href);
    await ready(page);
    assert.equal(await page.evaluate(key => localStorage.getItem(key), themeKey), null);
    assert.match(await trigger(page).getAttribute("aria-label"), /Auto \(Dark now\)/);
    await verifyTheme(page, "dark");
    await page.evaluate(() => { window.themeQaDocument = true; });
    await page.clock.runFor(1000);
    await verifyTheme(page, "light");
    await page.clock.setSystemTime(local("17:59:59"));
    await page.evaluate(() => window.dispatchEvent(new Event("focus")));
    await page.clock.runFor(1000);
    await verifyTheme(page, "dark");
    assert.equal(await page.evaluate(() => window.themeQaDocument), true);
    await page.clock.setSystemTime(local("12:00:00"));
    await page.evaluate(() => document.dispatchEvent(new Event("visibilitychange")));
    await verifyTheme(page, "light");
    await page.clock.setSystemTime(local("00:00:00"));
    await page.evaluate(() => window.dispatchEvent(new Event("pageshow")));
    await verifyTheme(page, "dark");
    await page.clock.setSystemTime(local("06:01:00"));
    await page.clock.fastForward(60_000);
    await verifyTheme(page, "light");
    await timezone.send("Emulation.setTimezoneOverride", { timezoneId: "America/Los_Angeles" });
    await page.clock.fastForward(60_000);
    await verifyTheme(page, "dark");
    await timezone.detach();
  } finally {
    await context.close();
  }

  const manual = await browser.newContext({ timezoneId: "America/New_York", reducedMotion: "reduce" });
  try {
    const page = await manual.newPage();
    const other = await manual.newPage();
    await page.clock.setFixedTime(local("12:00:00"));
    await page.goto(root.href);
    await other.goto(root.href);
    await verifyTheme(page, "light");
    await verifyTheme(other, "light");
    await page.bringToFront();
    await trigger(page).press("Enter");
    assert.equal(await choice(page, "Auto").getAttribute("aria-checked"), "true");
    await waitForFocus(page, choice(page, "Auto"));
    await page.keyboard.press("ArrowDown");
    await waitForFocus(page, choice(page, "Light"));
    await page.keyboard.press("ArrowDown");
    await waitForFocus(page, choice(page, "Dark"));
    await page.keyboard.press("Space");
    await verifyTheme(page, "dark");
    await waitForFocus(page, trigger(page));
    await verifyTheme(other, "dark");
    await page.clock.setFixedTime(local("19:00:00"));
    await choose(other, "Light");
    await verifyTheme(other, "light");
    await verifyTheme(page, "light");
    await choose(other, "Auto");
    await verifyTheme(other, "dark");
    await page.getByRole("button", { name: "Appearance: Auto (Dark now)" }).waitFor();
    await choose(page, "Dark");
    await verifyTheme(other, "dark");
    await page.clock.setFixedTime(local("12:00:00"));
    await page.getByRole("link", { name: "Signal Daily", exact: true }).click();
    await page.waitForURL(new URL("newsletter", root).href);
    await verifyTheme(page, "dark");
    await page.reload();
    await verifyTheme(page, "dark");
    await page.goto(new URL("projects", root).href);
    await verifyTheme(page, "dark");
    await page.evaluate(key => localStorage.setItem(key, "System"), themeKey);
    await page.reload();
    await verifyTheme(page, "light");
    assert.match(await trigger(page).getAttribute("aria-label"), /Auto \(Light now\)/);
  } finally {
    await manual.close();
  }

  const unavailable = await browser.newContext({ timezoneId: "America/New_York", reducedMotion: "reduce" });
  try {
    await unavailable.addInitScript(() => {
      Object.defineProperty(window, "localStorage", { get() { throw new Error("QA storage disabled"); } });
    });
    const page = await unavailable.newPage();
    await page.clock.setFixedTime(local("19:00:00"));
    await page.goto(pages.href);
    await verifyTheme(page, "dark");
    await page.getByRole("button", { name: "Show certifications page 3" }).click();
    const carousel = page.locator('.credential-grid[data-page="3"]');
    await carousel.waitFor();
    const opened = page.locator(".chat-trigger");
    await opened.click();
    const input = page.getByRole("dialog").getByRole("textbox");
    await input.fill("What is Kaushik's email address?");
    await input.press("Enter");
    const message = page.getByRole("log").getByText(/kaushikyellanki@gmail\.com/);
    await message.waitFor();
    await input.fill("Unsent draft");
    const scroll = await page.evaluate(() => scrollY);
    const clickInViewport = async locator => {
      const { x, y, width, height } = await locator.boundingBox();
      await page.mouse.click(x + width / 2, y + height / 2);
    };
    // Send pointer input directly so Playwright does not scroll the sticky trigger into view.
    await clickInViewport(trigger(page));
    await choice(page, "Light").waitFor();
    await clickInViewport(choice(page, "Light"));
    await verifyTheme(page, "light");
    await waitForFocus(page, trigger(page));
    assert.equal(await input.inputValue(), "Unsent draft");
    assert.equal(await message.isVisible(), true);
    assert.equal(await carousel.isVisible(), true);
    assert.equal(await page.evaluate(() => scrollY), scroll);
    assert.equal(await trigger(page).evaluate(el => getComputedStyle(el).transitionDuration), "0s");
    await choose(page, "Auto");
    await verifyTheme(page, "dark");
  } finally {
    await unavailable.close();
  }
  console.log("Theme startup, scheduling, preferences, keyboard, synchronization and state preservation passed.");
}
