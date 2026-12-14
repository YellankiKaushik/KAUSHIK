import { useEffect, useLayoutEffect, useRef, useState, type MouseEvent } from "react";
import { Menu, Newspaper } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import ScrollIndex from "@/components/ScrollIndex";
import ThemeSelector from "@/components/ThemeSelector";
import { trackEvent } from "@/utils/analytics";
import { focusAnchor } from "@/utils/anchorScroll";
import type { MiniMeTracking } from "@/hooks/useMiniMeTracking";
import { eventSectionTitle } from "@/data/eventTypes";

const sections = [
  { id: "home", label: "Home", navLabel: "Home" },
  { id: "experience", label: "Experience", navLabel: "Experience" },
  { id: "skills", label: "Skills & Expertise", navLabel: "Skills" },
  { id: "projects", label: "Selected Work", navLabel: "Projects" },
  { id: "community", label: eventSectionTitle, navLabel: "Events" },
  { id: "education", label: "Education", navLabel: "Education" },
  { id: "certifications", label: "Certificates & Credentials", navLabel: "Certificates" },
  { id: "achievements", label: "Achievements", navLabel: "Achievements" },
  { id: "contact", label: "Get in Touch", navLabel: "Contact" },
];
type NavigationProps = { miniMeTracking: MiniMeTracking; previewMenu?: boolean; previewPath?: string };

export default function Navigation({ miniMeTracking, previewMenu, previewPath }: NavigationProps) {
  const location = useLocation();
  const pathname = previewPath ?? location.pathname;
  const hash = previewPath ? "" : location.hash;
  const menu = useRef<HTMLDetailsElement>(null);
  const header = useRef<HTMLElement>(null);
  const capsule = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState("home");
  const close = () => { if (menu.current) menu.current.open = false; };

  useLayoutEffect(() => {
    const list = capsule.current;
    if (!list) return;
    const selected = list.querySelector<HTMLAnchorElement>("a[aria-current]");
    const measure = () => {
      if (!selected || !list.offsetWidth) {
        list.removeAttribute("data-selected");
        return;
      }
      list.style.setProperty("--pill-left", `${selected.offsetLeft}px`);
      list.style.setProperty("--pill-width", `${selected.offsetWidth}px`);
      list.setAttribute("data-selected", "");
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(list);
    for (const item of list.children) observer.observe(item);
    return () => observer.disconnect();
  }, [active, pathname]);

  useEffect(() => close(), [pathname, hash]);
  useLayoutEffect(() => {
    const details = menu.current;
    if (!previewMenu || !details) return;
    const desktop = window.matchMedia("(min-width: 79rem)");
    const wasOpen = details.open;
    const sync = () => { details.open = !desktop.matches; };
    sync();
    desktop.addEventListener("change", sync);
    return () => {
      desktop.removeEventListener("change", sync);
      details.open = wasOpen && !desktop.matches;
    };
  }, [previewMenu]);
  useEffect(() => {
    // A tap can blur the summary before the link receives its click.
    const dismiss = (event: Event) => {
      if (menu.current?.open && !menu.current.hasAttribute("data-tour-menu-preview") &&
        event.target instanceof Node && !menu.current.contains(event.target)) close();
    };
    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("focusin", dismiss);
    const desktop = window.matchMedia("(min-width: 79rem)");
    const closeOnResize = () => { if (!menu.current?.hasAttribute("data-tour-menu-preview")) close(); };
    desktop.addEventListener("change", closeOnResize);
    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("focusin", dismiss);
      desktop.removeEventListener("change", closeOnResize);
    };
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    const targets = sections.flatMap(({ id }) => {
      const target = document.getElementById(id);
      return target ? [target] : [];
    });
    let frame: number | undefined;

    const update = () => {
      frame = undefined;
      // The activation line includes the page's 16px scroll padding.
      const activationLine = (header.current?.offsetHeight ?? 64) + 20;
      const section = targets.find(item => item.getBoundingClientRect().bottom > activationLine);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const atBottom = maxScroll > 0 && window.scrollY >= maxScroll - 2;
      const id = window.scrollY <= 2 ? "home" : atBottom ? "contact" : section?.id ?? "contact";
      setActive(id);
    };
    const schedule = () => { frame ??= requestAnimationFrame(update); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    const observer = new ResizeObserver(schedule);
    targets.forEach(target => observer.observe(target));
    if (header.current) observer.observe(header.current);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      observer.disconnect();
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, [pathname]);

  const jumpAgain = (id: string, event: MouseEvent<HTMLAnchorElement>) => {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    close();
    if (pathname === "/" && hash === "#" + id) {
      event.preventDefault();
      const target = document.getElementById(id);
      if (target) focusAnchor(target, true);
    }
  };
  const sectionLink = ({ id, navLabel }: typeof sections[number], selected: string) => (
    <Link to={"/#" + id} onClick={event => jumpAgain(id, event)}
      aria-current={pathname === "/" && selected === id ? "location" : undefined}>{navLabel}</Link>
  );

  return <>
  <header className="site-header" ref={header}>
    <a href="#main-content" className="skip-link">Skip to content</a>
    <nav className="wrap site-nav" aria-label="Portfolio">
      <Link className="brand" to="/#home" aria-label="Kaushik Yellanki home"
        onClick={event => { jumpAgain("home", event); trackEvent("nav_logo_click", { label: "KY" }); }}>
        <span className="monogram" aria-hidden="true">KY</span><span className="brand-name">Kaushik Yellanki</span>
      </Link>
      <ul className="nav-links golden-surface" ref={capsule} data-tour-target="desktop-navigation">{sections.map(item => <li key={item.id}>{sectionLink(item, active)}</li>)}</ul>
      <details className="nav-menu" ref={menu} data-tour-menu-preview={previewMenu || undefined} onKeyDown={e => {
        if (e.key === "Escape" && menu.current?.open) {
          e.preventDefault();
          close();
          menu.current.querySelector("summary")?.focus({ preventScroll: true });
        }
      }}>
        <summary className="menu-trigger golden-surface" data-tour-target="menu-trigger"><Menu size={18} aria-hidden="true" />Menu</summary>
        <ul className="menu-list">{sections.map(item => <li key={item.id}>{sectionLink(item, active)}</li>)}</ul>
      </details>
      <div className="nav-utilities">
        <ThemeSelector miniMeTracking={miniMeTracking} />
        <Link className="pub-link golden-surface" to="/newsletter" onClick={close} aria-label="Signal Daily" data-tour-target="signal"
          aria-current={pathname.startsWith("/newsletter") ? "page" : undefined}>
          <Newspaper size={16} aria-hidden="true" /> <span>Signal Daily</span>
        </Link>
      </div>
    </nav>
  </header>
  {pathname === "/" && <ScrollIndex sections={sections} active={active} onJump={jumpAgain} />}
  </>;
}
