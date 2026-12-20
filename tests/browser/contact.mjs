import assert from "node:assert/strict";
import { returningContext } from "./returning-visitor.mjs";

// All sends are intercepted, never sent to a deployed endpoint or email provider.
export async function checkContact(browser, root, pages, checkA11y) {
  for (const width of [320, 360, 390, 768, 1024, 1440]) {
    for (const theme of ["light", "dark"]) {
      const context = await returningContext(browser, { viewport: { width, height: 900 }, reducedMotion: "reduce", hasTouch: width < 600 });
      let release;
      try {
        await context.addInitScript(mode => localStorage.setItem("kaushik:appearance", mode), theme);
        const page = await context.newPage();
        let calls = 0;
        let previousId;
        await page.route("**/api/contact", async route => {
          calls++;
          const body = route.request().postDataJSON();
          assert.equal(body.email, "visitor@example.test");
          if (calls === 1) {
            previousId = body.requestId;
            await new Promise(resolve => { release = resolve; });
            await route.fulfill({ status: 502, json: { ok: false } });
          } else {
            assert.equal(body.requestId, previousId);
            if (calls === 2) await route.fulfill({ status: 429, json: { ok: false, code: "rate_limited" } });
            else if (calls === 3) await route.fulfill({ status: 503, json: { ok: false, code: "unavailable" } });
            else if (calls === 4) await route.fulfill({ status: 200, contentType: "text/html", body: "<html>Static fallback</html>" });
            else await route.fulfill({ status: 200, json: { ok: true } });
          }
        });
        await page.goto(new URL("#contact", root).href);
        await page.locator(`html[data-theme="${theme}"]`).waitFor();
        const contact = page.locator("#contact");
        const trigger = contact.getByRole("button", { name: "Send a Message", exact: true });
        assert.equal(await contact.getByRole("form").count(), 0);
        await trigger.click();
        const form = contact.getByRole("form");
        const name = form.getByLabel("Your Name"), email = form.getByLabel("Your Email"), message = form.getByLabel("Your Message");
        await page.waitForFunction(() => document.activeElement?.id === "contact-name");
        assert.equal(await contact.locator('a[href^="mailto:"]').count(), 1);
        const geometry = await contact.locator(".contact-card").evaluate(el => ({ left: el.getBoundingClientRect().left, right: el.getBoundingClientRect().right, width: innerWidth, content: el.scrollWidth, client: el.clientWidth }));
        assert.ok(geometry.left >= 0 && geometry.right <= geometry.width && geometry.content <= geometry.client + 1, `Form overflow at ${width}, ${theme}`);
        if (checkA11y && (width === 390 || width === 1440)) await checkA11y(page, `contact ${width}px ${theme}`, "#contact");
        await contact.getByRole("button", { name: "Back" }).click();
        await page.waitForFunction(() => document.activeElement?.textContent?.trim() === "Send a Message");
        await trigger.press("Enter");
        await form.getByRole("button", { name: "Send Message" }).click();
        await page.waitForFunction(() => document.activeElement?.id === "contact-name");
        assert.equal(await form.locator('[aria-invalid="true"]').count(), 3);
        assert.equal(calls, 0);
        await name.fill("Synthetic visitor"); await email.fill("invalid"); await message.fill("A synthetic message for testing only.");
        await form.getByRole("button", { name: "Send Message" }).click();
        assert.equal(await email.getAttribute("aria-invalid"), "true");
        await email.fill("visitor@example.test");
        await form.getByRole("button", { name: "Send Message" }).click();
        await page.waitForFunction(() => document.querySelector(".contact-submit")?.disabled);
        assert.equal(await form.getByRole("button", { name: "Sending…" }).isDisabled(), true);
        await name.press("Enter");
        for (let tries = 0; !release && tries < 200; tries++) await new Promise(resolve => setTimeout(resolve, 10));
        assert.ok(release, "Mock contact request did not arrive");
        assert.equal(calls, 1); release();
        await contact.getByText("We couldn't confirm", { exact: false }).waitFor();
        assert.equal(await name.inputValue(), "Synthetic visitor");
        await contact.getByRole("button", { name: "Back" }).click();
        await trigger.press("Enter");
        assert.equal(await name.inputValue(), "Synthetic visitor");
        assert.equal(await email.inputValue(), "visitor@example.test");
        assert.equal(await message.inputValue(), "A synthetic message for testing only.");
        await form.getByRole("button", { name: "Send Message" }).click();
        await contact.getByText("Too many attempts", { exact: false }).waitFor();
        await form.getByRole("button", { name: "Send Message" }).click();
        await contact.getByText("Direct messaging is currently unavailable", { exact: false }).waitFor();
        await form.getByRole("button", { name: "Send Message" }).click();
        await page.waitForFunction(() => !document.querySelector(".contact-submit")?.disabled);
        await contact.getByText("Direct messaging is currently unavailable", { exact: false }).waitFor();
        await form.getByRole("button", { name: "Send Message" }).click();
        await contact.getByText("Message accepted for delivery", { exact: true }).waitFor();
        await page.waitForFunction(() => document.activeElement?.textContent === "Message accepted for delivery");
        assert.equal(calls, 5);
        await contact.getByRole("button", { name: "Back" }).click();
        await trigger.click();
        assert.equal(await name.inputValue(), "");
        assert.equal(await email.inputValue(), "");
        assert.equal(await message.inputValue(), "");
        console.log(`Contact interaction passed at ${width}px, ${theme}.`);
      } finally { release?.(); await context.close(); }
    }
  }
  const context = await returningContext(browser, { viewport: { width: 390, height: 844 } });
  try {
    const page = await context.newPage();
    await page.goto(new URL("#contact", pages).href);
    await page.getByText("Direct messaging is unavailable on this static site.", { exact: false }).waitFor();
    assert.equal(await page.locator("#contact form").count(), 0);
    assert.equal(await page.locator('#contact a[href^="mailto:"]').count(), 1);
  } finally { await context.close(); }
}
