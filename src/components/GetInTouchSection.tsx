import { ArrowUpRight, BookOpenText, Code2, Mail, Linkedin, Github } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import { trackEvent } from "@/utils/analytics";

type ContactItem = {
  label: string;
  icon: JSX.Element;
  link: string;
  eventName?: string;
  secondaryEventName?: string;
  trackingParams: Record<string, string>;
};

const contacts: ContactItem[] = [
  {
    label: "Email",
    icon: <Mail className="w-4 h-4" aria-hidden="true" />,
    link: "mailto:kaushikyellanki@gmail.com",
    eventName: "email_click",
    trackingParams: {
      location: "contact",
      destination: "mailto",
    },
  },
  {
    label: "LinkedIn",
    icon: <Linkedin className="w-4 h-4" aria-hidden="true" />,
    link: "https://www.linkedin.com/in/yellankikaushik/",
    eventName: "linkedin_click",
    trackingParams: {
      location: "contact",
      destination: "linkedin_profile",
    },
  },
  {
    label: "GitHub",
    icon: <Github className="w-4 h-4" aria-hidden="true" />,
    link: "https://github.com/YellankiKaushik",
    eventName: "github_click",
    trackingParams: {
      location: "contact",
      destination: "github_profile",
    },
  },
  {
    label: "Medium",
    icon: <BookOpenText className="w-4 h-4" aria-hidden="true" />,
    link: "https://medium.com/@kaushikyellanki",
    eventName: "contact_medium_click",
    secondaryEventName: "medium_click",
    trackingParams: {
      label: "Medium",
      location: "contact",
      destination: "medium_profile",
    },
  },
  {
    label: "Dev.to",
    icon: <Code2 className="w-4 h-4" aria-hidden="true" />,
    link: "https://dev.to/kaushikyellanki",
    eventName: "contact_devto_click",
    secondaryEventName: "devto_click",
    trackingParams: {
      label: "Dev.to",
      location: "contact",
      destination: "devto_profile",
    },
  },
];

const [email, ...socialProfiles] = contacts;

function trackContact(item: ContactItem) {
  if (item.eventName) trackEvent(item.eventName, item.trackingParams);
  if (item.secondaryEventName) trackEvent(item.secondaryEventName, item.trackingParams);
}

export default function GetInTouchSection({ expanded = false }: { expanded?: boolean }) {
  const emailAddress = email.link.slice("mailto:".length);
  const contactLinks = (
    <nav className="contact-links" aria-label="Contact and social profiles">
      {(expanded ? socialProfiles : contacts).map(item => {
        const isEmail = item === email;
        return (
          <a key={item.label} href={item.link} className={isEmail ? "contact-email golden-surface" : "golden-surface"}
            target={isEmail ? undefined : "_blank"} rel={isEmail ? undefined : "noopener noreferrer"}
            onClick={() => trackContact(item)}>
            {item.icon}<span>{isEmail ? emailAddress : item.label}</span>
            {expanded && <ArrowUpRight className="contact-arrow" size={14} aria-hidden="true" />}
          </a>
        );
      })}
    </nav>
  );

  return (
    <footer id="contact" className={expanded ? "contact-ending contact-ending-expanded" : "contact-ending"} tabIndex={-1} aria-labelledby="contact-title">
      <div className="wrap contact-content">
        <SectionHeading
          id="contact-title"
          title="Get in Touch"
          description="I'm open to software and AI roles, project collaborations, and conversations about building practical AI systems."
        />
        {expanded ? <div className="contact-panel">
          <div className="contact-primary">
            <p>Email me directly</p>
            <a href={email.link} className="action golden-surface" onClick={() => trackContact(email)}>
              {email.icon}<span>{emailAddress}</span><ArrowUpRight size={16} aria-hidden="true" />
            </a>
          </div>
          {contactLinks}
        </div> : contactLinks}
      </div>
    </footer>
  );
}
