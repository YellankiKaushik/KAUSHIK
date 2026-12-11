import { AnimatePresence, LazyMotion, domAnimation, m, useInView, useIsPresent, useReducedMotion } from "framer-motion";
import { certifications } from "@/data/careerRecords";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";
import "./CertificationsSection.css";

const pageSize = 4;
const pageCount = Math.ceil(certifications.length / pageSize);
const rotationInterval = 2000;

const pageMotion = {
  enter: (direction: number) => ({ x: direction * 60, opacity: 0 }),
  visible: { x: 0, opacity: 1 },
  exit: (direction: number) => ({
    x: direction * -60,
    opacity: 0,
    transition: { duration: 0.2, ease: "easeIn" as const },
  }),
};

type Gesture = {
  id: number;
  x: number;
  y: number;
  time: number;
  dragging: boolean;
};

function CredentialLink({ credential, index, reducedMotion }: {
  credential: typeof certifications[number];
  index: number;
  reducedMotion: boolean;
}) {
  const isPresent = useIsPresent();
  const isExternal = credential.link.startsWith("https://");
  const props = {
    className: "credential-link golden-surface",
    draggable: false,
    tabIndex: isPresent ? undefined : -1,
  };
  const content = <>
    <h3 className="professional-heading">{credential.title}</h3>
    <p className="credential-issuer">{credential.issuer} · {credential.kind}</p>
    <span className="credential-action">{isExternal ? "View Credential" : "Read about the program"} <ArrowUpRight size={13} aria-hidden="true" /></span>
  </>;

  return (
    <m.li
      className="credential-item"
      initial={reducedMotion ? false : { opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: reducedMotion ? 0 : 0.36, delay: reducedMotion ? 0 : index * 0.075, ease: "easeOut" }}
      aria-hidden={!isPresent}
    >
      {isExternal ?
        <a {...props} href={credential.link} target="_blank" rel="noopener noreferrer"
          aria-label={`View ${credential.title} credential from ${credential.issuer} (opens in a new tab)`}>{content}</a> :
        <Link {...props} to={credential.link} aria-label={`Read about ${credential.title}`}>{content}</Link>}
    </m.li>
  );
}

