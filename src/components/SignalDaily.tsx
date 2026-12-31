import { ArrowLeft, ArrowRight, ArrowUpRight, Mail, Newspaper, Radio } from "lucide-react";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import catalog from "@/data/newsletters.json" with { type: "json" };
import { usePageSeo } from "@/utils/seo";
import { SIGNAL_DAILY_URL } from "@/data/signalDailyUrl";
import { fetchLatestSignalEdition, latestSignalEditionUrl, type LatestSignalEdition } from "@/data/signalDailyLatest";
import { trackEvent } from "@/utils/analytics";
import { useSearchMeasurement } from "@/hooks/useSearchMeasurement";
import "./SignalDaily.css";

type Story = { headline: string; summary: string; why: string; source: string; url: string; published_at: string };
type Edition = { id: string; version: number; slug: string; title: string; topic: string; intro: string; closing: string; publishedAt: string; items: Story[] };
const editions = [...catalog as Edition[]].sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
const topics = [...new Set(editions.map(record => record.topic))];

function Subscribe() {
  const username = import.meta.env.VITE_BUTTONDOWN_USERNAME || "";
  return (
    <aside className="signal-subscribe" aria-labelledby="signal-subscribe-title">
      <Mail size={20} aria-hidden="true" />
      <h2 className="professional-heading" id="signal-subscribe-title">Get Signal Daily by email</h2>
      {/^[a-zA-Z0-9_-]+$/.test(username) ? (
        <form action={`https://buttondown.com/api/emails/embed-subscribe/${username}`} method="post" data-clarity-mask="true"
          onSubmit={() => trackEvent("signal_daily_interaction", { action: "subscribe" })}>
          <label htmlFor="signal-email">Email address</label>
          <input id="signal-email" name="email" type="email" required autoComplete="email" placeholder="you@example.com" />
          <input type="hidden" name="embed" value="1" />
          <button className="action golden-surface" type="submit">Subscribe <ArrowRight size={16} aria-hidden="true" /></button>
          <p className="meta">Buttondown manages confirmation and unsubscribe. Confirm your address to opt in.</p>
        </form>
      ) : (
        <p className="copy">Email subscriptions are not activated yet. Editions will be readable here without signing up.</p>
      )}
    </aside>
  );
}

type LatestState =
  | { status: "loading" | "unavailable" }
  | { status: "ready"; edition: LatestSignalEdition | null };

function LatestPublicEdition() {
  const [state, setState] = useState<LatestState>({ status: "loading" });
  useEffect(() => {
    const controller = new AbortController();
    let active = true;
    const timeout = window.setTimeout(() => {
      controller.abort();
      if (active) setState({ status: "unavailable" });
    }, 5000);
    fetchLatestSignalEdition(controller.signal)
      .then(edition => {
        if (active && !controller.signal.aborted) setState({ status: "ready", edition });
      })
      .catch(() => {
        if (active) setState({ status: "unavailable" });
      })
      .finally(() => window.clearTimeout(timeout));
    return () => {
      active = false;
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, []);

  return <section className="signal-archive" aria-labelledby="signal-latest-title">
    <h2 className="professional-heading professional-subheading" id="signal-latest-title">Latest public edition</h2>
    {state.status === "ready" && state.edition ? (
      <article className="edition-card edition-latest golden-surface">
        <p className="signal-edition-meta">
          <span>{state.edition.topic}</span>
          <time dateTime={state.edition.published_at}>{state.edition.published_at.slice(0, 10)}</time>
        </p>
        <h3 className="professional-heading">
          <a href={latestSignalEditionUrl(state.edition)}
            onClick={() => trackEvent("signal_daily_interaction", { action: "edition_open" })}>
            {state.edition.title}
          </a>
        </h3>
        <p className="copy">{state.edition.intro}</p>
        <a className="text-link" href={latestSignalEditionUrl(state.edition)}>Read the full edition <ArrowUpRight size={15} aria-hidden="true" /></a>
      </article>
    ) : (
      <div className="signal-empty">
        <Newspaper size={24} aria-hidden="true" />
        <div>
          <p role="status" className="copy">{state.status === "loading" ? "Checking the independent reader…" :
            state.status === "ready" ? "No edition has been published on the independent reader yet." :
            "The latest edition could not be loaded."}</p>
          <a className="text-link" href={SIGNAL_DAILY_URL}>Open Signal Daily <ArrowUpRight size={15} aria-hidden="true" /></a>
        </div>
      </div>
    )}
  </section>;
}

function EditionMeta({ edition }: { edition: Edition }) {
  return <p className="signal-edition-meta">
    <span>{edition.topic}</span>
    <time dateTime={edition.publishedAt}>{edition.publishedAt.slice(0, 10)}</time>
  </p>;
}

function EditionCard({ edition, latest }: { edition: Edition; latest: boolean }) {
  return (
    <article className={latest ? "edition-card edition-latest golden-surface" : "edition-card golden-surface"}>
      {latest && <p className="eyebrow">Latest edition</p>}
      <EditionMeta edition={edition} />
      <h3 className="professional-heading"><Link to={`/newsletter/${edition.slug}`}
        onClick={() => trackEvent("signal_daily_interaction", { action: "edition_open" })}>{edition.title}</Link></h3>
      <p className="copy">{edition.intro}</p>
    </article>
  );
}

function isPublicSource(value: string) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && !url.username && !url.password;
  } catch {
    return false;
  }
}

