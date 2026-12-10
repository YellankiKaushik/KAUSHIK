import { AnimatePresence, LazyMotion, domAnimation, m, useInView, useIsPresent, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Pause, Play } from "lucide-react";
import { type PointerEvent, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import SectionHeading from "@/components/SectionHeading";
import "./CertificationsSection.css";

const certifications = [
  {
    title: "Alteryx Auto Insights Micro-Credential",
    issuer: "Alteryx",
    topic: "Building measures and breakdowns, interpreting results, and sharing insights.",
    link: "https://www.credly.com/badges/4cd6ee80-176b-426c-827f-eb434696c22c/public_url",
  },
  {
    title: "Alteryx Designer Core Certification",
    issuer: "Alteryx",
    topic: "Cleaning, blending, and transforming data with Alteryx Designer workflows.",
    link: "https://www.credly.com/badges/de36773d-5970-4088-9964-4aded97fa808/public_url",
  },
  {
    title: "Alteryx Foundational Micro-Credential",
    issuer: "Alteryx",
    topic: "Core Designer tools, data types, and common analytics tasks.",
    link: "https://www.credly.com/badges/20c52c2f-9b0d-44d9-8d5e-1da28e1b2bfd/public_url",
  },
  {
    title: "Full-stack application development training",
    issuer: "College-based training",
    topic: "Full-stack application development with .NET.",
    link: "/experience/wipro-talentnext-dotnet",
  },
  {
    title: "Machine Learning Fundamentals Micro-Credential",
    issuer: "Alteryx",
    topic: "Choosing machine learning techniques, preparing data, and evaluating models.",
    link: "https://www.credly.com/badges/9758c6ff-ab67-48e5-83bf-2589da4605b6/public_url",
  },
  {
    title: "Make Agentic AI Work for You",
    issuer: "IBM SkillsBuild",
    topic: "AI agents, retrieval-augmented generation, and multi-agent systems.",
    link: "https://www.credly.com/badges/fecb2723-c3f4-4e1a-813a-76f402ff80ff/public_url",
  },
  {
    title: "AWS Academy Graduate - Cloud Architecting",
    issuer: "AWS Training & Certification",
    topic: "Designing cloud infrastructure and applying AWS architecture best practices.",
    link: "https://www.credly.com/badges/1e618cad-5474-4023-8cca-2c4e61d99c04/public_url",
  },
  {
    title: "AWS Academy Graduate - ML Foundations",
    issuer: "AWS Training & Certification",
    topic: "Machine learning fundamentals in the AWS cloud.",
    link: "https://www.credly.com/badges/0f908261-53e5-4532-9892-0d92a0992081/public_url",
  },
  {
    title: "CCNA: Enterprise Networking, Security & Automation",
    issuer: "Cisco",
    topic: "Enterprise networking, network security, and automation.",
    link: "https://www.credly.com/badges/15f81fc6-b7a7-40da-be09-6e4e42a1a67c/public_url",
  },
  {
    title: "CCNA: Switching, Routing & Wireless Essentials",
    issuer: "Cisco",
    topic: "Network switching, routing, and wireless connectivity.",
    link: "https://www.credly.com/badges/e5ce3b74-89e1-47e8-bce9-68c0906571e0/public_url",
  },
  {
    title: "Machine Learning for All",
    issuer: "University of London",
    topic: "How training data shapes machine learning models and their predictions.",
    link: "https://coursera.org/share/0e5760685e18a9a003ee4b8c8251e1a7",
  },
  {
    title: "Tata - Data Visualisation Job Simulation",
    issuer: "Forage",
    topic: "Choosing visuals and presenting data insights for a business audience.",
    link: "/experience/forage-tata-data-visualisation",
  },
  {
    title: "Deloitte Australia - Data Analytics Simulation",
    issuer: "Forage",
    topic: "Analyzing data and communicating findings in a simulated client scenario.",
    link: "/experience/forage-deloitte-data-analytics",
  },
  {
    title: "Tech Saksham program certificate",
    issuer: "Tech Saksham Program",
    topic: "I contributed to and tested an educational prediction prototype.",
    link: "/experience/edunet-ai-engineer",
  },
  {
    title: "AI Agents Intensive capstone badge",
    issuer: "Kaggle with Google",
    topic: "I received an event-related badge in my Kaggle account.",
    link: "/experience/kaggle-ai-agents-intensive-2026",
  },
];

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
    <p className="credential-issuer">{credential.issuer}</p>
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
