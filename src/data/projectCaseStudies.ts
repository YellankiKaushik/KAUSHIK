export type CaseStudySection = {
  id: string;
  title: string;
  paragraphs?: readonly string[];
  items?: readonly string[];
  steps?: readonly string[];
};

type CaseStudy = { sections: readonly CaseStudySection[] };

const modules = import.meta.glob<CaseStudy>("./case-studies/*.json", { import: "default" });

export const caseStudyLoaders = Object.fromEntries(
  Object.entries(modules).map(([path, load]) => [path.slice("./case-studies/".length, -5), load]),
);
