// Existing feature suites exercise a returning visit. Fresh visits are covered in tour.mjs.
export async function returningContext(browser, options) {
  const context = await browser.newContext(options);
  await context.addInitScript(() => {
    sessionStorage.setItem("kaushik:portfolio-tour:v1", "dismissed");
  });
  return context;
}
