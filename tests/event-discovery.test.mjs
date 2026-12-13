import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";
import { createServer } from "vite";

const vite = await createServer({
  cacheDir: "node_modules/.cache/event-discovery-tests-" + process.pid,
  server: { middlewareMode: true },
  appType: "custom",
});
const { eventCatalog } = await vite.ssrLoadModule("/src/data/eventCatalog.ts");
const { discoverEvents, eventGroupKeys, eventOptions } = await vite.ssrLoadModule("/src/utils/eventDiscovery.ts");
const { projectCatalog } = await vite.ssrLoadModule("/src/data/projectCatalog.ts");
const { getEventPhotoFile } = await vite.ssrLoadModule("/src/utils/eventMedia.ts");
const { sortedChallenges } = await vite.ssrLoadModule("/src/data/challenges.ts");
await vite.close();

const discover = query => discoverEvents(new URLSearchParams(query));
const narrativeDir = new URL("../src/data/event-narratives/", import.meta.url);

test("the event catalog, chapters, projects and sitemap agree", () => {
  assert.equal(eventCatalog.length, 34);
  assert.equal(eventCatalog.filter(event => event.kind === "Community").length, 10);
  assert.equal(new Set(eventCatalog.map(event => event.id)).size, eventCatalog.length);
  assert.deepEqual(readdirSync(narrativeDir).sort(), eventCatalog.map(event => event.slug + ".json").sort());
  const sitemap = readFileSync(new URL("../public/sitemap.xml", import.meta.url), "utf8");
  assert.deepEqual([...sitemap.matchAll(/\/event\/([^<]+)/g)].map(match => match[1]).sort(), eventCatalog.map(event => event.slug).sort());
  for (const event of eventCatalog) {
    assert.match(event.slug, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    assert.equal(event.id, "event:" + event.slug);
    for (const slug of event.relatedEvents ?? []) {
      assert.notEqual(slug, event.slug);
      assert.ok(eventCatalog.some(target => target.slug === slug), event.id);
    }
    for (const photo of event.photos ?? []) {
      assert.ok(getEventPhotoFile(photo.file), event.id);
      assert.ok(existsSync(new URL("../public/events/media/" + photo.file, import.meta.url)), event.id);
      assert.ok(photo.alt.trim() && photo.caption.trim() && photo.credit.trim(), event.id);
      assert.ok(Number.isInteger(photo.width) && photo.width > 0 && Number.isInteger(photo.height) && photo.height > 0, event.id);
    }
    if (event.project) assert.ok(projectCatalog.some(project => project.slug === event.project), event.id);
    if (event.challenge) assert.ok(sortedChallenges.some(challenge => challenge.slug === event.challenge), event.id);
    for (const link of [event.source, event.publication, ...(event.references ?? []).map(reference => reference.url)].filter(Boolean)) {
      const url = new URL(link);
      assert.equal(url.protocol, "https:");
      assert.equal(url.username + url.password, "");
      assert.ok(!/[?&](?:tk|token|secret|registration)=/i.test(url.search), event.id);
    }
    const chapters = JSON.parse(readFileSync(new URL(event.slug + ".json", narrativeDir), "utf8"));
    assert.ok(chapters.length >= 2, event.id);
    assert.equal(new Set(chapters.map(chapter => chapter.id)).size, chapters.length, event.id);
    for (const chapter of chapters) {
      assert.match(chapter.id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/);
      assert.ok(!["event-photos", "references"].includes(chapter.id), event.id);
      assert.ok(chapter.title && chapter.paragraphs.length > 0 && chapter.paragraphs.every(Boolean));
    }
  }
});

test("agenda-only entries never become personal attendance or featured work", () => {
  const featured = eventCatalog.filter(event => event.featured !== undefined);
  assert.equal(featured.length, 4);
  assert.ok(featured.every(event => event.evidence === "Public first-person account" && event.role.includes("Attendee")));
  assert.equal(eventCatalog.filter(event => event.evidence === "Organizer program").length, 4);
  assert.ok(eventCatalog.filter(event => event.evidence === "Organizer program").every(event => event.role.join("") === "Participation unconfirmed"));
  assert.ok(!eventCatalog.some(event => event.slug.includes("upgrad")));
  assert.equal(eventCatalog.filter(event => event.publication).length, 6);
});

test("archive searches normalized public metadata and combines independent filter groups", () => {
  assert.equal(discover("q=  databricks hyderabad  ").events[0]?.slug, "beyond-agents-hyderabad-2026");
  assert.equal(discover("organizer=codex-community-events").events.length, 2);
  assert.equal(discover("organizer=codex-community-events&city=hyderabad").events[0]?.slug, "codex-meetup-hyderabad-2026");
  assert.equal(discover("q=pgvector").events[0]?.slug, "pghyd-meetup-13");
  assert.equal(discover("q=nosuch-event").events.length, 0);
  assert.equal(discover("role=participation-unconfirmed&city=hyderabad&type=meetup").events.length, 4);
  assert.equal(discover("type=meetup&type=workshop&city=hyderabad").events.length,
    discover("type=meetup&city=hyderabad").events.length + discover("type=workshop&city=hyderabad").events.length);
  assert.equal(discover("type=unknown&sort=constructor").events.length, 34);
  assert.equal(discover("sort=constructor").sort, "newest");
  for (const key of eventGroupKeys) assert.ok(eventOptions(key).every(option => option.count > 0));
});

test("chronology keeps unplaced dates last and sorting leaves the inputs intact", () => {
  assert.equal(discover("sort=oldest").events[0].slug, "pghyd-meetup-13");
  assert.equal(discover("sort=newest").events[0].slug, "n8n-meetup-nisum-hyderabad-2026");
  for (const sort of ["oldest", "newest"]) assert.ok(!discover("sort=" + sort).events.at(-1).date);
  const online = discover("format=online&sort=oldest").events;
  assert.equal(online.find(event => event.slug === "kaggle-vibe-coding-capstone")?.date, "2026-06-19");
  const featured = discover("sort=curated").events.slice(0, 4);
  assert.deepEqual(featured.map(event => event.featured), [0, 1, 2, 3]);
  assert.deepEqual(discover("sort=az").events.map(event => event.id), discover("sort=za").events.map(event => event.id).reverse());
});

test("event photo paths accept only local assets under the designated media folder", () => {
  assert.equal(getEventPhotoFile("meetup/group-photo.webp"), "meetup/group-photo.webp");
  for (const value of ["https://example.com/image.jpg", "../private/photo.png", "%2e%2e/photo.jpg", "photos\\image.jpg", "slide.svg", "photo.png?token=x"]) {
    assert.equal(getEventPhotoFile(value), undefined, value);
  }
});
