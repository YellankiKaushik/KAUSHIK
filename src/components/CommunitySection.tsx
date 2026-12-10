import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";
import EventCard from "@/components/EventCard";
import { featuredEvents } from "@/data/featuredEvents";
import { eventSectionTitle } from "@/data/eventTypes";
import "@/pages/community.css";

export default function CommunitySection() {
  return <div className="wrap band">
    <SectionHeading title={eventSectionTitle}
      description="I explore AI and software engineering through developer meetups, technical discussions and building challenges. I use these opportunities to test my skills on unfamiliar problems and bring relevant ideas back to my own projects." />
    <div className="event-grid event-featured">
      {featuredEvents.map(event => <EventCard key={event.id} event={event} />)}
    </div>
    <div className="projects-more">
      <Link className="action golden-surface" to="/events">Explore All Events <ArrowRight size={18} aria-hidden="true" /></Link>
    </div>
  </div>;
}
