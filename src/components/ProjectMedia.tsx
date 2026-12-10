import { useState } from "react";
import { ImageIcon } from "lucide-react";
import type { ProjectSummary } from "@/data/projectTaxonomy";

import { getProjectImageUrl, isProjectImageAvailable } from "@/utils/projectMedia";

export default function ProjectMedia({ project, compact = false }: { project: ProjectSummary; compact?: boolean }) {
  const [failedUrl, setFailedUrl] = useState<string>();
  const first = project.media?.[0];
  const image = first && getProjectImageUrl(first.file);
  const available = isProjectImageAvailable(image) && image !== failedUrl;
  if (!available && compact) return null;

  return <div className="project-media">
    {available
      ? <img src={image} alt={first?.alt ?? ""} width={first?.width} height={first?.height}
          loading="lazy" decoding="async" onError={() => setFailedUrl(image)} />
      : <div className="project-placeholder">
          <ImageIcon size={22} strokeWidth={1.5} aria-hidden="true" />
          <span>Screenshot unavailable</span>
        </div>}
  </div>;
}
