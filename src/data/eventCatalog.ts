import { featuredEvents } from "./featuredEvents.js";
import type { EventSummary } from "./eventTypes.js";

const additionalEvents: readonly EventSummary[] = [
  {
    "id": "event:pghyd-meetup-13",
    "slug": "pghyd-meetup-13",
    "title": "Hyderabad PostgreSQL User Group Meetup #13",
    "description": "A database community program on PostgreSQL in organizations, application storage and vector search.",
    "kind": "Community",
    "organizer": "PgHyd",
    "format": "In person",
    "type": [
      "Meetup"
    ],
    "topic": [
      "Databases",
      "Data engineering"
    ],
    "role": [
      "Attendee"
    ],
    "evidence": "Owner-reported participation",
    "technology": [
      "PostgreSQL",
      "pgvector"
    ],
    "date": "2026-02-20",
    "dateLabel": "20 February 2026",
    "city": "Hyderabad",
    "venue": "Amazon HYD11",
    "source": "https://pghyd.in/meetup13/",
    "references": [
      {
        "label": "PostgreSQL documentation on EXPLAIN",
        "url": "https://www.postgresql.org/docs/current/using-explain.html"
      }
    ]
  },
  {
    "id": "event:agentbuilders-adk-hyderabad-2026",
    "slug": "agentbuilders-adk-hyderabad-2026",
    "title": "Give Your Agent a Brain",
    "description": "An agent-building workshop program on connecting tools and keeping selected context across runs.",
    "kind": "Community",
    "organizer": "AI House and NxtWave",
    "format": "In person",
    "type": [
      "Workshop"
    ],
    "topic": [
      "AI agents",
      "System architecture"
    ],
    "role": [
      "Attendee"
    ],
    "evidence": "Owner-reported participation",
    "technology": [
      "Google ADK",
      "Gemini",
      "MCP",
      "Qdrant"
    ],
    "date": "2026-07-19",
    "dateLabel": "19 July 2026",
    "city": "Hyderabad",
    "venue": "NIAT, Nanakramguda",
    "source": "https://luma.com/agentbuildershyd",
    "references": [
      {
        "label": "Google ADK documentation",
        "url": "https://adk.dev/"
      },
      {
        "label": "MCP architecture overview",
        "url": "https://modelcontextprotocol.io/docs/learn/architecture"
      }
    ],
    "relatedEvents": [
      "ai-agent-builder-series-2026"
    ]
  },
  {
    "id": "event:cursor-workato-hyderabad-2026",
    "slug": "cursor-workato-hyderabad-2026",
    "title": "Cursor × Workato — Build Production Ready AI Workflows",
    "description": "The announced program traced business requirements through a candidate workflow, integration and testing.",
    "kind": "Community",
    "organizer": "Cursor community and Workato",
    "format": "In person",
    "type": [
      "Meetup",
      "Technical talk"
    ],
    "topic": [
      "Workflow automation",
      "Developer tooling"
    ],
    "role": [
      "Participation unconfirmed"
    ],
    "evidence": "Organizer program",
    "technology": [
      "Cursor",
      "Workato",
      "MCP"
    ],
    "date": "2026-07",
    "dateLabel": "July 2026",
    "city": "Hyderabad",
    "venue": "Workato office",
    "source": "https://luma.com/cursor-workato-hyd",
    "relatedEvents": [
      "cursor-india-roadshow-hyderabad-2026"
    ]
  },
  {
    "id": "event:langchain-modern-ai-systems-hyderabad-2026",
    "slug": "langchain-modern-ai-systems-hyderabad-2026",
    "title": "LangChain Community — Architecting Modern AI Systems",
    "description": "A program on agent orchestration, regulated documents, voice architecture and continuity across tasks.",
    "kind": "Community",
    "organizer": "KnackLabs with Thoughtworks",
    "format": "In person",
    "type": [
      "Meetup",
      "Technical talk"
    ],
    "topic": [
      "AI agents",
      "System architecture"
    ],
    "role": [
      "Participation unconfirmed"
    ],
    "evidence": "Organizer program",
    "technology": [
      "LangChain",
      "LangGraph",
      "LangSmith"
    ],
    "date": "2026-08-22",
    "dateLabel": "22 August 2026",
    "city": "Hyderabad",
    "source": "https://luma.com/w4p5rtfr",
    "references": [
      {
        "label": "LangGraph documentation",
        "url": "https://docs.langchain.com/oss/python/langgraph/overview"
      }
    ]
  },
  {
    "id": "event:beyond-agents-hyderabad-2026",
    "slug": "beyond-agents-hyderabad-2026",
    "title": "Beyond Agents — Building Intelligent Systems",
    "description": "An industry program on coordinating agents, connecting enterprise data and evaluating system behavior.",
    "kind": "Community",
    "organizer": "Databricks User Group Vizag and Microsoft AI Innovators Hub",
    "format": "In person",
    "type": [
      "Meetup",
      "Technical talk"
    ],
    "topic": [
      "AI agents",
      "Data engineering",
      "Security and governance"
    ],
    "role": [
      "Participation unconfirmed"
    ],
    "evidence": "Organizer program",
    "technology": [
      "Databricks"
    ],
    "date": "2026-10-10",
    "dateLabel": "10 October 2026",
    "city": "Hyderabad",
    "venue": "Microsoft Campus",
    "source": "https://usergroups.databricks.com/events/details/databricks-user-groups-databricks-user-group-vizag-presents-beyond-agents-building-intelligent-systems/"
  },
  {
    "id": "event:n8n-meetup-nisum-hyderabad-2026",
    "slug": "n8n-meetup-nisum-hyderabad-2026",
    "title": "n8n Meetup Hyderabad — Solving Real-World Business Problems",
    "description": "A community agenda on workflow deployment, integrations and human approval for consequential actions.",
    "kind": "Community",
    "organizer": "n8n Community Events",
    "format": "In person",
    "type": [
      "Meetup",
      "Technical talk"
    ],
    "topic": [
      "Workflow automation",
      "Cloud infrastructure"
    ],
    "role": [
      "Participation unconfirmed"
    ],
    "evidence": "Organizer program",
    "technology": [
      "n8n",
      "Docker"
    ],
    "date": "2026-11-28",
    "dateLabel": "28 November 2026",
    "city": "Hyderabad",
    "venue": "Nisum",
    "source": "https://luma.com/n8n-oee6"
  },
  {
    "id": "event:lyzr-agentathon-2026",
    "slug": "lyzr-agentathon-2026",
    "title": "Lyzr Agentathon 2026",
    "description": "A time-boxed agentic application build where Kaushik worked on Farmer OS.",
    "kind": "Competition and builds",
    "organizer": "Lyzr AI",
    "format": "In person",
    "type": [
      "Hackathon"
    ],
    "topic": [
      "AI agents",
      "Product engineering"
    ],
    "role": [
      "Builder"
    ],
    "evidence": "Owner-reported participation",
    "technology": [
      "Lyzr"
    ],
    "date": "2026-04-25",
    "dateLabel": "25 April 2026",
    "city": "Bengaluru",
    "venue": "Polaris School of Technology",
    "source": "https://www.lyzr.ai/agentathon",
    "project": "farmer-os",
    "challenge": "farmer-os-lyzr-agentathon-2026",
    "publication": "https://www.linkedin.com/posts/yellankikaushik_agenticai-agritech-lyzragentathon-activity-7454718037196414977-kyDk"
  },
  {
    "id": "event:ai-for-good-hyderabad-2026",
    "slug": "ai-for-good-hyderabad-2026",
    "title": "AI for Good Hackathon 2.0",
    "description": "The Blood Warriors challenge provided the context for the Hemolytics prototype.",
    "kind": "Competition and builds",
    "organizer": "Blend360 with Blood Warriors and HackCulture",
    "format": "In person",
    "type": [
      "Hackathon"
    ],
    "topic": [
      "AI and ML",
      "Product engineering"
    ],
    "role": [
      "Builder"
    ],
    "evidence": "Owner-reported participation",
    "technology": [],
    "date": "2026-06-06",
    "dateLabel": "6–7 June 2026",
    "city": "Hyderabad",
    "venue": "NIAT",
    "source": "https://ai-for-good.devpost.com/updates/44041-hiring-opportunity-blend360-ai-for-good-hackathon-2-0",
    "project": "hemolytics",
    "references": [
      {
        "label": "Kaushik’s Hemolytics article on Medium",
        "url": "https://medium.com/@kaushikyellanki/from-messy-donor-data-to-smart-coordination-built-hemolytics-on-aws-955285c402a8"
      },
      {
        "label": "HackCulture’s event recap",
        "url": "https://www.linkedin.com/posts/hackculture_gccs-aiforgood-blend360-activity-7474011586530308096-mPTa"
      }
    ]
  },
  {
    "id": "event:codex-hackathon-bengaluru-2026",
    "slug": "codex-hackathon-bengaluru-2026",
    "title": "OpenAI Codex Community Hackathon, Bengaluru",
    "description": "Kaushik adapted SchemeSeva during the timed build and wrote about scoping the work to fit the available time.",
    "kind": "Competition and builds",
    "organizer": "Codex Community Events",
    "format": "In person",
    "type": [
      "Hackathon",
      "Networking"
    ],
    "topic": [
      "AI agents",
      "Developer tooling"
    ],
    "role": [
      "Builder"
    ],
    "evidence": "Public first-person account",
    "technology": [
      "OpenAI Codex"
    ],
    "date": "2026-08-15",
    "dateLabel": "15 August 2026",
    "city": "Bengaluru",
    "venue": "Incubex INRM",
    "source": "https://luma.com/mrm3xiov",
    "project": "schemeseva",
    "publication": "https://www.linkedin.com/posts/yellankikaushik_openai-codex-hackathon-ugcPost-7495411864303149057-50Q_/",
    "references": [
      {
        "label": "Bengaluru hackathon showcase",
        "url": "https://codex-community-hackathon-bengaluru.hello429616.chatgpt.site/"
      }
    ],
    "relatedEvents": [
      "codex-meetup-hyderabad-2026"
    ]
  },
  {
    "id": "event:nasiko-buildathon-hyderabad-2026",
    "slug": "nasiko-buildathon-hyderabad-2026",
    "title": "Nasiko Build-A-Thon, Hyderabad",
    "description": "A codebase challenge focused on compiling tool schemas into a more compact representation.",
    "kind": "Competition and builds",
    "organizer": "Nasiko with Indian Data Club and DevAarambh",
    "format": "In person",
    "type": [
      "Buildathon"
    ],
    "topic": [
      "Open source",
      "AI agents"
    ],
    "role": [
      "Builder"
    ],
    "evidence": "Owner-reported participation",
    "technology": [
      "Nasiko",
      "MCP"
    ],
    "date": "2026-10-03",
    "dateLabel": "3 October 2026",
    "city": "Hyderabad",
    "venue": "Microsoft India",
    "source": "https://luma.com/vfonrozb",
    "project": "nasiko-toolzip"
  },
  {
    "id": "event:vibe-sprint-hyderabad-2026",
    "slug": "vibe-sprint-hyderabad-2026",
    "title": "Vibe Sprint Hyderabad",
    "description": "A timed product build where Kaushik iterated on ReversePath and reports presenting the result.",
    "kind": "Competition and builds",
    "organizer": "The Product Folks and Scaler",
    "format": "In person",
    "type": [
      "Hackathon"
    ],
    "topic": [
      "Product engineering",
      "Software engineering"
    ],
    "role": [
      "Builder",
      "Presenter"
    ],
    "evidence": "Owner-reported participation",
    "technology": [],
    "date": "2026-10-11",
    "dateLabel": "11 October 2026",
    "city": "Hyderabad",
    "venue": "T-Hub",
    "source": "https://luma.com/kusscty4",
    "project": "reversepath"
  },
  {
    "id": "event:paytm-build-for-india-bengaluru-2026-10",
    "slug": "paytm-build-for-india-bengaluru-2026-10",
    "title": "Paytm Build for India AI Hackathon, Bengaluru",
    "description": "The Merchant Growth AI track supplied the context for the first Vishwas Khata prototype.",
    "kind": "Competition and builds",
    "organizer": "Paytm Community and DevSemble",
    "format": "In person",
    "type": [
      "Hackathon"
    ],
    "topic": [
      "Product engineering",
      "AI and ML"
    ],
    "role": [
      "Builder",
      "Presenter"
    ],
    "evidence": "Owner-reported participation",
    "technology": [],
    "date": "2026-10-31",
    "dateLabel": "31 October 2026",
    "city": "Bengaluru",
    "source": "https://luma.com/6afp5q46",
    "project": "vishwas-khata"
  },
  {
    "id": "event:paytm-build-for-india-hyderabad-2026-11",
    "slug": "paytm-build-for-india-hyderabad-2026-11",
    "title": "Paytm Build for India AI Hackathon, Hyderabad",
    "description": "Kaushik reports presenting an adapted merchant workflow at the Hyderabad final.",
    "kind": "Competition and builds",
    "organizer": "Paytm Community and DevSemble",
    "format": "In person",
    "type": [
      "Hackathon"
    ],
    "topic": [
      "Product engineering",
      "AI and ML"
    ],
    "role": [
      "Builder",
      "Presenter"
    ],
    "evidence": "Owner-reported participation",
    "technology": [],
    "date": "2026-11-13",
    "dateLabel": "13–14 November 2026",
    "city": "Hyderabad",
    "venue": "CAW Studio",
    "source": "https://devsemble.com/hackathons/paytm-build-for-india-ai-hackathon-hyderabad-by-paytm",
    "project": "vishwas-khata"
  },
  {
    "id": "event:outskill-ai-builders-2026",
    "slug": "outskill-ai-builders-2026",
    "title": "OpenAI × Outskill AI Builders Hackathon",
    "description": "The original AGROGUIA.AI dashboard was built for an online AI builder event.",
    "kind": "Competition and builds",
    "organizer": "OpenAI × Outskill",
    "format": "Online",
    "type": [
      "Hackathon"
    ],
    "topic": [
      "AI and ML",
      "Data engineering"
    ],
    "role": [
      "Builder"
    ],
    "evidence": "Owner-reported participation",
    "technology": [],
    "date": "2026-05",
    "dateLabel": "May 2026",
    "project": "agroguia-ai"
  },
  {
    "id": "event:ai-agent-builder-series-2026",
    "slug": "ai-agent-builder-series-2026",
    "title": "AI Agent Builder Series 2026",
    "description": "The Open Innovation track invited agent prototypes. Kisaan-Niti-AI was prepared in that context.",
    "kind": "Competition and builds",
    "organizer": "AI House with Google for Developers",
    "format": "Hybrid",
    "type": [
      "Developer program",
      "Hackathon"
    ],
    "topic": [
      "AI agents",
      "Product engineering"
    ],
    "role": [
      "Participation unconfirmed"
    ],
    "evidence": "Project association",
    "technology": [
      "Google ADK"
    ],
    "date": "2026-08-08",
    "dateLabel": "2026 · finale 8 August",
    "city": "Bengaluru",
    "source": "https://luma.com/ai-zxaj",
    "project": "kisaan-niti-ai",
    "relatedEvents": [
      "agentbuilders-adk-hyderabad-2026"
    ]
  },
  {
    "id": "event:gitagent-hackathon-2026",
    "slug": "gitagent-hackathon-2026",
    "title": "GitAgent Hackathon",
    "description": "An Open Innovation challenge on describing agents in a repository-based format.",
    "kind": "Competition and builds",
    "organizer": "Lyzr AI and HackCulture",
    "format": "Online",
    "type": [
      "Hackathon"
    ],
    "topic": [
      "AI agents",
      "Open source"
    ],
    "role": [
      "Builder"
    ],
    "evidence": "Owner-reported participation",
    "technology": [
      "GitAgent"
    ],
    "date": "2026-03-25",
    "dateLabel": "25 March–10 April 2026",
    "source": "https://hackculture.io/hackathons/gitagent-hackathon",
    "project": "krishi-seva"
  },
  {
    "id": "event:promptwars-virtual-1",
    "slug": "promptwars-virtual-1",
    "title": "PromptWars Virtual Challenge 1",
    "description": "The Physical Event Experience brief led to a prototype for visitor navigation in a simulated temple setting.",
    "kind": "Competition and builds",
    "organizer": "PromptWars",
    "format": "Online",
    "type": [
      "Technical competition"
    ],
    "topic": [
      "AI and ML",
      "Product engineering"
    ],
    "role": [
      "Builder"
    ],
    "evidence": "Owner-reported participation",
    "technology": [],
    "dateLabel": "2026 · challenge 1",
    "source": "https://promptwars.in/promptwarsVirtual.html",
    "project": "ai-crowd-intelligence",
    "challenge": "ai-crowd-intelligence-assistant"
  },
  {
    "id": "event:promptwars-virtual-2",
    "slug": "promptwars-virtual-2",
    "title": "PromptWars Virtual Challenge 2",
    "description": "An election-process education brief prompted an interactive civic guidance prototype.",
    "kind": "Competition and builds",
    "organizer": "PromptWars",
    "format": "Online",
    "type": [
      "Technical competition"
    ],
    "topic": [
      "AI and ML",
      "Product engineering"
    ],
    "role": [
      "Builder"
    ],
    "evidence": "Owner-reported participation",
    "technology": [],
    "date": "2026-04",
    "dateLabel": "April–May 2026",
    "source": "https://promptwars.in/promptwarsVirtual.html",
    "project": "sistemaa-electoral"
  },
  {
    "id": "event:promptwars-virtual-3",
    "slug": "promptwars-virtual-3",
    "title": "PromptWars Virtual Challenge 3",
    "description": "A carbon-footprint awareness brief prompted CarbonIQ’s questionnaire and follow-up actions.",
    "kind": "Competition and builds",
    "organizer": "PromptWars",
    "format": "Online",
    "type": [
      "Technical competition"
    ],
    "topic": [
      "AI and ML",
      "Product engineering"
    ],
    "role": [
      "Builder"
    ],
    "evidence": "Owner-reported participation",
    "technology": [],
    "date": "2026-06",
    "dateLabel": "June 2026",
    "source": "https://promptwars.in/promptwarsVirtual.html",
    "project": "carbon-iq"
  },
  {
    "id": "event:promptwars-virtual-4",
    "slug": "promptwars-virtual-4",
    "title": "PromptWars Virtual Challenge 4",
    "description": "The event brief informed the StadiumSense AI prototype, which Kaushik kept as a personal project.",
    "kind": "Competition and builds",
    "organizer": "PromptWars",
    "format": "Online",
    "type": [
      "Technical competition"
    ],
    "topic": [
      "AI and ML",
      "System architecture"
    ],
    "role": [
      "Built from event brief"
    ],
    "evidence": "Project association",
    "technology": [],
    "dateLabel": "2026 · challenge 4",
    "source": "https://promptwars.in/promptwarsVirtual.html",
    "project": "stadiumsense-ai"
  },
  {
    "id": "event:promptwars-virtual-5",
    "slug": "promptwars-virtual-5",
    "title": "PromptWars Virtual Challenge 5",
    "description": "A celebration-planning brief supplied the context for the initial UtsavOS build.",
    "kind": "Competition and builds",
    "organizer": "PromptWars",
    "format": "Online",
    "type": [
      "Technical competition"
    ],
    "topic": [
      "AI and ML",
      "Workflow automation"
    ],
    "role": [
      "Builder"
    ],
    "evidence": "Project association",
    "technology": [],
    "date": "2026-10",
    "dateLabel": "October–November 2026",
    "source": "https://promptwars.in/promptwarsVirtual.html",
    "project": "utsavos"
  },
  {
    "id": "event:hidevs-mastra-agent-hackathon-2026",
    "slug": "hidevs-mastra-agent-hackathon-2026",
    "title": "HiDevs × Mastra AI Agent Hackathon",
    "description": "The original SchemeSeva event emphasized architecture review and building an agent-assisted service.",
    "kind": "Competition and builds",
    "organizer": "HiDevs and Mastra",
    "format": "Hybrid",
    "type": [
      "Hackathon"
    ],
    "topic": [
      "AI agents",
      "System architecture"
    ],
    "role": [
      "Builder",
      "Presenter"
    ],
    "evidence": "Owner-reported participation",
    "technology": [
      "Mastra",
      "Qdrant",
      "Enkrypt AI"
    ],
    "dateLabel": "20 June–12 July 2026",
    "city": "Bengaluru",
    "source": "https://luma.com/ai-5pw4",
    "project": "schemeseva",
    "date": "2026-06-20",
    "venue": "OJone (finale)"
  },
  {
    "id": "event:inception-ii-world-models-2026",
    "slug": "inception-ii-world-models-2026",
    "title": "Inception II: World Models Hackathon",
    "description": "A hybrid world-model event that Kaushik reports joining through its online track with Criscris.",
    "kind": "Competition and builds",
    "organizer": "The Launchd and Interact Studio",
    "format": "Hybrid",
    "type": [
      "Hackathon"
    ],
    "topic": [
      "AI and ML",
      "System architecture"
    ],
    "role": [
      "Builder"
    ],
    "evidence": "Owner-reported participation",
    "technology": [
      "Reactor"
    ],
    "date": "2026-08-22",
    "dateLabel": "22–23 August 2026",
    "city": "Bengaluru",
    "source": "https://inception-ii.devfolio.co/",
    "project": "criscris-inception"
  },
  {
    "id": "event:webmcp-challenge-2026",
    "slug": "webmcp-challenge-2026",
    "title": "The WebMCP Challenge",
    "description": "The browser-tool challenge supplied the context for LoadGuard 3D’s proposal and authorization workflow.",
    "kind": "Competition and builds",
    "organizer": "Devpost challenge",
    "format": "Online",
    "type": [
      "Technical competition"
    ],
    "topic": [
      "Security and governance",
      "AI agents"
    ],
    "role": [
      "Builder"
    ],
    "evidence": "Owner-reported participation",
    "technology": [
      "WebMCP"
    ],
    "date": "2026-08-25",
    "dateLabel": "25 August–3 September 2026 · submissions",
    "source": "https://webmcp.devpost.com/rules",
    "project": "loadguard-3d"
  },
  {
    "id": "event:hackerrank-orchestrate-2026-08",
    "slug": "hackerrank-orchestrate-2026-08",
    "title": "HackerRank Orchestrate — August",
    "description": "The Message Notification Router brief prompted the ShieldRouter solution and its routing and validation logic.",
    "kind": "Competition and builds",
    "organizer": "HackerRank",
    "format": "Online",
    "type": [
      "Technical competition"
    ],
    "topic": [
      "Software engineering",
      "System architecture"
    ],
    "role": [
      "Builder"
    ],
    "evidence": "Project association",
    "technology": [],
    "date": "2026-08",
    "dateLabel": "August 2026",
    "source": "https://www.hackerrank.com/contests",
    "project": "shieldrouter"
  },
  {
    "id": "event:hackerrank-orchestrate-2026-09",
    "slug": "hackerrank-orchestrate-2026-09",
    "title": "HackerRank Orchestrate — September",
    "description": "A cash-flow modelling challenge prompted the Buy or Wait? project.",
    "kind": "Competition and builds",
    "organizer": "HackerRank",
    "format": "Online",
    "type": [
      "Technical competition"
    ],
    "topic": [
      "Software engineering",
      "Data engineering"
    ],
    "role": [
      "Builder"
    ],
    "evidence": "Project association",
    "technology": [],
    "date": "2026-09-12",
    "dateLabel": "12–13 September 2026",
    "source": "https://www.hackerrank.com/hackerrank-orchestrate-september26",
    "project": "buy-or-wait"
  },
  {
    "id": "event:hackerrank-orchestrate-2026-10",
    "slug": "hackerrank-orchestrate-2026-10",
    "title": "HackerRank Orchestrate — October",
    "description": "The Ghost Data Still Exists task prompted a point-in-time reconstruction solution.",
    "kind": "Competition and builds",
    "organizer": "HackerRank",
    "format": "Online",
    "type": [
      "Technical competition"
    ],
    "topic": [
      "Data engineering",
      "Software engineering"
    ],
    "role": [
      "Builder"
    ],
    "evidence": "Project association",
    "technology": [],
    "date": "2026-10-24",
    "dateLabel": "24–25 October 2026",
    "source": "https://www.hackerrank.com/contests",
    "project": "ghosttrace-guard"
  },
  {
    "id": "event:flip-the-switch-2026",
    "slug": "flip-the-switch-2026",
    "title": "Flip the Switch Hackathon",
    "description": "The business workflow track supplied the brief for SwitchForge’s release validation workflow.",
    "kind": "Competition and builds",
    "organizer": "WeMakeDevs and DevTools Academy",
    "format": "Online",
    "type": [
      "Hackathon"
    ],
    "topic": [
      "Developer tooling",
      "Software engineering"
    ],
    "role": [
      "Built from event brief"
    ],
    "evidence": "Project association",
    "technology": [],
    "date": "2026-11-04",
    "dateLabel": "4–7 November 2026",
    "source": "https://www.wemakedevs.org/hackathons/switch",
    "project": "switchforge"
  },
  {
    "id": "event:kaggle-vibe-coding-capstone",
    "slug": "kaggle-vibe-coding-capstone",
    "title": "Kaggle 5-Day AI Agents Intensive — Vibe Coding capstone",
    "description": "BuildSpec Agent was prepared as a course capstone about turning early ideas into an implementation blueprint.",
    "kind": "Competition and builds",
    "organizer": "Kaggle and Google",
    "format": "Online",
    "type": [
      "Developer program"
    ],
    "topic": [
      "AI agents",
      "Product engineering"
    ],
    "role": [
      "Builder"
    ],
    "evidence": "Owner-reported participation",
    "technology": [],
    "source": "https://www.kaggle.com/competitions/vibecoding-agents-capstone-project/",
    "project": "buildspec-agent",
    "references": [
      {
        "label": "Companion Kaggle course schedule",
        "url": "https://www.kaggle.com/competitions/5-day-ai-agents-intensive-vibecoding-course-with-google/overview"
      }
    ],
    "date": "2026-06-19",
    "dateLabel": "19 June–6 July 2026 (Pacific Time)"
  },
  {
    "id": "event:unleash-llm-innovation-challenge",
    "slug": "unleash-llm-innovation-challenge",
    "title": "UNLEASH LLM Innovation Challenge",
    "description": "The challenge provided the context for VaaniPlan’s voice-first daily planning prototype.",
    "kind": "Competition and builds",
    "organizer": "YuvAI and 1M1B",
    "format": "Unspecified",
    "type": [
      "Technical competition"
    ],
    "topic": [
      "AI and ML",
      "Product engineering"
    ],
    "role": [
      "Builder"
    ],
    "evidence": "Owner-reported participation",
    "technology": [],
    "source": "https://unleashllm.in/",
    "project": "vaaniplan",
    "challenge": "vaaniplan-unleash-llm-innovation-challenge"
  }
];

export const eventCatalog = [...featuredEvents, ...additionalEvents];
export const eventBySlug = new Map(eventCatalog.map(event => [event.slug, event]));
