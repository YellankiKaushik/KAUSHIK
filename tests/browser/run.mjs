import { returningContext } from "./returning-visitor.mjs";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { join } from "node:path";
import { checkAmberContrast, checkThemeBehavior, checkThemeGeometry } from "./theme.mjs";
import { checkSignalFixture } from "./signal-fixture.mjs";
import { checkCometBehavior, observeComets } from "./comets.mjs";
import { checkContact } from "./contact.mjs";

const requireTool = createRequire(process.env.PORTFOLIO_QA_TOOLCHAIN
  ? join(process.env.PORTFOLIO_QA_TOOLCHAIN, "package.json") : import.meta.url);
const { chromium, devices, webkit } = requireTool("playwright");

const root = new URL(process.env.PORTFOLIO_ROOT_PREVIEW ?? "http://127.0.0.1:4174/");
const pages = new URL(process.env.PORTFOLIO_PAGES_PREVIEW ?? "http://127.0.0.1:4173/KAUSHIK/");
const sizes = [
  [1920, 1080], [1600, 900], [1440, 900], [1366, 768], [1280, 720],
  [1024, 768], [768, 1024], [390, 844], [360, 640], [320, 720],
];
const contentEdges = ["#experience", "#skills", "#projects", "#community", "#education", "#certifications", "#achievements", "#contact"];
const homeAnchors = ["#home", ...contentEdges];
const goto = async (page, path, base = root) => {
  const response = await page.goto(new URL(path, base).href);
  assert.ok(response?.ok(), `Preview request failed: ${path} (${response?.status()})`);
};
const heading = (page, name) => page.getByRole("heading", { level: 1, name, exact: true });

