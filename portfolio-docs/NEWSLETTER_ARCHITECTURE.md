# Signal Daily reader architecture

## Content-to-code mapping

| Surface | Implementation | Content authority |
|---|---|---|
| Entry from the portfolio | Header and footer links open the verified independent [Signal Daily site](https://yellankikaushik.github.io/AI-el-bolet-n/). The former homepage section after Contact is historical. | The standalone Signal Daily reader |
| `/newsletter` archive | `NewsletterPage` in `SignalDaily.tsx`, route in `src/App.tsx` | `src/data/newsletters.json`; title/intro search and topic filter |
| `/newsletter/:slug` edition | Same component and router | Exact matching exported public edition; missing slugs show an absent-edition state |
| Newsletter SEO | `NewsletterPage` effect and `src/utils/seo.ts` | Archive copy or the actual exported edition title/intro; absent editions have no canonical URL |
| Canonical host | `index.html`, SEO helper, `public/sitemap.xml`, `public/robots.txt`, package homepage | Owner-selected `https://kaaush.vercel.app/`, confirmed against Vercel mappings on 25 October |
| Optional email signup | `Subscribe` component in `SignalDaily.tsx` | Valid public `VITE_BUTTONDOWN_USERNAME`. Deployment assignment was outside the December source check. |
| Portfolio facts | Relevant `portfolio-docs/` files and mapped portfolio surfaces | Reviewed and approved personal/project facts; unreviewed extraction remains unreviewed |

The static catalog is empty. The archive shows the empty-reader state and an unknown slug shows missing-edition feedback. The route shell omits the contact footer on both pages. The sitemap lists the archive and contains zero edition URLs. [Reader](../src/components/SignalDaily.tsx) · [Shell](../src/App.tsx) · [Catalog](../src/data/newsletters.json) · [Sitemap](../public/sitemap.xml)

## Publication workflow

When public editions exist, readers can search by title or introduction and filter by topic.

New editions are published only on the independent Signal Daily website through its reviewed GitHub Pages workflow. The historical portfolio routes and catalog remain available for compatibility, with a link to the independent reader; do not duplicate future exports here. The historical catalog search and source-attributed detail behavior remain intact.

The portfolio renders the reviewed JSON edition catalog. Drafting, review and publication occur in the separate authoring workflow. Only public edition fields reach the reader.

[Reader maintenance guide](../docs/SIGNAL_DAILY.md)
