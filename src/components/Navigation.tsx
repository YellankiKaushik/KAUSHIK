import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Menu, Newspaper } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import { trackEvent } from "@/utils/analytics";

const primary = [
  ["home", "Home"], ["experience", "Experience"], ["skills", "Skills"],
  ["projects", "Projects"], ["certifications", "Certificates"],
  ["achievements", "Achievements"], ["contact", "Contact"],
];
const mobile = [...primary.slice(0, 4), ["education", "Education"], ...primary.slice(4)];

export default function Navigation() {
  const { pathname, hash } = useLocation();
  const menu = useRef<HTMLDetailsElement>(null);
  const header = useRef<HTMLElement>(null);
  const capsule = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState("home");
  const activePrimary = active === "education" ? "projects" : active;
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
  }, [activePrimary, pathname]);

  useEffect(() => close(), [pathname, hash]);
  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if (menu.current?.open && event.target instanceof Node && !menu.current.contains(event.target)) close();
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>("main > section[id], footer#contact"));
    let frame: number | undefined;

    const update = () => {
      frame = undefined;
      // The activation line includes the page's 16px scroll padding.
      const activationLine = (header.current?.offsetHeight ?? 64) + 20;
      const section = sections.find(item => item.getBoundingClientRect().bottom > activationLine);
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const id = maxScroll > 0 && window.scrollY >= maxScroll - 2 ? "contact" : section?.id ?? "home";
      setActive(id);
    };
    const schedule = () => { frame ??= requestAnimationFrame(update); };
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame !== undefined) cancelAnimationFrame(frame);
    };
  }, [pathname, hash]);

  const jumpAgain = (id: string) => {
    close();
    if (pathname === "/" && hash === "#" + id) {
      const target = document.getElementById(id);
      target?.focus({ preventScroll: true });
      target?.scrollIntoView();
    }
  };
  const sectionLink = ([id, label]: string[], selected: string) => (
    <Link to={"/#" + id} onClick={() => jumpAgain(id)}
      aria-current={pathname === "/" && selected === id ? "location" : undefined}>{label}</Link>
  );

  return <header className="site-header" ref={header}>
    <a href="#main-content" className="skip-link">Skip to content</a>
    <nav className="wrap site-nav" aria-label="Portfolio">
      <Link className="brand" to="/#home" aria-label="Kaushik Yellanki home"
        onClick={() => { jumpAgain("home"); trackEvent("nav_logo_click", { label: "KY" }); }}>
        <span className="monogram" aria-hidden="true">KY</span><span className="brand-name">Kaushik Yellanki</span>
      </Link>
      <ul className="nav-links golden-surface" ref={capsule}>{primary.map(item => <li key={item[0]}>{sectionLink(item, activePrimary)}</li>)}</ul>
      <details className="nav-menu" ref={menu} onBlur={e => {
        if (!e.currentTarget.contains(e.relatedTarget)) close();
      }} onKeyDown={e => {
        if (e.key === "Escape" && menu.current?.open) {
          close();
          menu.current.querySelector("summary")?.focus();
        }
      }}>
        <summary className="menu-trigger golden-surface"><Menu size={18} aria-hidden="true" />Menu</summary>
        <ul className="menu-list">{mobile.map(item => <li key={item[0]}>{sectionLink(item, active)}</li>)}</ul>
      </details>
      <div className="nav-utilities">
        <Link className="pub-link golden-surface" to="/newsletter" onClick={close}
          aria-current={pathname.startsWith("/newsletter") ? "page" : undefined}>
          <Newspaper size={16} aria-hidden="true" /> Signal Daily
        </Link>
      </div>
    </nav>
  </header>;
}
