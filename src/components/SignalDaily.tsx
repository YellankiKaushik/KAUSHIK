import { ArrowLeft, Newspaper } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import catalog from "@/data/newsletters.json";
import { setPageSeo } from "@/utils/seo";

type Story = { headline: string; summary: string; why: string; source: string; url: string; published_at: string };
type Edition = { id: string; version: number; slug: string; title: string; topic: string; intro: string; closing: string; publishedAt: string; items: Story[] };
const editions = [...catalog as Edition[]].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));

function Subscribe() {
  const username = import.meta.env.VITE_BUTTONDOWN_USERNAME || "";
  if (!/^[a-zA-Z0-9_-]+$/.test(username)) return <p className="text-secondary-foreground">Email subscriptions are not activated yet. Editions will be readable here without signing up.</p>;
  return <form action={`https://buttondown.com/api/emails/embed-subscribe/${username}`} method="post" className="flex flex-wrap gap-3">
    <label className="w-full" htmlFor="signal-email">Get Signal Daily by email</label>
    <input id="signal-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" className="rounded-lg bg-white border border-muted-foreground/55 p-3 max-w-full" />
    <input type="hidden" name="embed" value="1" /><button className="action golden-surface" type="submit">Subscribe</button>
    <p className="w-full text-sm text-secondary-foreground">Buttondown manages confirmation and unsubscribe. Confirm your address to opt in.</p>
  </form>;
}

export function NewsletterPage() {
  const { slug } = useParams();
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("");
  const edition = slug ? editions.find(record => record.slug === slug) : undefined;
  useEffect(() => {
    if (edition) {
      setPageSeo(
        `${edition.title} | Signal Daily | Kaushik Yellanki`,
        edition.intro.replace(/\s+/g, " ").trim().slice(0, 160),
        `/newsletter/${encodeURIComponent(edition.slug)}`
      );
    } else if (slug) {
      setPageSeo(
        "Edition not found | Signal Daily | Kaushik Yellanki",
        "This edition has not been published in the Signal Daily archive.",
        null
      );
    } else {
      setPageSeo(
        "Signal Daily Newsletter Archive | Kaushik Yellanki",
        "Read Signal Daily editions on AI, reviewed by a human and linked to original sources. Browse the newsletter archive by title and topic.",
        "/newsletter"
      );
    }
  }, [edition, slug]);
  const filtered = editions.filter(record => (!topic || record.topic === topic) && `${record.title} ${record.intro}`.toLowerCase().includes(query.toLowerCase()));
  return (
    <div className="wrap publication reading-page break-words">
      <div className={slug ? "reading-width mx-auto" : undefined}>
        <nav aria-label="Newsletter navigation" className="mb-4 flex flex-wrap items-center gap-x-6">
          <Link to="/" className="inline-flex min-h-11 items-center gap-2 rounded-md text-sm font-semibold text-primary-light hover:underline">
            <ArrowLeft size={17} aria-hidden="true" />
            Portfolio
          </Link>
          {slug && (
            <Link to="/newsletter" className="inline-flex min-h-11 items-center rounded-md text-sm text-secondary-foreground hover:text-foreground hover:underline">
              All editions
            </Link>
          )}
        </nav>

        {slug ? (
          edition ? (
            <article className="publication-content">
              <header className="masthead">
                <p className="eyebrow">Signal Daily</p>
                <h1 className="page-title">{edition.title}</h1>
                <p className="mt-4 text-sm text-secondary-foreground">
                  {edition.topic} · <time dateTime={edition.publishedAt}>{edition.publishedAt.slice(0, 10)}</time>
                </p>
                <p className="mt-6 max-w-[68ch] whitespace-pre-line text-lg leading-relaxed">{edition.intro}</p>
              </header>
              {edition.items.map((item, index) => (
                <section key={`${index}-${item.url}`} className="border-b border-line py-6 golden-surface">
                  <h2 className="mb-3 text-2xl text-foreground">{item.headline}</h2>
                  <p className="mb-4 max-w-[70ch] whitespace-pre-line leading-relaxed">{item.summary}</p>
                  <p className="mb-4 rounded-lg border-l-2 border-primary/50 bg-primary/5 p-4 leading-relaxed"><strong>Why it matters:</strong> {item.why}</p>
                  {/^https?:\/\//.test(item.url) && (
                    <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-primary-light underline underline-offset-4">Source: {item.source}</a>
                  )}
                  {item.published_at && (
                    <time className="mt-2 block text-sm text-secondary-foreground" dateTime={item.published_at}>Source date: {item.published_at.slice(0, 10)}</time>
                  )}
                </section>
              ))}
              <p className="max-w-[70ch] whitespace-pre-line pt-8 leading-relaxed">{edition.closing}</p>
            </article>
          ) : (
            <section className="publication-content">
              <h1 className="mb-4 text-4xl text-foreground">Edition not found</h1>
              <p className="text-secondary-foreground">This edition has not been published here.</p>
            </section>
          )
        ) : (
          <>
            <header className="masthead">
              <p className="eyebrow flex items-center gap-2"><Newspaper size={16} />Newsletter archive</p>
              <h1 className="page-title">Signal Daily</h1>
              <p className="max-w-[52ch] text-lg leading-relaxed text-secondary-foreground">
                A briefing on AI, reviewed by a human and linked to original sources.
              </p>
            </header>

            {editions.length > 0 && (
              <div className="mb-6 grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(12rem,0.4fr)]">
                <label className="grid min-w-0 gap-2 text-sm text-secondary-foreground">
                  Search editions
                  <input className="min-w-0 rounded-lg border border-muted-foreground/55 bg-white p-3 text-body-foreground" type="search" value={query} onChange={event => setQuery(event.target.value)} />
                </label>
                <label className="grid min-w-0 gap-2 text-sm text-secondary-foreground">
                  Topic
                  <select className="min-w-0 rounded-lg border border-muted-foreground/55 bg-background p-3 text-body-foreground" value={topic} onChange={event => setTopic(event.target.value)}>
                    <option value="">All topics</option>
                    {[...new Set(editions.map(record => record.topic))].map(value => <option key={value}>{value}</option>)}
                  </select>
                </label>
              </div>
            )}

            {filtered.length > 0 ? (
              <div className="edition-list">
                {filtered.map(record => (
                  <article key={record.id} className="min-w-0 golden-surface">
                    <p className="text-sm text-secondary-foreground">{!query && !topic && record.id === editions[0]?.id && <strong className="mr-3 text-primary-light">Latest edition</strong>}{record.topic} · <time dateTime={record.publishedAt}>{record.publishedAt.slice(0, 10)}</time></p>
                    <h2 className="my-3 text-2xl text-foreground"><Link className="underline decoration-primary/50 underline-offset-4 hover:text-primary-light" to={`/newsletter/${record.slug}`}>{record.title}</Link></h2>
                    <p className="leading-relaxed text-secondary-foreground">{record.intro}</p>
                  </article>
                ))}
              </div>
            ) : (
              <div role="status" className="publication-empty golden-surface">
                <h2 className="mb-2 text-2xl text-foreground">{editions.length ? "No matching editions" : "No published editions yet"}</h2>
                <p className="text-secondary-foreground">{editions.length ? "Try a different search or topic." : "Published briefings will appear here once they have been approved."}</p>
              </div>
            )}
            <div className="mt-8 border-t border-line pt-6"><Subscribe /></div>
          </>
        )}
      </div>
    </div>
  );
}
