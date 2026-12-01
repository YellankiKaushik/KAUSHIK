import { useState } from "react";
import { ImageIcon } from "lucide-react";
import type { PortfolioProject } from "@/data/projects";

import { isProjectImageAvailable } from "@/utils/projectMedia";

export default function ProjectMedia({ project, textFallback = false }: { project: PortfolioProject; textFallback?: boolean }) {
  const [failedUrl, setFailedUrl] = useState<string>();
  const image = project.image;
  const available = isProjectImageAvailable(image) && image !== failedUrl;
  if (!available && textFallback) return null;

  return <div className="project-media">
    {available
      ? <img src={image} alt={project.title + " application screenshot"} width="1600" height="900"
          loading="lazy" decoding="async" onError={() => setFailedUrl(image)} />
      : <div className="project-placeholder">
          <ImageIcon size={22} strokeWidth={1.5} aria-hidden="true" />
          <span>Project image coming soon</span>
        </div>}
  </div>;
}