export default function CertificationsSection() {
  const [selection, setPage] = useState({ page: 0, direction: 0 });
  const { page, direction } = selection;
  const reducedMotion = useReducedMotion() === true;
  const carousel = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLUListElement>(null);
  const pager = useRef<HTMLDivElement>(null);
  const gesture = useRef<Gesture | null>(null);
  const suppressClick = useRef(false);
  const settledPage = useRef(0);
  const inView = useInView(viewport, { amount: 0.28, margin: "-64px 0px -8px 0px" });
  const [tabVisible, setTabVisible] = useState(true);
  const [rotationPreference, setRotationPreference] = useState<boolean | null>(null);
  const [hovered, setHovered] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);
  const [interacting, setInteracting] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const rotationEnabled = rotationPreference ?? !reducedMotion;
  const canRotate = rotationEnabled && inView && tabVisible && !hovered && !focusWithin && !interacting;
  const pageData = certifications.slice(page * pageSize, (page + 1) * pageSize);

  useEffect(() => {
    function readVisibility() { setTabVisible(!document.hidden); }
    document.addEventListener("visibilitychange", readVisibility);
    readVisibility();
    return () => document.removeEventListener("visibilitychange", readVisibility);
  }, []);

  useEffect(() => {
    if (!canRotate) return;

    let timer = window.setTimeout(advance, rotationInterval);
    function advance() {
      if (document.hidden || gesture.current || carousel.current?.contains(document.activeElement)) return;
      // A delayed animation can finish before rotation continues, without catching up on missed pages.
      if (!reducedMotion && settledPage.current !== selection.page) {
        timer = window.setTimeout(advance, 100);
        return;
      }
      setPage({ page: (selection.page + 1) % pageCount, direction: 1 });
      setAnnouncement("");
    }
    return () => window.clearTimeout(timer);
  }, [canRotate, reducedMotion, selection]);

  function selectPage(target: number, travel = target > page ? 1 : -1) {
    setPage({ page: target, direction: target === page ? direction : travel });
    setAnnouncement(`Certifications page ${target + 1} of ${pageCount}`);
  }

  function clearGesture(viewport: HTMLDivElement) {
    gesture.current = null;
    setInteracting(false);
    viewport.removeAttribute("data-dragging");
    viewport.style.removeProperty("--credential-drag");
  }

  function cancelGesture(event: PointerEvent<HTMLDivElement>) {
    if (gesture.current?.id === event.pointerId) clearGesture(event.currentTarget);
  }

  function startGesture(event: PointerEvent<HTMLDivElement>) {
    if (!event.isPrimary || event.button !== 0) return;
    suppressClick.current = false;
    setInteracting(true);
    gesture.current = { id: event.pointerId, x: event.clientX, y: event.clientY, time: event.timeStamp, dragging: false };
  }

  function moveGesture(event: PointerEvent<HTMLDivElement>) {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const dy = Math.abs(event.clientY - start.y);
    const viewport = event.currentTarget;

    if (!start.dragging) {
      if (dy >= 8 && dy >= Math.abs(dx)) {
        clearGesture(viewport);
        return;
      }
      if (Math.abs(dx) < 8 || Math.abs(dx) < dy * 1.2) return;
      start.dragging = true;
      suppressClick.current = true;
      viewport.setPointerCapture(event.pointerId);
      viewport.dataset.dragging = "";
    }
    if (!reducedMotion) viewport.style.setProperty("--credential-drag", `${Math.max(-36, Math.min(36, dx * 0.24))}px`);
  }

  function finishGesture(event: PointerEvent<HTMLDivElement>) {
    const start = gesture.current;
    if (!start || start.id !== event.pointerId) return;
    const dx = event.clientX - start.x;
    const distance = Math.abs(dx);
    const swipe = start.dragging && (distance >= 65 || (distance >= 38 && event.timeStamp - start.time < 180));
    clearGesture(event.currentTarget);
    if (!swipe) return;
    if (grid.current?.contains(document.activeElement)) {
      pager.current?.querySelector<HTMLButtonElement>('[aria-current="page"]')?.focus({ preventScroll: true });
    }
    const delta = dx < 0 ? 1 : -1;
    selectPage((page + delta + pageCount) % pageCount, delta);
  }

  return (
    <div className="wrap band">
      <SectionHeading title="Certificates & Credentials" />

      <div
        className="credential-carousel"
        ref={carousel}
        role="group"
        aria-label="Certification pages"
        aria-roledescription="carousel"
        onPointerEnter={event => { if (event.pointerType === "mouse") setHovered(true); }}
        onPointerLeave={event => { if (event.pointerType === "mouse") setHovered(false); }}
        onFocus={() => setFocusWithin(true)}
        onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setFocusWithin(false); }}
      >
        <div className="credential-controls">
          <button
            className="credential-rotation golden-surface"
            type="button"
            aria-label={rotationEnabled ? "Pause certificate slideshow" : "Play certificate slideshow"}
            onClick={() => setRotationPreference(!rotationEnabled)}
          >
            {rotationEnabled ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
            {rotationEnabled ? "Pause" : "Play"}
          </button>
          <div className="credential-pages" ref={pager} role="group" aria-label="Choose a certification page">
            {Array.from({ length: pageCount }, (_, index) => (
              <button
                key={index}
                className="golden-surface"
                type="button"
                aria-label={`Show certifications page ${index + 1}`}
                aria-current={index === page ? "page" : undefined}
                onClick={() => selectPage(index)}
              >
                <span aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
        <div
          className="credential-window"
          ref={viewport}
          onPointerDown={startGesture}
          onPointerMove={moveGesture}
          onPointerUp={finishGesture}
          onPointerCancel={cancelGesture}
          onLostPointerCapture={event => {
            // Touch starts with implicit capture on the card, then transfers it here.
            if (event.target === event.currentTarget) cancelGesture(event);
          }}
          onPointerLeave={event => {
            if (!gesture.current?.dragging) clearGesture(event.currentTarget);
          }}
          onClickCapture={event => {
            if (!suppressClick.current || event.detail === 0) return;
            suppressClick.current = false;
            event.preventDefault();
            event.stopPropagation();
          }}
        >
          <div className="credential-track">
            <LazyMotion features={domAnimation} strict>
              <AnimatePresence mode="wait" custom={direction}>
                <m.ul
                  key={page}
                  ref={grid}
                  className="credential-grid"
                  data-page={page + 1}
                  role="list"
                  custom={direction}
                  variants={reducedMotion ? undefined : pageMotion}
                  initial={direction && !reducedMotion ? "enter" : false}
                  animate={reducedMotion ? undefined : "visible"}
                  exit={reducedMotion ? undefined : "exit"}
                  transition={{ duration: 0.3, ease: [0.22, 0.65, 0.3, 1] }}
                  onAnimationComplete={animation => { if (animation === "visible") settledPage.current = page; }}
                >
                  {pageData.map((credential, index) => (
                    <CredentialLink key={credential.link} credential={credential} index={index} reducedMotion={reducedMotion} />
                  ))}
                </m.ul>
              </AnimatePresence>
            </LazyMotion>
          </div>
        </div>

        <p className="sr-only" role="status">{announcement}</p>
      </div>
    </div>
  );
}
