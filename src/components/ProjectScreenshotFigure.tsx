import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import type { ProjectScreenshot } from "@/data/projectTaxonomy";
import { getProjectImageUrl, isProjectImageAvailable } from "@/utils/projectMedia";

export default function ProjectScreenshotFigure({ screenshot }: { screenshot: ProjectScreenshot }) {
  const [failed, setFailed] = useState(false);
  const { alt, caption, width, height } = screenshot;
  const url = getProjectImageUrl(screenshot.file);
  if (failed || !isProjectImageAvailable(url)) return null;

  return <figure className="project-figure">
    <img src={url} alt={alt} width={width} height={height} loading="lazy" decoding="async" onError={() => setFailed(true)} />
    <figcaption className="meta">
      {caption && <span>{caption}</span>}
      <a className="text-link" href={url} target="_blank" rel="noopener noreferrer" aria-label={`Open full-size screenshot: ${alt}`}>
        Open full-size screenshot <ArrowUpRight size={15} aria-hidden="true" />
      </a>
    </figcaption>
  </figure>;
}
