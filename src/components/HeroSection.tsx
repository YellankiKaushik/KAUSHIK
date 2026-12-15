import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import HeroIntro from "@/components/HeroIntro";
import { publicProfile } from "@/data/publicProfile";
import HeroMedia from "@/components/HeroMedia";
import { trackEvent } from "@/utils/analytics";

const profiles = [
  { Icon: Github, label: "GitHub", url: "https://github.com/YellankiKaushik", event: "github_click", destination: "github_profile" },
  { Icon: Linkedin, label: "LinkedIn", url: "https://www.linkedin.com/in/yellankikaushik/", event: "linkedin_click", destination: "linkedin_profile" },
  { Icon: Mail, label: "Email", url: "mailto:kaushikyellanki@gmail.com", event: "email_click", destination: "mailto" },
] as const;

export default function HeroSection() {
  return <div className="wrap hero">
    <div className="hero-editorial">
      <p className="hero-role">{publicProfile.title}</p>
      <h1>Kaushik <span>Yellanki</span></h1>
      <HeroIntro />
      <p className="hero-intro">{publicProfile.introduction}</p>
      <div className="actions">
        <Link className="action golden-surface" to="/#projects" data-tour-target="explore-work">Explore my work <ArrowDown size={16} aria-hidden="true" /></Link>
        <Link className="quiet-action golden-surface" to="/#contact">Get in touch <ArrowUpRight size={16} aria-hidden="true" /></Link>
      </div>
      <div className="hero-utilities">
        <nav className="socials" aria-label="My profiles and email" data-tour-target="profiles">
          {profiles.map(({ Icon, label, url, event, destination }) => (
            <a className="social-link golden-surface" href={url} key={label} target={url.startsWith("https:") ? "_blank" : undefined} rel="noopener noreferrer"
              onClick={() => trackEvent(event, { location: "hero", destination })}>
              <Icon aria-hidden="true" />{label}
            </a>
          ))}
        </nav>
      </div>
    </div>
    <HeroMedia />
  </div>;
}
