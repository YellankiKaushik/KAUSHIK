import type { ProjectScreenshot } from "./projectTaxonomy.js";

const landscape = { width: 1248, height: 702 };

export const projectScreenshots = {
  "kisaan-niti-ai": [{
    file: "kisaan-niti-ai/live.webp", width: 1248, height: 468,
    alt: "Kisaan-Niti-AI home screen with links to the farm advisory dashboard",
    caption: "Public Kisaan-Niti-AI prototype landing page.",
  }],
  schemeseva: [{
    ...landscape, file: "schemeseva/live.webp", eventSlug: "hidevs-mastra-agent-hackathon-2026",
    alt: "SchemeSeva home screen with a summary of how the agent discovers and validates schemes",
    caption: "Public SchemeSeva landing page from the HiDevs × Mastra edition deployment.",
  }, {
    ...landscape, file: "schemeseva/codex-catalog.webp", eventSlug: "codex-hackathon-bengaluru-2026",
    alt: "SchemeSeva’s Codex edition public catalog with scheme filters and official source links",
    caption: "Public scheme catalog in the separately deployed Codex edition.",
  }],
  "carbon-iq": [{
    ...landscape, file: "carbon-iq/live.webp", eventSlug: "promptwars-virtual-3",
    alt: "CarbonIQ home screen with a transport footprint example and a demo dashboard link",
    caption: "Public CarbonIQ landing page with sample footprint advice.",
  }],
  utsavos: [{
    ...landscape, file: "utsavos/live.webp", eventSlug: "promptwars-virtual-5",
    alt: "UtsavOS showcase with a sample wedding budget and task overview",
    caption: "Later UtsavOS public showcase. The workspace uses a synthetic event scenario.",
  }],
  "criscris-inception": [{
    ...landscape, file: "criscris-inception/live.webp", eventSlug: "inception-ii-world-models-2026",
    alt: "Criscris scenario briefing describing the simulated warehouse fire and responder role",
    caption: "Public Criscris scenario briefing before any simulation runs.",
  }],
  "loadguard-3d": [{
    file: "loadguard-3d/live.webp", width: 1376, height: 774, eventSlug: "webmcp-challenge-2026",
    alt: "LoadGuard 3D home screen with a pictured load proposal staged for human approval",
    caption: "Public LoadGuard 3D landing page with an example proposal in the workspace preview.",
  }],
  reversepath: [{
    ...landscape, file: "reversepath/live.webp", eventSlug: "vibe-sprint-hyderabad-2026",
    alt: "ReversePath home screen with an offline demo and an explanation of backward goal planning",
    caption: "Public ReversePath Vibe Sprint edition landing page.",
  }],
  vaaniplan: [{
    file: "vaaniplan/live.webp", width: 1248, height: 492, eventSlug: "unleash-llm-innovation-challenge",
    alt: "VaaniPlan’s voice entry and schedule panels waiting for input",
    caption: "Public VaaniPlan prototype panels before recording or generating a plan.",
  }],
  "signal-daily": [{
    ...landscape, file: "signal-daily/live.webp",
    alt: "Signal Daily public reader with its introduction and empty edition archive",
    caption: "Public Signal Daily reader before the first edition is published.",
  }],
  "kaushik-portfolio": [{
    ...landscape, file: "kaushik-portfolio/live.webp",
    alt: "KAUSHIK Portfolio project archive with search, sort and filter controls",
    caption: "The production portfolio’s public project archive.",
  }],
} satisfies Record<string, readonly ProjectScreenshot[]>;
