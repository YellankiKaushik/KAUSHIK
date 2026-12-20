import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { join } from "node:path";
import { returningContext } from "./returning-visitor.mjs";

const requireTool = createRequire(process.env.PORTFOLIO_QA_TOOLCHAIN
  ? join(process.env.PORTFOLIO_QA_TOOLCHAIN, "package.json") : import.meta.url);
const { chromium } = requireTool("playwright");
const url = new URL(process.env.PORTFOLIO_ROOT_PREVIEW ?? "http://127.0.0.1:4174/");
assert.ok(["127.0.0.1", "localhost"].includes(url.hostname), "Local measurements only");
const browser = await chromium.launch({ channel: "chrome" });
const motionProbe = process.argv.includes("--motion-interaction");
try {
  for (const profile of motionProbe ? [{ width: 1440, height: 900, cpu: 1, throttle: false }] : [{ width: 1440, height: 900, cpu: 1, throttle: false }, { width: 390, height: 844, cpu: 4, throttle: true }]) {
    const samples = [];
    for (let run = 0; run < 3; run++) {
      const context = await returningContext(browser, { viewport: { width: profile.width, height: profile.height }, reducedMotion: motionProbe ? "no-preference" : "reduce", serviceWorkers: "block" });
      try {
        await context.route("**/*", route => new URL(route.request().url()).origin === url.origin ? route.continue() : route.abort());
        await context.addInitScript(() => {
          window.qaPerf = { lcp: 0, cls: 0 };
          new PerformanceObserver(list => { for (const item of list.getEntries()) window.qaPerf.lcp = item.startTime; }).observe({ type: "largest-contentful-paint", buffered: true });
          new PerformanceObserver(list => { for (const item of list.getEntries()) if (!item.hadRecentInput) window.qaPerf.cls += item.value; }).observe({ type: "layout-shift", buffered: true });
        });
        const page = await context.newPage();
        const cdp = await context.newCDPSession(page);
        await cdp.send("Network.enable");
        const media = new Set(); let mediaBytes = 0;
        cdp.on("Network.responseReceived", event => { if (event.response.url.endsWith("/media/personal-reel.mp4")) media.add(event.requestId); });
        cdp.on("Network.loadingFinished", event => { if (media.has(event.requestId)) mediaBytes += event.encodedDataLength; });
        await cdp.send("Performance.enable");
        await cdp.send("Network.setCacheDisabled", { cacheDisabled: true });
        await cdp.send("Emulation.setCPUThrottlingRate", { rate: profile.cpu });
        if (profile.throttle) await cdp.send("Network.emulateNetworkConditions", { offline: false, latency: 150, downloadThroughput: 200000, uploadThroughput: 93750 });
        await page.goto(url.href, { waitUntil: "load" });
        await page.locator("#home h1").waitFor();
        await page.evaluate(() => document.fonts.ready.then(() => true));
        await page.waitForTimeout(1200);
        const sample = await page.evaluate(() => {
          const resources = performance.getEntriesByType("resource");
          const bytes = pattern => resources.filter(r => pattern.test(new URL(r.name).pathname)).reduce((sum, r) => sum + r.transferSize, 0);
          return { ...window.qaPerf, domReady: performance.getEntriesByType("navigation")[0].domContentLoadedEventEnd,
            js: bytes(/\.js$/), fonts: bytes(/\.woff2$/), portrait: bytes(/\/profile-[^/]+\.jpeg$/), video: bytes(/\.mp4$/),
            total: resources.reduce((sum, r) => sum + r.transferSize, 0) };
        });
        assert.ok(sample.lcp > 0 && sample.js > 0);
        if (motionProbe) {
          const metrics = async () => Object.fromEntries((await cdp.send("Performance.getMetrics")).metrics.map(({ name, value }) => [name, value]));
          const before = await metrics();
          await page.waitForTimeout(2000);
          const after = await metrics();
          sample.mainThreadTaskMs = (after.TaskDuration - before.TaskDuration) * 1000;
          sample.scriptMs = (after.ScriptDuration - before.ScriptDuration) * 1000;
          sample.mediaTransfer = mediaBytes;
          sample.videoPlaying = await page.locator(".hero-media video").evaluate(video => !video.paused && video.currentTime > 0);
          await page.evaluate(() => document.addEventListener("click", () => { window.qaClickStart = performance.now(); }, { capture: true, once: true }));
          await page.getByRole("link", { name: "Explore More of My Work" }).click();
          await page.waitForFunction(() => location.pathname === "/projects" && document.querySelector("main h1")?.textContent?.includes("Project"));
          sample.routeClickToHeadingMs = await page.evaluate(() => performance.now() - window.qaClickStart);
        }
        samples.push(sample);
      } finally { await context.close(); }
    }
    const median = Object.fromEntries(Object.keys(samples[0]).map(key => [key, samples.map(sample => sample[key]).sort((a, b) => Number(a) - Number(b))[1]]));
    console.log(JSON.stringify({ profile, samples, median }));
  }
} finally { await browser.close(); }