async function checkMobileNavigation(browser, device, viewport, base, theme, { reduced = false, extended = false } = {}) {
  const context = await returningContext(browser, { ...device, viewport, reducedMotion: reduced ? "reduce" : "no-preference" });
  try {
    await observeComets(context);
    await context.addInitScript(preference => {
      localStorage.setItem("kaushik:appearance", preference);
      const scrollIntoView = Element.prototype.scrollIntoView;
      window.qaAnchorScroll = null;
      Element.prototype.scrollIntoView = function (options) {
        if (this.id) window.qaAnchorScroll = [this.id, options?.behavior];
        return scrollIntoView.call(this, options);
      };
    }, theme);
    const page = await context.newPage();
    await goto(page, "#experience", base);
    await page.waitForFunction(() => document.activeElement?.id === "experience");
    await page.evaluate(() => document.fonts.ready.then(() => true));
    await page.locator(`html[data-theme="${theme}"]`).waitFor();
    if (!reduced) await page.waitForFunction(() => window.qaComets.frames >= 4);

    const summary = page.locator(".nav-menu summary");
    const open = page.locator(".nav-menu[open]");
    const link = id => page.locator(`.menu-list a[href$="#${id}"]`);
    const checkDestination = async id => {
      await page.waitForURL(new URL(`#${id}`, base).href);
      await open.waitFor({ state: "hidden" });
      await page.waitForFunction(section => {
        const target = document.getElementById(section);
        const header = document.querySelector(".site-header");
        if (!target || document.activeElement !== target) return false;
        const root = document.documentElement;
        const padding = parseFloat(getComputedStyle(root).scrollPaddingTop);
        const margin = parseFloat(getComputedStyle(target).scrollMarginTop);
        const expected = Math.min(Math.max(0, scrollY + target.getBoundingClientRect().top - padding - margin), root.scrollHeight - innerHeight);
        const top = target.querySelector("h1, h2")?.getBoundingClientRect().top ?? target.getBoundingClientRect().top;
        return Math.abs(scrollY - expected) <= 2 && top >= header.getBoundingClientRect().bottom - 1 && top < innerHeight &&
          document.querySelector(".menu-list a[aria-current]")?.hash === `#${section}` &&
          document.querySelector(".scroll-index-link[aria-current]")?.hash === `#${section}`;
      }, id);
    };
    const jump = async (id, tap = item => item.tap()) => {
      await summary.tap();
      await open.waitFor();
      await tap(link(id));
      await checkDestination(id);
    };

    for (const id of ["projects", "home", "skills", "contact", "education", "experience", "community", "achievements", "certifications"]) {
      if (id === "contact" && viewport.width > viewport.height && browser.browserType().name() === "chromium") {
        await jump(id, async item => {
          const point = await item.evaluate(anchor => {
            anchor.scrollIntoView({ block: "nearest", behavior: "instant" });
            const link = anchor.getBoundingClientRect();
            const assistant = document.querySelector(".chat-trigger").getBoundingClientRect();
            const left = Math.max(link.left, assistant.left);
            const right = Math.min(link.right, assistant.right);
            const top = Math.max(link.top, assistant.top);
            const bottom = Math.min(link.bottom, assistant.bottom);
            return right > left && bottom > top ? { x: (left + right) / 2, y: (top + bottom) / 2 } : null;
          });
          assert.ok(point, "Landscape Contact link should overlap the assistant launcher's bounds");
          await page.touchscreen.tap(point.x, point.y);
        });
      } else {
        await jump(id);
      }
      if (reduced) assert.deepEqual(await page.evaluate(() => window.qaAnchorScroll), [id, "instant"]);
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
    await page.waitForFunction(() => scrollY === 0);
    await jump("certifications");
    await page.goBack();
    await checkDestination("achievements");
    await page.goForward();
    await checkDestination("certifications");

    if (extended) {
      for (const [path, id] of [
        ["project/hazlo", "projects"], ["experience/uptoskills-ai-research", "experience"],
        ["challenges/prompt-wars", "achievements"], ["projects", "education"], ["newsletter", "contact"],
      ]) {
        await goto(page, path, base);
        await page.locator("main h1").waitFor();
        await jump(id);
      }

      await jump("experience");
      await summary.tap();
      await open.waitFor();
      await summary.focus();
      // Model a touch browser blurring the summary without focusing the link before click.
      await link("projects").evaluate(anchor => {
        anchor.addEventListener("mousedown", event => {
          if (!event.isTrusted) return;
          event.preventDefault();
          anchor.closest("details").querySelector("summary").blur();
          anchor.dataset.qaTouchBlur = "true";
        }, { once: true });
      });
      await link("projects").tap();
      await checkDestination("projects");
      assert.equal(await link("projects").getAttribute("data-qa-touch-blur"), "true");

      await jump("home");
      await summary.tap();
      await open.waitFor();
      const trigger = await summary.boundingBox();
      await link("contact").tap();
      await page.waitForFunction(() => window.qaAnchorScroll?.join(":") === "contact:smooth" && scrollY > 0);
      await summary.evaluate(element => {
        element.addEventListener("pointerdown", () => { window.qaScrollAtMenuOpen = scrollY; }, { once: true });
      });
      await page.touchscreen.tap(trigger.x + trigger.width / 2, trigger.y + trigger.height / 2);
      await open.waitFor();
      assert.equal(await page.evaluate(() => window.qaScrollAtMenuOpen > 0 &&
        document.getElementById("contact").getBoundingClientRect().top + scrollY - window.qaScrollAtMenuOpen > innerHeight), true);
      await link("skills").tap();
      await checkDestination("skills");

      await summary.tap();
      await open.waitFor();
      await page.touchscreen.tap(4, 150);
      await open.waitFor({ state: "hidden" });
      await summary.press("Enter");
      await open.waitFor();
      await page.keyboard.press("Tab");
      await page.waitForFunction(() => document.activeElement?.hash === "#home");
      await page.keyboard.press("Escape");
      assert.equal(await summary.evaluate(el => !el.parentElement.open && document.activeElement === el), true);
      await summary.press("Enter");
      await page.keyboard.press("Shift+Tab");
      assert.equal(await page.locator(".brand").evaluate(el => document.activeElement === el), true);
      await open.waitFor({ state: "hidden" });
      await summary.click();
      await link("education").click();
      await checkDestination("education");
      await summary.press("Enter");
      await page.keyboard.press("Tab");
      await page.keyboard.press("Enter");
      await checkDestination("home");
      await summary.tap();
      await open.waitFor();
      await page.setViewportSize({ width: 1440, height: 900 });
      await open.waitFor({ state: "detached" });
      await page.setViewportSize(viewport);
      assert.equal(await summary.evaluate(el => el.parentElement.open), false);
    }
    console.log(`Mobile navigation ${browser.browserType().name()} ${viewport.width}x${viewport.height} ${theme} ${base.pathname}: all nine anchors passed${reduced ? " with reduced motion" : ""}.`);
  } finally {
    await context.close();
  }
}

async function checkHomepageRecords(page) {
  for (const [selector, count] of [
    [".hero .social-link", 3], ["#experience .experience-card", 5],
    ["#skills .skills-category", 9], ["#skills .skills-pills li", 71],
    ["#projects .project-feature", 6], ["#education .education-card", 3],
    ["#achievements .achievement-card:visible", 4], ["#writing", 0], [".site-footer #contact.footer-contact-expanded a[href^='mailto:']", 1],
  ]) {
    assert.equal(await page.locator(selector).count(), count, selector);
  }
  const profiles = page.locator(".hero .social-link");
  const profile = profiles.first();
  await profile.hover();
  assert.notEqual(await profile.evaluate(link => getComputedStyle(link).boxShadow), "none");
  await page.mouse.move(4, 4);
  await profile.press("Tab");
  assert.equal(await profiles.nth(1).evaluate(link => link.matches(":focus-visible")), true);
  assert.notEqual(await profiles.nth(1).evaluate(link => getComputedStyle(link).boxShadow), "none");
}

async function checkWritingAndFooter(page, base) {
  await goto(page, "projects", base);
  await goto(page, "#writing", base);
  await page.waitForURL(new URL("writing", base).href);
  const title = heading(page, "Technical Writing and Reflections");
  await title.waitFor();
  assert.equal(await page.locator(".publication-card").count(), 9);
  const publication = page.locator(".publication-card").first();
  assert.ok(await publication.evaluate(card => card.querySelector(".record-title").getBoundingClientRect().width >= card.getBoundingClientRect().width * .6));
  assert.equal(await page.locator('link[rel="canonical"]').getAttribute("href"), "https://kaaush.vercel.app/writing");
  await page.reload();
  await title.waitFor();
  const footer = page.getByRole("navigation", { name: "Footer navigation" });
  assert.equal(await footer.getByRole("link").count(), 16);
  assert.equal(await footer.getByRole("link", { name: "Signal Daily", exact: true }).getAttribute("href"), "https://yellankikaushik.github.io/AI-el-bolet-n/");
  assert.equal(await footer.getByRole("link", { name: "Latest newsletter on portfolio" }).getAttribute("href"), new URL("newsletter", base).pathname);
  await checkA11y(page, `${base.pathname} writing and footer`);
  await footer.getByRole("link", { name: "Get in Touch" }).click();
  await page.waitForURL(new URL("#contact", base).href);
  await page.waitForFunction(() => document.activeElement?.id === "contact");
  assert.equal(await page.locator(".site-footer #contact").count(), 1);
  assert.ok(await page.locator("#contact h2").evaluate(el => el.getBoundingClientRect().top >= document.querySelector(".site-header").getBoundingClientRect().bottom));
  await footer.getByRole("link", { name: "Technical Writing" }).click();
  await title.waitFor();
  await page.waitForFunction(() => document.activeElement?.hasAttribute("data-route-heading"));
  await page.goBack();
  await page.waitForURL(new URL("#contact", base).href);
  await page.goForward();
  await title.waitFor();
  await page.getByRole("button", { name: "Back to Top" }).press("Enter");
  await page.waitForFunction(() => scrollY === 0 && document.activeElement?.hasAttribute("data-route-heading"));
  await goto(page, "project/carbon-iq", base);
  const capture = page.locator(".project-figure img");
  await capture.scrollIntoViewIfNeeded();
  await page.waitForFunction(() => document.querySelector(".project-figure img")?.naturalWidth > 0);
  assert.equal(await capture.getAttribute("src"), new URL("projects/carbon-iq/live.webp", base).pathname);
}

async function checkEducationLinks(page, base) {
  const header = page.locator(".site-header");
  const desktop = await page.locator(".nav-links").isVisible();
  const menu = header.locator(".nav-menu summary");
  const links = header.locator(desktop ? ".nav-links a" : ".menu-list a");
  const education = links.filter({ hasText: /^Education$/ });
  const order = ["Home", "Experience", "Skills", "Projects", "Events", "Education", "Certificates", "Achievements", "Contact"];
  for (const route of ["", "project/carbon-iq", "event/codex-meetup-hyderabad-2026", "writing", "experience",
    "experience/uptoskills-ai-research", "newsletter"]) {
    await goto(page, route, base);
    await page.locator("[data-route-heading]").waitFor();
    if (!desktop) await menu.press("Enter");
    assert.deepEqual(await links.allTextContents(), order);
    assert.equal(await header.getByRole("link", { name: "Signal Daily", exact: true }).getAttribute("href"), "https://yellankikaushik.github.io/AI-el-bolet-n/");
    assert.equal(await page.getByRole("navigation", { name: "Footer navigation" }).getByRole("link", { name: "Signal Daily", exact: true }).getAttribute("href"), "https://yellankikaushik.github.io/AI-el-bolet-n/");
    assert.equal(await education.getAttribute("href"), new URL("#education", base).pathname + "#education");
    await education.press("Enter");
    await page.waitForURL(new URL("#education", base).href);
    await page.waitForFunction(() => document.activeElement?.id === "education");
    await page.waitForFunction(selector => document.querySelector(`${selector} a[href$="#education"]`)?.getAttribute("aria-current") === "location",
      desktop ? ".nav-links" : ".menu-list");
    assert.ok(await page.locator("#education h2").evaluate(el => el.getBoundingClientRect().top >= document.querySelector(".site-header").getBoundingClientRect().bottom));
    if (desktop) await page.locator('.scroll-index-link[aria-current][href$="#education"]').waitFor();
    if (route) {
      await page.goBack();
      await page.waitForURL(new URL(route, base).href);
      await page.goForward();
      await page.waitForURL(new URL("#education", base).href);
      await page.waitForFunction(() => document.activeElement?.id === "education");
    }
    await header.getByRole("link", { name: "Kaushik Yellanki home" }).click();
    await page.waitForURL(new URL("#home", base).href);
  }
}

async function checkLayout(page, width, height) {
  await goto(page, "");
  await heading(page, "Kaushik Yellanki").waitFor();
  await page.evaluate(() => document.fonts.ready.then(() => true));
  const layout = await page.evaluate(sections => {
    const rect = selector => document.querySelector(selector).getBoundingClientRect();
    const timing = performance.getEntriesByType("navigation")[0];
    return {
      window: [innerWidth, innerHeight],
      scrollWidth: document.documentElement.scrollWidth,
      experienceTop: rect("#experience h2").top,
      heroCopyBottom: rect(".hero-utilities").bottom,
      reelBottom: rect(".hero-media-frame").bottom,
      edges: sections.map(section => {
        const { left, right } = rect(section === "#contact" ? section : `${section} > .wrap`);
        return [left, right];
      }),
      domContentLoadedMs: timing.domContentLoadedEventEnd,
    };
  }, contentEdges);
  assert.deepEqual(layout.window, [width, height]);
  assert.ok(layout.scrollWidth <= width, `Horizontal overflow at ${width}px`);
  for (const [left, right] of layout.edges) {
    assert.ok(Math.abs(left - layout.edges[0][0]) < 1 && Math.abs(right - layout.edges[0][1]) < 1,
      `Section edges differ at ${width}px`);
  }
  if (width >= 1024) {
    assert.ok(layout.experienceTop >= height, `Experience appears at the first fold at ${width}×${height}`);
    assert.ok(Math.max(layout.heroCopyBottom, layout.reelBottom) <= height, `Hero spills below the fold at ${width}×${height}`);
  }
  console.log(`Layout ${width}×${height}: Experience y=${Math.round(layout.experienceTop)}, DOM ready ${Math.round(layout.domContentLoadedMs)} ms`);
}

async function checkA11y(page, label, scope) {
  const { AxeBuilder } = requireTool("@axe-core/playwright");
  const builder = new AxeBuilder({ page });
  if (scope) builder.include(scope);
  const { violations } = await builder.analyze();
  const items = violations.map(({ id, impact }) => ({ id, impact }));
  console.log(`Accessibility ${label}: ${JSON.stringify(items)}`);
  assert.deepEqual(items.filter(({ impact }) => impact === "serious" || impact === "critical"), []);
  assert.deepEqual(items.filter(({ id }) => [
    "landmark-banner-is-top-level", "landmark-no-duplicate-banner", "landmark-unique",
  ].includes(id)), []);
}

async function checkNavigationAndRoutes(page) {
  await goto(page, "");
  const rail = page.getByRole("navigation", { name: "Homepage scroll index" });
  assert.equal(await rail.getByRole("link").count(), homeAnchors.length);
  assert.deepEqual(await rail.getByRole("link").evaluateAll(links => links.map(link => new URL(link.href).hash)), homeAnchors);
  const experience = rail.getByRole("link", { name: "Experience", exact: true });
  await experience.focus();
  assert.equal(await experience.evaluate(el => el.matches(":focus-visible")), true);
  await experience.press("Enter");
  await page.waitForURL("**/#experience");
  await page.waitForFunction(() => document.activeElement?.id === "experience");
  await page.waitForFunction(() => document.querySelector(".scroll-index-link[aria-current]")?.getAttribute("aria-label") === "Experience");
  const initialScroll = await page.evaluate(() => scrollY);
  const railArea = await rail.locator(".scroll-index-track").boundingBox();
  await page.mouse.move(railArea.x + railArea.width / 2, railArea.y + railArea.height * 0.15);
  await page.mouse.down();
  await page.mouse.move(railArea.x + railArea.width / 2, railArea.y + railArea.height * 0.85, { steps: 8 });
  await page.mouse.up();
  await page.waitForFunction(y => scrollY > y + 100, initialScroll);

  for (const anchor of homeAnchors) {
    await rail.locator(`a[href$="${anchor}"]`).click();
    await page.waitForURL(new URL(anchor, root).href);
    await page.waitForFunction(id => document.activeElement?.id === id, anchor.slice(1));
  }
  await page.locator(".nav-links").getByRole("link", { name: "Projects", exact: true }).click();
  await page.waitForFunction(() => document.querySelector(".nav-links a[aria-current]")?.textContent === "Projects");
  await page.locator("#projects").getByRole("link", { name: "Read case study for Hazlo" }).click();
  await heading(page, "Hazlo").waitFor();
  await page.getByRole("link", { name: "Selected work", exact: true }).click();
  await page.waitForFunction(() => document.activeElement?.id === "projects");

  await page.getByRole("link", { name: "Explore More of My Work" }).click();
  await heading(page, "All Projects").waitFor();
  assert.equal(await page.locator(".archive-grid .project-feature").count(), 45);
  assert.equal(await rail.count(), 0);
  const caseStudy = page.locator("#archive-hazlo");
  await caseStudy.scrollIntoViewIfNeeded();
  const archiveOffset = await page.evaluate(() => scrollY);
  await caseStudy.click();
  await heading(page, "Hazlo").waitFor();
  await page.getByRole("link", { name: "Back to All Projects" }).click();
  await heading(page, "All Projects").waitFor();
  await page.waitForFunction(() => document.activeElement?.id === "archive-hazlo");
  await page.waitForFunction(offset => Math.abs(scrollY - offset) <= 2, archiveOffset);
  await page.goForward();
  await heading(page, "Hazlo").waitFor();
  await page.goBack();
  await heading(page, "All Projects").waitFor();
  await page.reload();
  await heading(page, "All Projects").waitFor();
  await checkA11y(page, "project archive");

  await goto(page, "newsletter");
  await heading(page, "Signal Daily").waitFor();
  assert.equal(await page.locator("#contact").count(), 0);
  const subscription = page.getByRole("button", { name: "Subscribe" });
  if (await subscription.count()) {
    assert.match(await page.locator("form").filter({ has: subscription }).getAttribute("action"), /^https:\/\/buttondown\.com\//);
  }
  await checkA11y(page, "newsletter");
  await goto(page, "newsletter/qa-missing-edition");
  await heading(page, "Edition not found").waitFor();
  assert.equal(await page.locator("#contact").count(), 0);
  await page.waitForFunction(() => !document.querySelector('link[rel="canonical"]'));

  const siteNav = page.locator(".nav-links");
  await siteNav.getByRole("link", { name: "Contact", exact: true }).click();
  await page.waitForURL("**/#contact");
  await page.waitForFunction(() => document.activeElement?.id === "contact");
}

async function checkDirectRoutes(page, base) {
  await page.addInitScript(() => {
    window.qaRoutePolicyViolations = [];
    document.addEventListener("securitypolicyviolation", event => {
      window.qaRoutePolicyViolations.push([event.disposition, event.effectiveDirective]);
    });
  });
  const assertPolicy = async (response, path) => {
    if (base === root) assert.ok(response?.headers()["content-security-policy"], path);
    await page.evaluate(() => document.fonts.ready.then(() => true));
    assert.deepEqual(await page.evaluate(() => window.qaRoutePolicyViolations), [], path);
  };
  const loadAndRefresh = async (path, title) => {
    const response = await page.goto(new URL(path, base).href);
    assert.ok(response?.ok(), `Preview request failed: ${path} (${response?.status()})`);
    await heading(page, title).waitFor();
    await assertPolicy(response, path);
    const refreshed = await page.reload();
    assert.ok(refreshed?.ok(), `Preview refresh failed: ${path} (${refreshed?.status()})`);
    await heading(page, title).waitFor();
    await assertPolicy(refreshed, path);
  };
  const details = (links, label) => links.evaluateAll((items, prefix) => items.map(link => [
    link.href, link.getAttribute("aria-label").slice(prefix.length),
  ]), label);
  await goto(page, "", base);
  await heading(page, "Kaushik Yellanki").waitFor();
  const featuredRoles = await details(page.locator("#experience").getByRole("link", { name: /^View details for / }), "View details for ");
  assert.equal(featuredRoles.length, 4);
  await loadAndRefresh("experience", "My professional journey");
  const challengeOverview = new URL("experience/challenge-participation", base).href;
  const experienceLinks = await details(page.locator("main").getByRole("link", { name: /^Read about / }), "Read about ");
  assert.equal(experienceLinks.length, 9);
  assert.ok(experienceLinks.some(([href]) => href === challengeOverview));
  const roles = experienceLinks.filter(([href]) => href !== challengeOverview);
  for (const [featuredHref, featuredTitle] of featuredRoles) {
    assert.ok(roles.some(([href, title]) => href === featuredHref && title === featuredTitle), featuredTitle);
  }
  await goto(page, "projects", base);
  await heading(page, "All Projects").waitFor();
  const projects = await details(page.locator(".archive-grid").getByRole("link", { name: /^Read case study for / }), "Read case study for ");
  assert.equal(projects.length, 45);
  await goto(page, "experience/challenge-participation", base);
  await heading(page, "Challenges & participation").waitFor();
  await page.waitForFunction(() => document.querySelector('link[rel="canonical"]')?.href ===
    "https://kaaush.vercel.app/experience/challenge-participation");
  const challenges = await details(page.locator("main").getByRole("link", { name: /^Read details for / }), "Read details for ");
  assert.ok(challenges.length > 1);
  for (const [path, title] of [
    ["projects", "All Projects"], ...projects, ...roles,
    ["experience/challenge-participation", "Challenges & participation"], ...challenges,
    ["newsletter", "Signal Daily"],
    ["newsletter/qa-missing-edition", "Edition not found"],
    ["qa-missing-page", "Page not found"],
  ]) {
    await loadAndRefresh(path, title);
  }
  await page.waitForFunction(() => document.title === "Page not found | Kaushik Yellanki" &&
    document.querySelector('meta[name="robots"]')?.content === "noindex" &&
    !document.querySelector('link[rel="canonical"], meta[property="og:url"]'));
  await page.getByRole("link", { name: /Return to portfolio/ }).click();
  await page.waitForFunction(() => document.querySelector('link[rel="canonical"]')?.href === "https://kaaush.vercel.app/" &&
    !document.querySelector('meta[name="robots"]'));
  console.log(`Direct load, refresh and CSP checks at ${base.pathname}: ${projects.length} case studies, ${roles.length} experience details, ${challenges.length} challenge details`);
}

async function checkProjectDiscovery(page, base) {
  await goto(page, "projects?sort=az", base);
  await heading(page, "All Projects").waitFor();
  const archive = page.locator(".project-archive");
  const search = archive.getByRole("searchbox", { name: "Search projects" });
  const cards = archive.locator(".archive-grid article");
  const results = archive.getByRole("status");
  const waitForCount = count => page.waitForFunction(expected =>
    document.querySelector('.project-archive [role="status"]')?.textContent === expected, `${count} of 45 projects`);
  assert.equal(await cards.count(), 45);
  assert.equal(await results.textContent(), "45 of 45 projects");
  await archive.locator(".project-filters > summary").press("Enter");
  await archive.locator(".project-filter-group > summary").filter({ hasText: "Specialization" }).press("Enter");
  const agentFilter = archive.getByRole("checkbox", { name: /^Agentic systems/ });
  await agentFilter.click();
  await page.waitForURL(url => url.searchParams.get("specialty") === "agents");
  // The URL can update before React commits the archive's controlled inputs.
  await agentFilter.and(page.locator(":checked")).waitFor();
  await page.waitForFunction(() => {
    const count = document.querySelectorAll(".archive-grid article").length;
    return count > 1 && count < 45;
  });
  await archive.locator(".project-filter-group > summary").filter({ hasText: "Origin" }).press("Enter");
  const hackathonFilter = archive.getByRole("checkbox", { name: /^Hackathon & buildathon/ });
  await hackathonFilter.click();
  await page.waitForURL(url => url.searchParams.get("origin") === "hackathon");
  await waitForCount(1);
  assert.equal(await hackathonFilter.isChecked(), true);
  assert.equal(await results.textContent(), "1 of 45 projects");
  assert.match(await cards.first().innerText(), /LoadGuard 3D/);
  await search.fill("  LoadGuard  ");
  await page.waitForURL(url => url.searchParams.get("q")?.trim() === "LoadGuard");
  assert.equal(await results.textContent(), "1 of 45 projects");
  const filteredUrl = page.url();
  const appearance = page.getByRole("switch", { name: "Dark mode" });
  const before = await appearance.getAttribute("aria-checked");
  await appearance.press("Space");
  await appearance.and(page.locator(`[aria-checked="${before !== "true"}"]`)).waitFor();
  assert.equal(page.url(), filteredUrl);
  assert.equal(await search.inputValue(), "  LoadGuard  ");
  assert.equal(await agentFilter.isChecked(), true);
  assert.equal(await hackathonFilter.isChecked(), true);
  assert.equal(await results.textContent(), "1 of 45 projects");
  await appearance.press("Space");
  await archive.getByRole("link", { name: "Read case study for LoadGuard 3D" }).click();
  await heading(page, "LoadGuard 3D").waitFor();
  await page.getByRole("navigation", { name: "On this page" }).getByRole("link", { name: "Workflow", exact: true }).press("Enter");
  await page.waitForURL(url => url.hash === "#workflow");
  await page.waitForFunction(() => document.activeElement?.id === "workflow");
  assert.equal(await page.locator(".project-study-flow ol li").count(), 5);
  await appearance.press("Space");
  assert.equal(new URL(page.url()).hash, "#workflow");
  await appearance.press("Space");
  await page.getByRole("link", { name: "Back to All Projects" }).click();
  await page.waitForURL(filteredUrl);
  await page.waitForFunction(() => document.activeElement?.id === "archive-loadguard-3d");
  await archive.getByRole("button", { name: "Remove Origin filter Hackathon & buildathon" }).click();
  await page.waitForURL(url => !url.searchParams.has("origin"));
  await archive.getByRole("button", { name: "Remove Origin filter Hackathon & buildathon" }).waitFor({ state: "detached" });
  await page.goBack();
  await page.waitForURL(filteredUrl);
  await archive.getByRole("button", { name: "Remove Origin filter Hackathon & buildathon" }).waitFor();
  await search.fill("no such engineering project xyz");
  await archive.getByRole("heading", { name: "No matching projects" }).waitFor();
  assert.equal(await results.textContent(), "0 of 45 projects");
  await archive.getByRole("button", { name: "Reset search and filters" }).click();
  await page.waitForURL(url => !url.search);
  await waitForCount(45);
  assert.equal(await results.textContent(), "45 of 45 projects");
  await archive.getByRole("combobox", { name: "Sort by" }).selectOption("za");
  await page.waitForURL(url => url.searchParams.get("sort") === "za");
  await page.waitForFunction(() => document.querySelector(".archive-grid .project-name")?.textContent === "WishList");
  assert.match(await cards.first().innerText(), /WishList/);
  await archive.getByRole("combobox", { name: "Sort by" }).selectOption("oldest");
  await page.waitForURL(url => url.searchParams.get("sort") === "oldest");
  await page.waitForFunction(() => document.querySelector(".archive-grid .project-name")?.textContent === "Winequality");
  assert.match(await cards.first().innerText(), /Winequality/);
  assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
  await checkA11y(page, "project archive controls");
  for (const [path, title] of [["kisaan-niti-ai", "Kisaan-Niti-AI"], ["nasiko-toolzip", "Nasiko ToolZip Contribution"],
    ["google-product-analysis", "Public Interest Analysis of Google Products"], ["vishwas-khata", "Vishwas Khata"]]) {
    await goto(page, `project/${path}`, base);
    await heading(page, title).waitFor();
    assert.equal(await page.locator("main img").count(), path === "kisaan-niti-ai" ? 1 : 0);
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true);
    if (path === "vishwas-khata") {
      await page.waitForFunction(() => document.querySelector('meta[name="robots"]')?.content === "noindex");
      assert.equal(await page.locator('link[rel="canonical"]').count(), 0);
    }
  }
  await checkA11y(page, "project detail");
}

async function checkAssistant(page, base) {
  await goto(page, "", base);
  const inferenceRequests = [];
  const transmittedCanaries = [];
  const canary = "QA_VISITOR_CANARY_202612";
  page.on("request", req => {
    const url = new URL(req.url());
    if (url.pathname === "/api/portfolio-chat" || /openrouter|openai|anthropic/.test(url.hostname)) inferenceRequests.push(url.pathname);
    if (req.url().includes(canary) || req.postData()?.includes(canary)) transmittedCanaries.push(url.pathname);
  });
  const launcher = page.locator(".chat-trigger");
  await launcher.press("Enter");
  const dialog = page.getByRole("dialog");
  await dialog.waitFor();
  assert.equal(await dialog.locator(".chat-close").evaluate(el => document.activeElement === el), true);
  const input = dialog.getByRole("textbox");
  await input.fill("What is Kaushik's email address?");
  await input.press("Enter");
  await dialog.getByRole("log").getByText(/kaushikyellanki@gmail\.com/).waitFor();
  assert.deepEqual(inferenceRequests, []);
  await dialog.getByRole("button", { name: "Recruiter summary of Kaushik" }).click();
  await dialog.locator(".chat-message").last().filter({ hasText: /AGROGUIA/ }).waitFor();
  await input.fill("Explain Hazlo's architecture " + canary);
  await input.press("Enter");
  const architectureHref = new URL("project/hazlo#architecture", base).pathname + "#architecture";
  const latestAnswer = dialog.locator(".chat-message").last();
  await latestAnswer.filter({ hasText: /immutable entry snapshot/i }).waitFor();
  const sources = latestAnswer.getByRole("list", { name: "Public sources" });
  await sources.getByRole("link", { name: "Architecture" }).and(page.locator(`a[href="${architectureHref}"]`)).waitFor();
  await dialog.getByRole("button", { name: "Clear conversation" }).click();
  assert.equal(await dialog.locator(".chat-message").count(), 1);
  assert.deepEqual(inferenceRequests, []);
  assert.deepEqual(transmittedCanaries, []);
  await input.and(page.locator(":enabled")).waitFor();
  assert.equal(await input.isEnabled(), true);
  if (base.pathname !== "/") {
    await input.focus();
    const keyboardLayout = await dialog.evaluate(panel => {
      const viewport = window.visualViewport;
      Object.defineProperty(viewport, "height", { configurable: true, value: 280 });
      viewport.dispatchEvent(new Event("resize"));
      const bounds = panel.getBoundingClientRect();
      const inputBounds = panel.querySelector("textarea").getBoundingClientRect();
      const short = panel.closest(".chat-widget").hasAttribute("data-short-keyboard");
      Reflect.deleteProperty(viewport, "height");
      viewport.dispatchEvent(new Event("resize"));
      return { short, bottom: bounds.bottom, inputBottom: inputBounds.bottom };
    });
    assert.equal(keyboardLayout.short, true);
    assert.ok(keyboardLayout.bottom <= 280 && keyboardLayout.inputBottom <= 280);
  }
  await checkA11y(page, `assistant ${base.pathname}`);
  await input.press("Escape");
  await dialog.waitFor({ state: "hidden" });
  assert.equal(await launcher.evaluate(el => document.activeElement === el), true);
}

async function checkMotionAndCredentials(page) {
  await goto(page, "");
  const track = page.locator(".hero-rotation-track");
  assert.equal(await track.locator("span").count(), 5);
  const activeStatement = () => track.evaluate(el => {
    const transform = getComputedStyle(el).transform;
    if (transform === "none") return 0;
    const offset = Math.abs(new DOMMatrixReadOnly(transform).m42);
    return Math.round(offset / (el.offsetHeight / 5));
  });
  const statements = new Set();
  for (let i = 0; i < 24 && statements.size < 4; i++) {
    statements.add((await activeStatement()) % 4);
    await page.waitForTimeout(500);
  }
  assert.equal(statements.size, 4);

  const video = page.locator(".hero-media video");
  await page.waitForFunction(() => {
    const media = document.querySelector(".hero-media video");
    return media && media.readyState >= 2 && !media.paused;
  });
  await page.getByRole("button", { name: "Pause video", exact: true }).click();
  assert.equal(await video.evaluate(el => el.paused), true);
  await page.getByRole("button", { name: "Play video", exact: true }).click();
  await page.waitForFunction(() => !document.querySelector(".hero-media video").paused);
  await video.evaluate(media => { media.dataset.qaPlaying = "true"; });
  await page.locator(".theme-trigger").click();
  await page.locator('html[data-theme="dark"]').waitFor();
  assert.equal(await video.evaluate(media => !media.paused && media.dataset.qaPlaying === "true"), true);
  await page.locator(".theme-trigger").click();
  await page.locator('html[data-theme="light"]').waitFor();

  const carousel = page.locator(".credential-carousel");
  const grid = carousel.locator(".credential-grid");
  const pageNumber = async () => Number(await grid.getAttribute("data-page"));
  const waitForPage = pageIndex => grid.and(page.locator(`[data-page="${pageIndex}"]`)).waitFor({ timeout: 4500 });
  await carousel.scrollIntoViewIfNeeded();
  await page.mouse.move(4, 4);
  let previous = await pageNumber();
  const initialHeight = (await carousel.boundingBox()).height;
  const started = performance.now();
  for (let i = 0; i < 12; i++) {
    previous = (previous % 4) + 1;
    await waitForPage(previous);
    const height = (await carousel.boundingBox()).height;
    assert.ok(Math.abs(height - initialHeight) <= 2, "Credential carousel height changed");
  }
  const elapsed = performance.now() - started;
  assert.ok(elapsed >= 21_000 && elapsed <= 34_000, `12 carousel advances took ${Math.round(elapsed)} ms`);
  console.log(`Three certificate rotations completed in ${Math.round(elapsed)} ms`);

  await carousel.hover();
  previous = await pageNumber();
  await page.waitForTimeout(2350);
  assert.equal(await pageNumber(), previous, "Carousel advanced while hovered");
  await page.getByRole("button", { name: "Pause certificate slideshow" }).click();
  assert.equal(await page.getByRole("button", { name: "Play certificate slideshow" }).count(), 1);
  const credentialLinks = new Set();
  const experienceLinks = new Set();
  for (let i = 1; i <= 4; i++) {
    const control = page.getByRole("button", { name: `Show certifications page ${i}` });
    await control.press("Enter");
    await waitForPage(i);
    assert.equal(await control.evaluate(el => document.activeElement === el), true);
    const links = await grid.getByRole("link").evaluateAll(nodes => nodes.map(link => link.href));
    assert.equal(links.length, i === 4 ? 3 : 4);
    for (const link of links) {
      const url = new URL(link);
      if (url.origin === root.origin) {
        experienceLinks.add(url.href);
      } else {
        assert.equal(url.protocol, "https:");
      }
      credentialLinks.add(link);
    }
  }
  assert.equal(credentialLinks.size, 15);
  assert.deepEqual(experienceLinks, new Set([
    "experience/wipro-talentnext-dotnet",
    "experience/forage-tata-data-visualisation",
    "experience/forage-deloitte-data-analytics",
    "experience/edunet-ai-engineer",
    "experience/kaggle-ai-agents-intensive-2026",
  ].map(path => new URL(path, root).href)));

  const area = await carousel.locator(".credential-window").boundingBox();
  await page.mouse.move(area.x + area.width * 0.65, area.y + 40);
  await page.mouse.down();
  await page.mouse.move(area.x + area.width * 0.36, area.y + 40, { steps: 8 });
  await page.mouse.up();
  await waitForPage(1);
  await page.getByRole("button", { name: "Play certificate slideshow" }).click();
  previous = await pageNumber();
  await page.mouse.move(4, 4);
  await page.waitForTimeout(2350);
  assert.equal(await pageNumber(), previous, "Carousel advanced while a control had focus");
  await page.evaluate(() => { document.activeElement.blur(); window.scrollTo(0, 0); });
  await page.waitForTimeout(2350);
  assert.equal(await pageNumber(), previous, "Carousel advanced while offscreen");
  await carousel.scrollIntoViewIfNeeded();
  await waitForPage((previous % 4) + 1);

  const other = await page.context().newPage();
  try {
    await other.bringToFront();
    if (await page.evaluate(() => document.hidden)) {
      previous = await pageNumber();
      await other.waitForTimeout(2350);
      assert.equal(await pageNumber(), previous, "Carousel advanced in background");
      await page.bringToFront();
      await waitForPage((previous % 4) + 1);
    } else {
      console.log("Background-tab visibility test unavailable in this browser mode.");
    }
  } finally {
    await other.close();
  }
}

async function checkTouchSwipe(page) {
  const viewport = page.locator(".credential-window");
  await viewport.scrollIntoViewIfNeeded();
  const area = await viewport.boundingBox();
  const session = await page.context().newCDPSession(page);
  try {
    const y = Math.round(area.y + 45);
    const x = Math.round(area.x + area.width * 0.8);
    await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x, y }] });
    for (let i = 1; i <= 5; i++) {
      await session.send("Input.dispatchTouchEvent", {
        type: "touchMove",
        touchPoints: [{ x: Math.round(x - (area.width / 10) * i), y }],
      });
    }
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await page.locator('.credential-grid[data-page="2"]').waitFor();
  } finally {
    await session.detach();
  }
}

