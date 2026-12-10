import { projectWorkflows } from "@/data/projectWorkflows";

export default function EngineeringWorkflow({ slug, steps }: { slug: string; steps?: readonly string[] }) {
  const sequence = steps ?? projectWorkflows[slug];
  if (!sequence?.length) return null;

  return <figure className="project-study-flow">
    <figcaption>{slug === "vishwas-khata" ? "Hyderabad edition workflow" : "Implemented workflow"}</figcaption>
    <ol>{sequence.map(step => <li key={step}>{step}</li>)}</ol>
  </figure>;
}
