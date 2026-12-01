# Design QA checklist

Run `npm run build`, `npx --no-install tsc -p tsconfig.app.json --noEmit`, and `npx --no-install eslint .`. Compare initial and final JS/CSS gzip size. Keep public data and evidence links stable.

- Open the verified local preview at 360, 390, 768, 1024 and 1440 CSS px and one short height. Check horizontal overflow, portrait crop, project media geometry, sticky offsets and CTA clearance.
- Capture before/after header and hero, all six project cards, skills categories and challenge overview. Place screenshots outside production assets. Inspect at least one project, one documented challenge, one sparse challenge and the newsletter archive.
- Use keyboard to test skip link, visible focus, mobile menu, Escape, route selection and assistant focus return. Confirm Signal Daily and credential links. Check skill pill wrapping, the homepage section rail, and the legacy About fragment.
- Compare source slugs, display order and visibility and test all six project detail links. Check missing-image stability and a real screenshot when supplied.
- Check contrast, reduced motion, console/errors, content shifts and external evidence destinations. Mark unavailable tests explicitly.
