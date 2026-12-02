// Adapted from Kokonut UI's Scroll Index by Dorian Baffier (MIT, see public/licenses).
import { type KeyboardEvent, type MouseEvent, type PointerEvent, useLayoutEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { stopAnchorScroll } from "@/utils/anchorScroll";
import "./ScrollIndex.css";

type ScrollIndexProps = {
  sections: readonly { id: string; label: string }[];
  active: string;
  onJump: (id: string, event: MouseEvent<HTMLAnchorElement>) => void;
};

type Tick = { position: number; scroll: number };

function nearestTick(ticks: Tick[], position: number) {
  return ticks.reduce((nearest, tick, index) => (
    Math.abs(tick.position - position) < Math.abs(ticks[nearest].position - position) ? index : nearest
  ), 0);
}

export default function ScrollIndex({ sections, active, onJump }: ScrollIndexProps) {
  const [focused, setFocused] = useState<string | null>(null);
  const [hovered, setHovered] = useState<number | null>(null);
  const [ticks, setTicks] = useState<Tick[]>([]);
  const track = useRef<HTMLOListElement>(null);
  const pointer = useRef<{ id: number; y: number; dragging: boolean } | null>(null);
  const suppressClick = useRef(false);
  const activeIndex = sections.findIndex(section => section.id === active);

  useLayoutEffect(() => {
    const list = track.current;
    if (!list) return;
    const targets = sections.map(({ id }) => document.getElementById(id));

    function measure() {
      const page = document.documentElement;
      const end = Math.max(0, page.scrollHeight - page.clientHeight);
      const offset = parseFloat(getComputedStyle(page).scrollPaddingTop) || 0;
      const height = list?.clientHeight ?? 0;
      const last = sections.length - 1;
      // Keep proportional section spacing while leaving separate 24px hit targets.
      const gap = height && last > 0 ? Math.min(24 / height, 1 / last) : 0;
      const remaining = 1 - gap * last;
      setTicks(targets.map((target, index) => {
        const top = target ? window.scrollY + target.getBoundingClientRect().top - offset : 0;
        const scroll = index === 0 ? 0 : index === last ? end : Math.max(0, Math.min(top, end));
        const fraction = end > 0 ? scroll / end : index / Math.max(1, last);
        return { position: index * gap + remaining * fraction, scroll };
      }));
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    observer.observe(document.body);
    targets.forEach(target => { if (target) observer.observe(target); });
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [sections]);

  function moveFocus(event: KeyboardEvent<HTMLElement>) {
    const links = Array.from(event.currentTarget.querySelectorAll<HTMLAnchorElement>("a"));
    const index = links.indexOf(event.target as HTMLAnchorElement);
    if (index < 0) return;

    const next = {
      ArrowUp: Math.max(0, index - 1),
      ArrowDown: Math.min(links.length - 1, index + 1),
      Home: 0,
      End: links.length - 1,
    }[event.key];
    if (next === undefined) return;
    event.preventDefault();
    links[next]?.focus({ preventScroll: true });
  }

  function beginScrub(event: PointerEvent<HTMLElement>) {
    if (event.button !== 0 || !event.isPrimary || event.shiftKey || event.altKey || event.ctrlKey || event.metaKey) return;
    suppressClick.current = false;
    pointer.current = { id: event.pointerId, y: event.clientY, dragging: false };
  }

  function trackPosition(clientY: number) {
    const bounds = track.current?.getBoundingClientRect();
    if (!bounds?.height) return 0;
    return Math.max(0, Math.min(1, (clientY - bounds.top) / bounds.height));
  }

  function scrub(event: PointerEvent<HTMLElement>) {
    if (ticks.length < 2) return;
    const start = pointer.current;
    const position = trackPosition(event.clientY);
    if (start?.id !== event.pointerId) {
      if (event.pointerType === "mouse") setHovered(nearestTick(ticks, position));
      return;
    }
    if (!start.dragging) {
      if (Math.abs(event.clientY - start.y) < 4) return;
      event.currentTarget.setPointerCapture(event.pointerId);
      stopAnchorScroll();
      event.currentTarget.dataset.scrubbing = "";
      start.dragging = true;
      suppressClick.current = true;
    }

    setHovered(nearestTick(ticks, position));
    const right = ticks.findIndex((tick, index) => index > 0 && tick.position >= position);
    const next = right < 0 ? ticks.length - 1 : right;
    const [from, to] = [ticks[next - 1], ticks[next]];
    const fraction = (position - from.position) / (to.position - from.position);
    window.scrollTo({ top: from.scroll + fraction * (to.scroll - from.scroll), behavior: "instant" });
  }

  function endScrub(event: PointerEvent<HTMLElement>) {
    const start = pointer.current;
    if (start?.id !== event.pointerId) return;
    pointer.current = null;
    event.currentTarget.removeAttribute("data-scrubbing");
    if (start.dragging && event.type === "pointerup" && ticks.length) {
      const position = trackPosition(event.clientY);
      const tick = ticks[nearestTick(ticks, position)];
      const height = track.current?.clientHeight ?? 0;
      if (Math.abs(tick.position - position) * height <= 7) window.scrollTo({ top: tick.scroll, behavior: "instant" });
    }
    if (event.pointerType !== "mouse" || !event.currentTarget.matches(":hover")) setHovered(null);
  }

  function cancelScrubClick(event: MouseEvent<HTMLElement>) {
    if (!suppressClick.current || event.detail === 0) return;
    suppressClick.current = false;
    event.preventDefault();
    event.stopPropagation();
  }

  return (
    <nav
      className="scroll-index"
      aria-label="Homepage scroll index"
      onKeyDown={moveFocus}
      onBlur={event => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(null);
      }}
      onPointerDown={beginScrub}
      onPointerMove={scrub}
      onPointerUp={endScrub}
      onPointerCancel={endScrub}
      onLostPointerCapture={endScrub}
      onPointerLeave={event => {
        if (pointer.current?.dragging) return;
        endScrub(event);
        setHovered(null);
      }}
      onClickCapture={cancelScrubClick}
    >
      <ol className="scroll-index-track" ref={track} role="list">
        {sections.map(({ id, label }, index) => (
          <li key={id} style={{ top: `${(ticks[index]?.position ?? index / Math.max(1, sections.length - 1)) * 100}%` }}>
            <Link
              className="scroll-index-link"
              to={"/#" + id}
              draggable={false}
              onClick={event => onJump(id, event)}
              onFocus={() => setFocused(id)}
              aria-current={active === id ? "location" : undefined}
              aria-label={label}
              tabIndex={(focused ?? active) === id ? 0 : -1}
              data-passed={index < activeIndex || undefined}
              data-hovered={hovered === index || undefined}
              data-near={hovered !== null && Math.abs(index - hovered) === 1 || undefined}
            >
              <span className="scroll-index-label" aria-hidden="true">{label}</span>
              <span className="scroll-index-marker" aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ol>
    </nav>
  );
}
