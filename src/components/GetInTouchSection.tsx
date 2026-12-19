import { Mail } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";
import ContactForm from "@/components/ContactForm";
import { trackEvent } from "@/utils/analytics";

const emailAddress = "kaushikyellanki@gmail.com";

export default function GetInTouchSection({ expanded }: { expanded: boolean }) {
  return (
    <section id="contact" className={`footer-contact${expanded ? " footer-contact-expanded" : ""}`}
      tabIndex={-1} aria-labelledby="contact-title">
      {expanded ? <SectionHeading
        id="contact-title"
        title="Get in Touch"
        description="I'm open to software and AI roles, project collaborations, and conversations about building practical AI systems."
      /> : <h2 id="contact-title" className="record-title">Get in Touch</h2>}
      {expanded && <ContactForm />}
      <a href={`mailto:${emailAddress}`} className="text-link"
        onClick={() => trackEvent("email_click", { location: "contact", destination: "mailto" })}>
        <Mail size={16} aria-hidden="true" /><span>{emailAddress}</span>
      </a>
    </section>
  );
}
