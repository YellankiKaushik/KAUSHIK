# Vercel + OpenRouter Setup

This portfolio is prepared for Vercel deployment with a server-side OpenRouter chatbot route. The frontend must never receive the OpenRouter API key.

The chatbot architecture is knowledge-first:

- The frontend deterministic engine creates the verified local answer first.
- The frontend sends the visitor message and up to six recent visitor turns. The API derives the answer and category from the same deterministic engine and checked-in portfolio records.
- Older clients can still send `localAnswer`, `category`, and assistant turns. The API validates their shape and ignores that context when constructing the trusted answer and provider request.
- OpenRouter is the second answer-generation layer and may only rewrite or refine the verified local answer.
- If OpenRouter is unavailable or not configured, the chatbot uses the verified local answer.
- The chatbot uses a cost-aware AI gate. Simple, refusal, contact, education, and certification questions are answered locally. OpenRouter is used only for meaningful portfolio explanation, project, skills, experience, achievement, writing, and role-fit questions.
- The API enforces the same category gate, input and output limits, and a 12-second provider timeout. It allows up to 20 provider calls per minute and two concurrent calls per warm function instance. The visitor receives the local answer if the instance reaches either limit.
- Set and verify a credit limit on the dedicated portfolio key in OpenRouter. If both Production and Preview use paid enhancement, separate keys and limits make spend easier to isolate. The in-process counters reset across instances and cold starts. If a deployment-wide request budget is needed, use a shared or edge limiter before the provider call and return the deterministic answer when the limit is reached.

## Vercel Project Settings

Canonical host verified 25 October 2026: `https://kaaush.vercel.app/`. In project `kaushik`, verified alias `kaaushik.vercel.app` redirects there with status 307. This was read-only inspection; no alias was changed. The existing SPA also serves the static Signal Daily archive/reader; its private editor, database and Ollama remain local. See [reader architecture](../portfolio-docs/NEWSLETTER_ARCHITECTURE.md). Keep signup and provider email disabled pending separate acceptance.

- Framework preset: Vite
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`

## Environment Variables

Add these in the Vercel project dashboard:

```txt
OPENROUTER_API_KEY=your_openrouter_api_key_here
OPENROUTER_MODEL=openai/gpt-4o-mini
OPENROUTER_SITE_URL=https://your-vercel-domain.vercel.app
OPENROUTER_SITE_NAME=Kaushik Yellanki Portfolio
```

Do not create or use `VITE_OPENROUTER_API_KEY`. Any variable prefixed with `VITE_` can be exposed to frontend code.

## API Route

The chatbot calls:

```txt
POST /api/portfolio-chat
```

Example request:

```json
{
  "message": "Tell me about AGROGUIA.AI.",
  "conversation": [
    {
      "role": "user",
      "content": "Who is Kaushik?"
    },
    {
      "role": "assistant",
      "content": "Kaushik Yellanki is an AI Systems Builder and Software Developer."
    }
  ]
}
```

Example response:

```json
{
  "answer": "AGROGUIA.AI is a full-stack AI farm advisory dashboard/MVP...",
  "source": "openrouter",
  "category": "project_detail"
}
```

## Local Fallback

The frontend keeps the deterministic local chatbot engine. GitHub Pages uses it directly. If the Vercel API route fails, times out, or OpenRouter is not configured, the chatbot answers from the same local portfolio knowledge base.

The serverless route loads the shared knowledge engine without browser asset imports. Relative JavaScript specifiers resolve to the emitted modules in the Vercel package. CI imports the packaged handler and exercises the same validation and fallback tests.

## GitHub Pages Backup

GitHub Pages files and workflow remain in the repository for now. Keep GitHub Pages active until the Vercel preview and production deployment are verified.

## Phase 10 Updates

After the final Vercel production domain is known, update:

- canonical URL
- sitemap URLs
- robots sitemap URL
- Open Graph URL
- JSON-LD URL
- manifest `start_url`, `scope`, and icon paths
- promoted portfolio links in external profiles or README files
