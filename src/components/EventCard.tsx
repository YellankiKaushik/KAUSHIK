import { ArrowUpRight, CodeXml, MessagesSquare, Presentation, Wrench } from "lucide-react";
import { Link } from "react-router-dom";
import type { EventSummary } from "@/data/eventTypes";

const eventIcons = {
  Buildathon: CodeXml,
  Conference: Presentation,
  "Developer program": Wrench,
  Hackathon: CodeXml,
  Meetup: MessagesSquare,
  Networking: MessagesSquare,
  "Startup event": Presentation,
  "Technical competition": CodeXml,
  "Technical talk": Presentation,
  Workshop: Wrench,
} satisfies Record<EventSummary["type"][number], typeof CodeXml>;

export default function EventCard({ event, archiveSearch }: { event: EventSummary; archiveSearch?: string }) {
  const Icon = eventIcons[event.type[0]] ?? MessagesSquare;
  return <article className="event-card">
    <div className="event-card-header">
      <span className="event-card-icon" aria-hidden="true"><Icon size={19} /></span>
      <div>
        <p className="event-card-type">{event.type[0] ?? event.kind}</p>
        <p className="event-card-meta">
          {event.dateLabel && <time dateTime={event.date}>{event.dateLabel}</time>}
          <span>{event.city ?? (event.format === "Unspecified" ? undefined : event.format)}</span>
        </p>
      </div>
    </div>
    <h3 className="record-title">
      <Link className="event-card-link" id={archiveSearch === undefined ? undefined : "archive-event-" + event.slug}
        to={"/event/" + event.slug} state={archiveSearch === undefined ? undefined : { fromEventArchive: true, archiveSearch }}>
        {event.title}
      </Link>
    </h3>
    <p className="meta event-card-organizer">{event.organizer}</p>
    <p className="copy">{event.description}</p>
    <div className="event-card-end">
      {event.topic.length > 0 && <p className="event-card-topic">{event.topic.join(" · ")}</p>}
      <div className="event-card-footer">
        <p className="event-card-role">
          {event.role.join(" · ")}
          {(event.evidence === "Organizer program" || event.evidence === "Project association") && <span>{event.evidence}</span>}
        </p>
        <span className="event-card-action" aria-hidden="true">Read event <ArrowUpRight size={16} /></span>
      </div>
    </div>
  </article>;
}
