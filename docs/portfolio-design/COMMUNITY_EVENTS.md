# Technology Events and Community Meetups

The homepage section follows Selected Work. Four events with public first-person accounts cover coding agents, developer tooling, agent security and early-stage product work. The header and Scroll Index use the same Community section anchor. The homepage imports four summaries. Detailed event prose is loaded per route.

The event archive at `/events` searches public descriptions, organizers, locations, roles, technologies and technical topics. It supports repeatable URL parameters for event type, technical focus, participation, format, location, technology and organizer. A result matches any selected value within a dimension and every active dimension. Choose newest, oldest, alphabetical or curated order. Events without a usable date sort after dated records in both chronological directions. Date labels may express a period, advertised dates or a finale independently of the date key used for sorting.

Each `/event/:slug` page uses plain text chapters with stable links, event context, participation, project references and public writing links where supported. The archive keeps search and filter state in the URL and restores the last position and link focus from browser history. Existing challenge profiles keep their URLs and link to compatible event narratives. Project detail pages derive related events from the same catalog. Event pages link shared project editions and explicitly related programs by stable slug.

Homepage and archive cards use an event-type icon, date and location, organizer, topics and participation. The title is the single keyboard stop for the card. The footer repeats the participation role and gives sighted readers a visible action. Detail pages group the date, location, organizer and participation in a definition list above the chapters. Organizer-only and project-association entries retain their qualifying labels.

Add future events by following this workflow.

1. Reconcile the identity, edition and relationships in the canonical event inventory.
2. Choose the public-safe scope separately from internal evidence. Use the strongest available evidence to qualify the role and keep agenda descriptions separate from the attendee account.
3. Add a summary in [eventCatalog.ts](../../src/data/eventCatalog.ts) using [eventTypes.ts](../../src/data/eventTypes.ts). When featured, move the summary to [featuredEvents.ts](../../src/data/featuredEvents.ts).
4. Add an event narrative JSON file in `src/data/event-narratives/` with the corresponding slug and stable chapter IDs. The route discovers it automatically. Add public links after checking provenance and applicable rights.
5. Link a project, event or legacy challenge only when the relationship is established. Keep registration proofs, private research, draft artifacts and identity-sensitive material in the research workspace.
6. After rights clearance, place approved event photographs under public/events/media and declare each relative file, dimensions, meaningful alt text, caption and credit in the event catalog. Link approved recordings or slides as public references. Events without available photographs omit the photo section.
7. Add an indexable event route to the [sitemap](../../public/sitemap.xml) and run the [catalog tests](../../tests/event-discovery.test.mjs) and [browser checks](../../tests/browser/events.mjs) against both hosting bases. Metadata is client-rendered. The sitemap uses the existing production domain as the canonical origin.

Four organizer-program entries have unconfirmed participation. No cleared event media was available, so the page design uses text-first cards and the articles omit galleries. Link public posts to their original pages and review permission separately before embedding images or video. The site publishes the presentation-safe event catalog. Private records, outcomes awaiting evidence and media awaiting clearance remain in the research workspace.
