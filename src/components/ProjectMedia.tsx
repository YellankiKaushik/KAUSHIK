import { useState } from "react";
import type { ProjectSummary } from "@/data/projectTaxonomy";

import { getProjectImageUrl, isProjectImageAvailable } from "@/utils/projectMedia";

export default function ProjectMedia({ project }: { project: ProjectSummary }) {
  const [failedUrl, setFailedUrl] = useState<string>();
  const first = project.media?.[0];
  const image = first && getProjectImageUrl(first.file);
  if (!first || !isProjectImageAvailable(image) || image === failedUrl) return null;

  return <div className="project-media">
    <img src={image} alt={first.alt} width={first.width} height={first.height}
      loading="lazy" decoding="async" onError={() => setFailedUrl(image)} />
  </div>;
}
