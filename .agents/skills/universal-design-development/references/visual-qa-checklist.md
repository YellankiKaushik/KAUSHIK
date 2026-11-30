# Visual QA checklist

When permitted, open an actual rendered build in a browser. Confirm the target URL points to the intended working tree. Check representative phone, tablet, desktop, and narrow edge-case widths. Record which viewports and actions you actually exercised.

- Content: headings and reading order, real images, state transitions, empty/loading/error content, long labels, zoom, page overflow, and scroll behavior.
- Interaction: navigate real routes, test form validation and submit states with safe data, open and close overlays, and check Escape, focus transfer, focus return, visible focus, and tab order.
- Accessibility: assess WCAG 2.2 AA where applicable. Check contrast after compositing, semantics, accessible names, status announcements, text scaling, target size, and equivalent touch and keyboard flows. Test reduced motion. Automated scanners do not establish full conformance.
- Reliability: check console and failed requests, compare bundle and performance when relevant, and verify stable rendering under normal and degraded conditions. Screenshots should capture relevant states, with user data obscured.
- Report build, lint, tests, static checks, browser rendering and user scenarios separately. HTTP 200, compilation, an SSR snapshot, or an open browser tab alone does not establish visual or interaction success. If a browser or loopback is blocked, report the limitation and finish useful non-browser checks.