async function checkPortraitFallback(page) {
  let attempts = 0;
  await page.route("**/media/personal-reel.mp4", route => {
    attempts++;
    return route.abort();
  });
  await goto(page, "");
  await heading(page, "Kaushik Yellanki").waitFor();
  await page.waitForFunction(() => document.querySelector(".hero-media img")?.naturalWidth > 0);
  assert.equal(await page.locator(".hero-media video").getAttribute("src"), null);
  assert.equal(attempts, 0, "Reduced motion must not request the reel on its own");
  await page.getByRole("button", { name: "Play video", exact: true }).click();
  await page.locator(".hero-media video").waitFor({ state: "detached" });
  assert.ok(attempts > 0);
  const portrait = page.getByRole("img", { name: "Kaushik Yellanki", exact: true });
  await portrait.waitFor();
  await page.waitForFunction(() => document.querySelector(".hero-media img")?.naturalWidth > 0);
  await page.unroute("**/media/personal-reel.mp4");
}

async function checkNavigationAndLoading(browser) {
  const context = await returningContext(browser, { viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
  try {
    const page = await context.newPage();
    await context.addInitScript(() => {
      localStorage.setItem("kaushik:appearance", "dark");
      Object.defineProperty(navigator, "connection", { configurable: true, value: { saveData: true } });
      window.qaPolicyViolations = [];
      window.qaScrollBehaviors = [];
      document.addEventListener("securitypolicyviolation", event => window.qaPolicyViolations.push(event.violatedDirective));
      const original = Element.prototype.scrollIntoView;
      Element.prototype.scrollIntoView = function (options) {
        if (this.id) window.qaScrollBehaviors.push([this.id, options?.behavior]);
        return original.call(this, options);
      };
    });
    const response = await page.goto(root.href);
    assert.ok(response?.ok());
    assert.ok(response.headers()["content-security-policy"]?.includes("frame-ancestors 'none'"));
    await heading(page, "Kaushik Yellanki").waitFor();
    assert.equal(await page.locator(".hero-media video").getAttribute("src"), null);
    assert.equal(await page.evaluate(() => performance.getEntriesByType("resource").some(entry => entry.name.includes("portfolioChatbotEngine-"))), false);

    const skip = page.getByRole("link", { name: "Skip to content" });
    await page.keyboard.press("Tab");
    assert.equal(await skip.evaluate(link => document.activeElement === link && link.matches(":focus-visible")), true);
    await page.keyboard.press("Enter");
    await page.waitForFunction(() => document.activeElement?.id === "main-content");

    const rail = page.getByRole("navigation", { name: "Homepage scroll index" });
    const education = rail.getByRole("link", { name: "Education", exact: true });
    await education.focus();
    await education.press("Enter");
    await page.waitForFunction(() => scrollY >= 600 &&
      window.qaScrollBehaviors.some(([id, behavior]) => id === "education" && behavior === "smooth"));
    // Wheel injection can return before scrolling settles. Arm the completion check
    // on the wheel event so an earlier scrollend cannot release the second jump.
    await page.evaluate(() => {
      window.qaEducationWheelFinished = false;
      document.addEventListener("wheel", () => {
        document.addEventListener("scrollend", () => {
          window.qaEducationWheelFinished = true;
        }, { once: true });
      }, { capture: true, once: true, passive: true });
    });
    await page.mouse.wheel(0, -600);
    await page.waitForFunction(() => window.qaEducationWheelFinished &&
      scrollY < document.querySelector("#education").offsetTop - 150);
    await education.press("Enter");
    await page.waitForFunction(() => document.querySelector(".nav-links [aria-current]")?.textContent === "Education" &&
      document.querySelector(".scroll-index-link[aria-current]")?.getAttribute("aria-label") === "Education");
    assert.equal(await page.evaluate(() => document.activeElement?.id), "education");

    const first = rail.getByRole("link", { name: "Home", exact: true });
    await first.focus();
    await first.press("End");
    assert.equal(await page.evaluate(() => document.activeElement?.getAttribute("aria-label")), "Get in Touch");
    await page.goto(new URL("#about", root).href);
    await page.waitForURL(new URL("#home", root).href);
    await page.waitForFunction(() => window.qaScrollBehaviors.some(([id, behavior]) => id === "home" && behavior === "instant"));
    assert.deepEqual(await page.evaluate(() => window.qaPolicyViolations), []);
    console.log("Navigation intent, repeated anchors, Education active state, keyboard rail, save-data and Report-Only CSP passed.");
  } finally {
    await context.close();
  }

  const failure = await returningContext(browser, { reducedMotion: "reduce" });
  try {
    const page = await failure.newPage();
    await page.route("**/assets/ProjectsArchive-*.js", route => route.abort());
    await goto(page, "projects");
    await heading(page, "Page unavailable").waitFor();
    await page.getByRole("button", { name: "Reload page" }).waitFor();
    await page.unroute("**/assets/ProjectsArchive-*.js");
    await page.reload();
    await heading(page, "All Projects").waitFor();
  } finally {
    await failure.close();
  }
}

async function checkMaintainedSuite(browser) {
  await checkNavigationAndLoading(browser);
  await checkCometBehavior(browser, root, pages);
  await checkThemeBehavior(browser, root, pages);
  await checkSignalFixture(browser, root, checkA11y);
  const layouts = ["light", "dark"].flatMap(theme => sizes.map(size => [theme, size]));
  for (const [theme, [width, height]] of layouts) {
    const context = await returningContext(browser, { viewport: { width, height }, reducedMotion: "reduce", hasTouch: width <= 768 });
    try {
      await context.addInitScript(preference => localStorage.setItem("kaushik:appearance", preference), theme);
      const page = await context.newPage();
      const pageErrors = [];
      page.on("pageerror", error => pageErrors.push(error.message));
      await checkLayout(page, width, height);
      await checkThemeGeometry(page, width, height, theme);
      if (width === 1440) {
        await checkAmberContrast(page);
        await checkHomepageRecords(page);
        assert.equal(await page.locator(".hero-rotation-track").evaluate(el => getComputedStyle(el).animationName), "none");
        assert.equal(await page.getByRole("button", { name: "Play certificate slideshow" }).count(), 1);
        await checkA11y(page, `${theme} desktop homepage`);
        await page.getByRole("switch", { name: "Dark mode" }).focus();
        await checkA11y(page, `${theme} focused appearance switch`);
        await checkNavigationAndRoutes(page);
        await checkProjectDiscovery(page, root);
        await checkDirectRoutes(page, root);
        await checkWritingAndFooter(page, root);
        await checkAssistant(page, root);
        await checkPortraitFallback(page);
      } else if (width === 390) {
        const menu = page.locator(".nav-menu summary");
        await menu.press("Enter");
        assert.equal(await menu.evaluate(el => el.parentElement.open), true);
        await menu.press("Escape");
        assert.equal(await menu.evaluate(el => !el.parentElement.open && document.activeElement === el), true);
        await menu.click();
        await page.touchscreen.tap(4, 100);
        assert.equal(await menu.evaluate(el => !el.parentElement.open), true);
        await menu.press("Enter");
        await page.setViewportSize({ width: 1440, height });
        await page.waitForFunction(() => !document.querySelector(".nav-menu").open);
        await page.setViewportSize({ width, height });
        assert.equal(await page.locator(".menu-list a:visible").count(), 0);
        await checkA11y(page, `${theme} mobile homepage`);
        await checkTouchSwipe(page);
        await checkProjectDiscovery(page, pages);
        await checkAssistant(page, pages);
        await menu.press("Enter");
        await page.locator(".menu-list").getByRole("link", { name: "Experience", exact: true }).click();
        await page.waitForURL(new URL("#experience", pages).href);
        await page.waitForFunction(() => document.activeElement?.id === "experience");
        await checkDirectRoutes(page, pages);
        await checkWritingAndFooter(page, pages);
      }
      assert.deepEqual(pageErrors, [], `Unexpected JavaScript errors at ${width}px`);
    } finally {
      await context.close();
    }
  }
  const motionContext = await returningContext(browser, { viewport: { width: 1440, height: 900 }, reducedMotion: "no-preference" });
  try {
    await motionContext.addInitScript(() => localStorage.setItem("kaushik:appearance", "light"));
    await checkMotionAndCredentials(await motionContext.newPage());
  } finally {
    await motionContext.close();
  }
  console.log("Browser verification passed.");
}

const browser = await chromium.launch({ channel: "chrome" });
try {
  if (process.argv.includes("--contact")) {
    await checkContact(browser, root, pages, checkA11y);
  } else if (process.argv.includes("--assistant")) {
    for (const [base, width, height] of [[root, 1440, 900], [pages, 390, 844]]) {
      for (const theme of ["light", "dark"]) {
        const context = await returningContext(browser, { viewport: { width, height }, reducedMotion: "reduce", hasTouch: width < 600 });
        try {
          await context.addInitScript(mode => localStorage.setItem("kaushik:appearance", mode), theme);
          await checkAssistant(await context.newPage(), base);
        } finally { await context.close(); }
      }
    }
  } else if (process.argv.includes("--motion-controls")) {
    await checkCometBehavior(browser, root, pages);
    if (existsSync(webkit.executablePath())) {
      const safari = await webkit.launch();
      try {
        await checkCometBehavior(safari, root, pages);
      } finally {
        await safari.close();
      }
    } else {
      console.log("WebKit motion-control verification unavailable.");
    }
  } else if (process.argv.includes("--writing-footer")) {
    const safari = existsSync(webkit.executablePath()) ? await webkit.launch() : null;
    try {
      for (const engine of [browser, ...(safari ? [safari] : [])]) {
        for (const [base, width, theme] of [[root, 1440, "light"], [pages, 320, "dark"]]) {
          const context = await returningContext(engine, { viewport: { width, height: 900 }, reducedMotion: "reduce" });
          try {
            await context.addInitScript(mode => localStorage.setItem("kaushik:appearance", mode), theme);
            const page = await context.newPage();
            await checkWritingAndFooter(page, base);
            await checkEducationLinks(page, base);
            console.log(`Writing, footer and Education passed in ${engine.browserType().name()} at ${width}px, ${theme}, ${base.pathname}.`);
          } finally {
            await context.close();
          }
        }
      }
    } finally {
      await safari?.close();
    }
  } else if (process.argv.includes("--project-showcase")) {
    for (const [base, appearance, viewport] of [[root, "light", { width: 1440, height: 900 }], [pages, "dark", { width: 390, height: 844 }]]) {
      const context = await returningContext(browser, { viewport, hasTouch: viewport.width < 600, reducedMotion: "reduce" });
      try {
        await context.addInitScript(theme => localStorage.setItem("kaushik:appearance", theme), appearance);
        const page = await context.newPage();
        await checkProjectDiscovery(page, base);
        await checkDirectRoutes(page, base);
      } finally {
        await context.close();
      }
    }
  } else {
    await checkMobileNavigation(browser, devices["Pixel 7"], { width: 390, height: 844 }, root, "light", { extended: true });
    await checkMobileNavigation(browser, devices["Pixel 7 landscape"], { width: 844, height: 390 }, pages, "dark");
    await checkMobileNavigation(browser, devices["Pixel 7"], { width: 320, height: 720 }, pages, "light", { reduced: true });
    if (existsSync(webkit.executablePath())) {
      const safari = await webkit.launch();
      try {
        for (const [device, theme] of [["iPhone 13", "light"], ["iPhone 13 landscape", "dark"]]) {
          await checkMobileNavigation(safari, devices[device], devices[device].viewport, root, theme);
        }
      } finally {
        await safari.close();
      }
    } else {
      console.log("iPhone WebKit navigation unavailable. Install the Playwright WebKit browser to run it.");
    }
    if (!process.argv.includes("--mobile-navigation")) {
      await checkMaintainedSuite(browser);
      await checkContact(browser, root, pages, checkA11y);
    }
  }
} finally {
  await browser.close();
}
