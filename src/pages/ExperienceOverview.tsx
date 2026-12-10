import { useEffect } from "react";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { DetailLayout } from "@/components/DetailContent";
import { experiences, learningExperiences } from "@/data/experiences";
import { setPageSeo } from "@/utils/seo";

const [challenges, internship, techSaksham, ...campusRoles] = experiences;
const [kaggle, ...additionalTraining] = learningExperiences;
const groups = [
  { id: "engineering", title: "Engineering and internship", entries: [internship] },
  { id: "learning", title: "Technical training and professional learning", entries: [kaggle, techSaksham, ...additionalTraining] },
  { id: "campus", title: "Student communities", entries: campusRoles },
  { id: "competitive-building", title: "Challenges and competitive building", entries: [challenges] },
];

const description = "Explore my work in AI-assisted assessment, technical training, campus communities and time-bound engineering challenges.";

export default function ExperienceOverview() {
  useEffect(() => setPageSeo("Professional journey | Kaushik Yellanki", description, "/experience"), []);

  return <DetailLayout back="/#experience" label="Back to portfolio">
    <header className="detail-heading">
      <h1 className="page-title professional-heading" tabIndex={-1} data-route-heading>My professional journey</h1>
      <p className="prose-lead">{description}</p>
    </header>
    {groups.map(group => <section className="detail-section" aria-labelledby={group.id} key={group.id}>
      <h2 className="record-title professional-subheading mb-4" id={group.id}>{group.title}</h2>
      <div className="record-stack">
        {group.entries.map(entry => <article className="challenge-record golden-surface" key={entry.slug}>
          <p className="meta">{[entry.company, entry.period, entry.engagement].filter(Boolean).join(" · ")}</p>
          <h3 className="record-title">{entry.title}</h3>
          <p className="copy">{entry.description}</p>
          <Link className="text-link" aria-label={"Read about " + entry.title} to={"/experience/" + entry.slug}>
            Read more <ArrowRight size={15} aria-hidden="true" />
          </Link>
        </article>)}
      </div>
    </section>)}
  </DetailLayout>;
}
