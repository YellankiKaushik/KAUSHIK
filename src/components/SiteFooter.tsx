import { ArrowUp, ArrowUpRight, Compass, Pause, Play } from "lucide-react";
import { Link } from "react-router-dom";
import GetInTouchSection from "@/components/GetInTouchSection";
import PrivacySettings from "@/components/PrivacySettings";
import type { CometMotion } from "@/hooks/useCometMotion";
import { publicProfile } from "@/data/publicProfile";
import { socialProfileLinks } from "@/data/socialProfileLinks";
import { SIGNAL_DAILY_URL } from "@/data/signalDailyUrl";
import { stopAnchorScroll } from "@/utils/anchorScroll";
import { trackEvent } from "@/utils/analytics";
import "./SiteFooter.css";

const groups = [
  { title: "Explore", links: [
    { label: "Engineering Projects", to: "/projects" },
    { label: "Professional Experience", to: "/experience" },
    { label: "Skills & Expertise", to: "/#skills" },
    { label: "Achievements", to: "/#achievements" },
  ] },
  { title: "Community", links: [
    { label: "Technology Events", to: "/events" },
    { label: "Challenges & Participation", to: "/experience/challenge-participation" },
    { label: "Technical Writing", to: "/writing" },
    { label: "Signal Daily", to: SIGNAL_DAILY_URL },
    { label: "Latest newsletter on portfolio", to: "/newsletter" },
  ] },
  { title: "Professional", links: [
    { label: "Education", to: "/#education" },
    { label: "Certifications", to: "/#certifications" },
    { label: "Get in Touch", to: "/#contact" },
  ] },
];

function backToTop() {
  stopAnchorScroll();
  window.scrollTo({ top: 0, behavior: "instant" });
  const heading = document.querySelector<HTMLElement>("[data-route-heading]");
  (heading ?? document.getElementById("main-content"))?.focus({ preventScroll: true });
}

type FooterContact = "full" | "compact";

const profileEvents = {
  GitHub: "github",
  LinkedIn: "linkedin",
  Medium: "medium",
  "Dev.to": "devto",
} as const satisfies Record<keyof typeof socialProfileLinks, string>;

function trackProfile(label: keyof typeof profileEvents) {
  const profile = profileEvents[label];
  const destination = `${profile}_profile`;
  trackEvent(`${profile}_click`, { location: "footer", destination });
}

export default function SiteFooter({ contact, replayTour, cometMotion }: {
  contact?: FooterContact; replayTour?: (trigger: HTMLElement) => void; cometMotion?: CometMotion;
}) {
  return <footer className="site-footer">
    <div className="wrap site-footer-content">
      {contact && <GetInTouchSection expanded={contact === "full"} />}
      <div className="site-footer-main">
        <div className="site-footer-brand">
          <Link to="/#home" className="site-footer-wordmark" aria-label="Kaushik Yellanki home">KAUSHIK<span>.</span></Link>
          <p className="copy">{publicProfile.title} · Building, experimenting and continuously learning.</p>
        </div>
        <nav className="site-footer-nav" aria-label="Footer navigation">
          {groups.map(({ title, links }) => <div key={title}>
            <h2 className="record-title">{title}</h2>
            <ul>{links.map(({ label, to }) => <li key={to}>{to === SIGNAL_DAILY_URL ? <a className="text-link" href={to}>{label}</a> : <Link className="text-link" to={to}>{label}</Link>}</li>)}</ul>
          </div>)}
          <div>
            <h2 className="record-title">Connect</h2>
            <ul>{(Object.keys(socialProfileLinks) as Array<keyof typeof socialProfileLinks>).map(label => <li key={label}>
              <a className="text-link" href={socialProfileLinks[label]} target="_blank" rel="noopener noreferrer" onClick={() => trackProfile(label)}>
                {label}<ArrowUpRight size={14} aria-hidden="true" />
              </a>
            </li>)}</ul>
          </div>
        </nav>
      </div>
      <div className="site-footer-bottom">
        <p className="meta">© {new Date().getFullYear()} Kaushik Yellanki</p>
        <div className="site-footer-actions">
          <PrivacySettings />
          {cometMotion?.canToggle && <button type="button" className="text-link" onClick={cometMotion.toggle}>
            {cometMotion.enabled ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            {cometMotion.enabled ? "Pause comet animation" : "Play comet animation"}
          </button>}
          {replayTour && <button type="button" className="text-link" onClick={event => replayTour(event.currentTarget)}>
            <Compass size={16} aria-hidden="true" /> Replay portfolio tour
          </button>}
          <button type="button" className="text-link" onClick={backToTop}>Back to Top <ArrowUp size={16} aria-hidden="true" /></button>
        </div>
      </div>
    </div>
  </footer>;
}
