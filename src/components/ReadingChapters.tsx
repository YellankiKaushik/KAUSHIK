import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { focusAnchor } from "@/utils/anchorScroll";

type Chapter = { id: string; title: string; paragraphs: readonly string[] };

export default function ReadingChapters({ chapters }: { chapters: readonly Chapter[] }) {
  const { hash, state } = useLocation();

  useEffect(() => {
    const heading = document.getElementById(hash.slice(1));
    if (heading && heading !== document.activeElement) focusAnchor(heading, false);
  }, [hash, chapters]);

  return <>
    {chapters.length > 2 && <nav className="project-study-nav" aria-label="On this page">
      <h2>On this page</h2>
      <ul>{chapters.map(chapter => <li key={chapter.id}>
        <Link className="text-link" to={{ hash: "#" + chapter.id }} state={state} replace>{chapter.title}</Link>
      </li>)}</ul>
    </nav>}
    {chapters.map(chapter => <section key={chapter.id} className="project-study-section" aria-labelledby={chapter.id}>
      <h2 className="record-title professional-subheading" id={chapter.id} tabIndex={-1}>{chapter.title}</h2>
      {chapter.paragraphs.map(paragraph => <p className="copy" key={paragraph}>{paragraph}</p>)}
    </section>)}
  </>;
}
