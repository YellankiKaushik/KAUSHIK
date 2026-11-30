import { ArrowUpRight, ChevronDown } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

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
    title: "DotNet Full Stack",
    issuer: "Wipro Talentext",
    topic: "Full-stack application development with .NET.",
    link: "https://drive.google.com/file/d/1DLUtQgfCW7AUu0VzSBXr0W7_ZFW30G1Z/view",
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
    link: "https://www.theforage.com/completion-certificates/ifobHAoMjQs9s6bKS/MyXvBcppsW2FkNYCX_ifobHAoMjQs9s6bKS_m3xGpZ3r6inch3q7C_1739026179981_completion_certificate.pdf",
  },
  {
    title: "Deloitte Australia - Data Analytics Simulation",
    issuer: "Forage",
    topic: "Analyzing data and communicating findings in a simulated client scenario.",
    link: "https://www.theforage.com/completion-certificates/9PBTqmSxAf6zZTseP/io9DzWKe3PTsiS6GG_9PBTqmSxAf6zZTseP_m3xGpZ3r6inch3q7C_1738957277947_completion_certificate.pdf",
  },
];

const initialCredentialCount = 4;
const featuredCredentials = certifications.slice(0, initialCredentialCount);
const additionalCredentials = certifications.slice(initialCredentialCount);

function CredentialGrid({ entries }: { entries: typeof certifications }) {
  return (
    <ul className="credential-grid" role="list">
      {entries.map(({ title, issuer, topic, link }) => (
        <li className="credential-card golden-surface" key={link}>
          <h3>{title}</h3>
          <p className="credential-issuer">{issuer}</p>
          <p className="credential-topic">{topic}</p>
          <a
            className="text-link credential-link"
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View credential for ${title} (opens in a new tab)`}
          >
            View credential <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}

export default function CertificationsSection() {
  return (
    <div className="wrap band">
      <SectionHeading
        title="Certificates & Credentials"
        description="Coursework, industry credentials, and job simulations across AI, software, cloud, networking, and data."
      >
        <p className="meta">{certifications.length} {certifications.length === 1 ? "credential" : "credentials"}</p>
      </SectionHeading>

      <CredentialGrid entries={featuredCredentials} />

      {additionalCredentials.length > 0 && (
        <details className="credential-disclosure">
          <summary className="golden-surface">
            <span className="credential-show-more">Show {additionalCredentials.length} more {additionalCredentials.length === 1 ? "credential" : "credentials"}</span>
            <span className="credential-show-fewer">Show fewer credentials</span>
            <ChevronDown size={16} aria-hidden="true" />
          </summary>
          <CredentialGrid entries={additionalCredentials} />
        </details>
      )}
    </div>
  );
}
