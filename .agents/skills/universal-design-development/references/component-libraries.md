# Component libraries

Reuse existing primitives first. For a specific need, inspect the selected variant's current source, license, package and style requirements, API and state assumptions, SSR and hydration behavior, focus and touch behavior, and reduced-motion fallback. Prefer a small reviewed integration scoped to the future project. A component registry does not authorize global installs or external configuration.

## React Bits

- [Site](https://reactbits.dev/), [Getting started and index](https://reactbits.dev/get-started/index), [Source](https://github.com/DavidHDev/react-bits), [Registry MCP setup](https://reactbits.dev/get-started/mcp)
- [LogoLoop source path](https://github.com/DavidHDev/react-bits/blob/main/src/ts-tailwind/Animations/LogoLoop/LogoLoop.tsx) may move. Verify the current path and terms at adoption.
- Text emphasis or reveal: [Blur Text](https://reactbits.dev/text-animations/blur-text), [Split Text](https://reactbits.dev/text-animations/split-text), [Scroll Reveal](https://reactbits.dev/text-animations/scroll-reveal), [Scroll Float](https://reactbits.dev/text-animations/scroll-float), [Shiny Text](https://reactbits.dev/text-animations/shiny-text). Keep semantic text and readability intact.
- Interactions: [Logo Loop](https://reactbits.dev/animations/logo-loop), [Magnet](https://reactbits.dev/animations/magnet), [Animated Content](https://reactbits.dev/animations/animated-content), [Fade Content](https://reactbits.dev/animations/fade-content), [Scroll Expand](https://reactbits.dev/animations/scroll-expand). Keep moving controls reachable and input unblocked.
- Components: [Scroll Stack](https://reactbits.dev/components/scroll-stack), [Glass Surface](https://reactbits.dev/components/glass-surface), [Tilted Card](https://reactbits.dev/components/tilted-card), [Spotlight Card](https://reactbits.dev/components/spotlight-card), [Pill Nav](https://reactbits.dev/components/pill-nav), [Dock](https://reactbits.dev/components/dock), [Masonry](https://reactbits.dev/components/masonry), [Magic Bento](https://reactbits.dev/components/magic-bento).
- Backgrounds: [Aurora](https://reactbits.dev/backgrounds/aurora), [Particles](https://reactbits.dev/backgrounds/particles). Use only when a static treatment is insufficient and a fallback remains readable.
- Creative tools: [Background Studio](https://reactbits.dev/tools/background-studio), [Center Stage](https://reactbits.dev/tools/center-stage), [Shape Magic](https://reactbits.dev/tools/shape-magic), [Texture Lab](https://reactbits.dev/tools/texture-lab), [Sound Lab](https://reactbits.dev/tools/sound-lab). Check export and asset terms before shipping.
- React Bits documents a shadcn MCP workflow with a project registry entry. Evaluate it only if a future project needs it and has approval for the data and execution boundary. It is not part of the master skill.

## Magic UI

[Component docs](https://magicui.design/docs/components) and [Bento Grid](https://magicui.design/docs/components/bento-grid) provide examples of responsive features and asymmetric grids. Let content hierarchy determine the layout.
