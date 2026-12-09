import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { EventSummary } from "@/data/eventTypes";

export default function EventCard({ event, archiveSearch }: { event: EventSummary; archiveSearch?: string }) {
  return <article className="event-card">
    <p className="event-card-topic">{event.topic[0]}</p>
    <h3 className="professional-subheading">
      <Link className="event-card-link" id={archiveSearch === undefined ? undefined : "archive-event-" + event.slug}
        to={"/event/" + event.slug} state={archiveSearch === undefined ? undefined : { fromEventArchive: true, archiveSearch }}>
        {event.title}<ArrowUpRight size={18} aria-hidden="true" />
      </Link>
    </h3>
    <p className="copy">{event.description}</p>
    <p className="event-card-meta">{[event.dateLabel, event.city ?? event.format].filter(Boolean).join(" · ")}</p>
    <p className="event-card-role">{event.role.join(" · ")} <span>· {event.kind}</span></p>
  </article>;
}
