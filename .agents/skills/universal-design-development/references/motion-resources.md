# Motion and interactive storytelling

Use motion to make change, location, feedback, or sequence legible. Favor transitions that can be interrupted. Start with CSS and the runtime already installed. Keep user-controlled scrolling native and all critical content available without animation. Respect prefers-reduced-motion, pointer capabilities, and touch. For pointer lighting, gate the effect, batch movement and cleanup, keep the native cursor, and disable hit-testing on decoration. Avoid perpetual expensive work or updating React state for every movement.

| Resource | Use |
|---|---|
| [Motion for React](https://motion.dev/) | Component transitions, layout and exit, or gestures if already in the stack or justified |
| [GSAP](https://gsap.com/) and [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger/) | Complex sequenced timelines or scroll work after measuring cost and verifying terms and integration |
| [Lenis](https://github.com/darkroomengineering/lenis) | Consider only for a real smooth-scroll requirement. Preserve anchors, wheel and touch, nested scrolling, and reduced motion. |
| [MotionSites](https://motionsites.ai/) and [Academy](https://motionsites.ai/academy) | Cinematic art direction and storytelling references. Use free, appropriately licensed examples. |

MotionSites lessons: [Cursor tracking](https://motionsites.ai/lesson/cursor-tracking-website-with-motionsites), [Scroll animation](https://motionsites.ai/lesson/build-scroll-animated-website-with-ai), and [Animated website](https://motionsites.ai/lesson/build-animated-website-with-motionsites). Review the technique and adapt it in the current stack rather than copying the resulting page.

[MotionSites MCP](https://motionsites.ai/mcp) documents Codex compatibility and an account authorization flow. This is an optional remote integration. Obtain explicit approval before connecting, review the data it receives and current free/paid terms, and verify operations in the actual Codex environment.