function EditionArticle({ edition }: { edition: Edition }) {
  return (
    <article className="reading-width signal-article">
      <header className="signal-article-heading">
        <p className="eyebrow">Signal Daily</p>
        <h1 className="page-title professional-heading" tabIndex={-1} data-route-heading>{edition.title}</h1>
        <EditionMeta edition={edition} />
        <p className="signal-intro">{edition.intro}</p>
      </header>
      {edition.items.map((item, index) => (
        <section key={`${index}-${item.url}`} className="signal-story">
          <h2 className="professional-heading professional-subheading">{item.headline}</h2>
          <p className="signal-story-copy">{item.summary}</p>
          <p className="signal-context"><strong>Why it matters</strong> {item.why}</p>
          <div className="signal-source">
            {isPublicSource(item.url) && (
              <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-link"
                onClick={() => trackEvent("signal_daily_interaction", { action: "article_source" })}>
                Source: {item.source} <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            {item.published_at && (
              <time className="meta" dateTime={item.published_at}>Source date: {item.published_at.slice(0, 10)}</time>
            )}
          </div>
        </section>
      ))}
      <p className="signal-closing">{edition.closing}</p>
    </article>
  );
}

export function NewsletterPage() {
  const { slug } = useParams();
  const [query, setQuery] = useState("");
  const [topic, setTopic] = useState("");
  const measureSearch = useSearchMeasurement("signal_daily_interaction");
  const edition = slug ? editions.find(record => record.slug === slug) : undefined;
  usePageSeo(edition ? `${edition.title} | Signal Daily | Kaushik Yellanki` : slug
    ? "Edition not found | Signal Daily | Kaushik Yellanki" : "Signal Daily Newsletter Archive | Kaushik Yellanki",
    edition ? edition.intro.replace(/\s+/g, " ").trim().slice(0, 160) : slug
    ? "This edition has not been published in the Signal Daily archive."
    : "Read Signal Daily editions on AI, reviewed by a human and linked to original sources. Browse the newsletter archive by title and topic.",
    edition ? `/newsletter/${encodeURIComponent(edition.slug)}` : slug ? null : "/newsletter");

  const search = query.trim().toLowerCase();
  const filtered = editions.filter(record => (!topic || record.topic === topic) && `${record.title} ${record.intro}`.toLowerCase().includes(search));
  return (
    <div className={slug ? "wrap signal-daily signal-reading" : "wrap signal-daily"}>
      <nav aria-label="Newsletter navigation" className="signal-navigation">
        <Link to="/" className="text-link"><ArrowLeft size={17} aria-hidden="true" />Back to Portfolio</Link>
        {slug && <Link to="/newsletter" className="text-link">All editions <ArrowRight size={15} aria-hidden="true" /></Link>}
      </nav>
      {slug ? (
        edition ? <EditionArticle edition={edition} /> : (
          <section className="reading-width signal-missing">
            <p className="eyebrow">Signal Daily</p>
            <h1 className="page-title professional-heading" tabIndex={-1} data-route-heading>Edition not found</h1>
            <p className="copy">This edition has not been published here.</p>
            <a className="text-link" href={SIGNAL_DAILY_URL}>Browse the independent Signal Daily website <ArrowUpRight size={15} aria-hidden="true" /></a>
          </section>
        )
      ) : (
        <>
          <div className="signal-masthead">
            <header>
              <p className="eyebrow"><Radio size={19} aria-hidden="true" />AI Newsletter</p>
              <h1 className="professional-heading" tabIndex={-1} data-route-heading>Signal Daily</h1>
              <p className="copy">A briefing on AI, reviewed by a human and linked to original sources.</p>
              <p className="copy">Explore the latest published briefing here, or visit the independent reader for the full archive.</p>
              <a className="text-link" href={SIGNAL_DAILY_URL}>Read Signal Daily <ArrowUpRight size={15} aria-hidden="true" /></a>
            </header>
            <Subscribe />
          </div>
          <LatestPublicEdition />
          <section className="signal-archive" aria-labelledby="signal-archive-title">
            <h2 className="professional-heading professional-subheading" id="signal-archive-title">Edition archive (historical)</h2>
            {editions.length > 0 && (
              <div className="signal-filters" data-clarity-mask="true">
                <label>Search editions<input type="search" value={query} onChange={event => {
                  setQuery(event.target.value);
                  measureSearch(Boolean(event.target.value.trim()));
                }} /></label>
                <label>Topic<select value={topic} onChange={event => {
                  setTopic(event.target.value);
                  trackEvent("signal_daily_interaction", { action: "topic_filter" });
                }}>
                  <option value="">All topics</option>
                  {topics.map(value => <option key={value}>{value}</option>)}
                </select></label>
              </div>
            )}
            {filtered.length > 0 ? (
              <div className="edition-list">
                {filtered.map(record => <EditionCard key={record.id} edition={record} latest={!search && !topic && record === editions[0]} />)}
              </div>
            ) : (
              <div role="status" className="signal-empty">
                <Newspaper size={24} aria-hidden="true" />
                <div>
                  <h3 className="professional-heading">{editions.length ? "No matching editions" : "No published editions yet"}</h3>
                  <p className="copy">{editions.length ? "Try a different search or topic." : "Older editions from the historical portfolio catalog will appear here if available."}</p>
                </div>
              </div>
            )}
          </section>
        </>
      )}
      {edition && <footer className="reading-width signal-footer">
        <Link to="/newsletter" className="text-link"><ArrowLeft size={17} aria-hidden="true" />Signal Daily archive</Link>
      </footer>}
    </div>
  );
}
