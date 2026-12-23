// Each approval names an exact source passage and an existing public route.
// A Markdown edit never promotes new text without a corresponding approval.
const approvals = [
  ["writing-redirect", "Technical writing navigation", "portfolio-docs/PORTFOLIO_STRUCTURE.md", "/writing",
    "The local implementation moves technical writing to `/writing`, with a redirect from the earlier `/#writing` address."],
  ["education-navigation", "Education navigation", "portfolio-docs/PORTFOLIO_STRUCTURE.md", "/#education",
    "The desktop and compact header menus link to `/#education`."],
  ["newsletter-discovery", "Signal Daily archive filters", "portfolio-docs/NEWSLETTER_ARCHITECTURE.md", "/newsletter",
    "When public editions exist, readers can search by title or introduction and filter by topic."],
  ["assistant-privacy", "Portfolio Assistant privacy and inference", "portfolio-docs/PORTFOLIO_STRUCTURE.md", "/#contact",
    "The Portfolio Assistant answers from approved public evidence in the browser. Visitor questions and transcripts stay in the tab. The browser uses no external inference."],
  ["project-discovery", "Project archive search and filters", "portfolio-docs/PORTFOLIO_STRUCTURE.md", "/projects",
    "The full project archive supports search by project, technology, or event, along with filters and sorting."],
  ["faculty-training", "College-based full-stack training", "portfolio-docs/experience/wipro-talentnext-dotnet.md", "/experience/wipro-talentnext-dotnet",
    "I completed college-based full-stack training of about two months and took assessments about every 15 days."],
  ["professional-profile", "Professional introduction", "portfolio-docs/PERSONAL_PROFILE.md", "/#home",
    "I am an AI Software Engineer. I build AI-powered software for practical workflows, from reviewing assessment responses to helping people turn rough ideas into structured plans. My engineering case studies explain the implementation and validation behind this work. My experience and writing records provide the context around it."],
  ["community-evidence", "Community participation and evidence", "portfolio-docs/COMMUNITY_AND_EVENTS.md", "/events",
    "I explore technology through developer meetups, technical discussions and building challenges. The event records distinguish organizer programs from first-person participation and project association."],
  ["skill-evidence", "Interpretation of skill evidence", "portfolio-docs/SKILLS.md", "/#skills",
    "Implementation means a project demonstrates the workflow. Professional use refers to the documented UptoSkills assignment. Training and simulations show scoped practice. Experimentation covers exploratory builds."],
  ["credential-types", "Credential types and verification", "portfolio-docs/CREDENTIALS.md", "/#certifications",
    "External credential links point to the issuer or registry. Internal program links explain the activity. Tech Saksham and Kaggle records retain their reported status and open issuer wording."],
  ["achievement-evidence", "Evidence behind achievements", "portfolio-docs/CREDENTIALS.md", "/#achievements",
    "Event records own the participation narrative. Project records own implementation and attribution. Experience records own role scope and deliverables."],
];

export async function approvedCanonicalPassages(readCanonical, eligibleExcerpt) {
  return Promise.all(approvals.map(async ([key, label, file, route, exact]) => {
    const content = await readCanonical(file);
    const text = exact.replace(/`([^`]+)`/g, "$1");
    if (!content.includes(exact) || !eligibleExcerpt(text) || !eligibleExcerpt(label)) {
      throw new Error(`Review canonical assistant passage ${key} in ${file}.`);
    }
    return { key, label, file, route, text };
  }));
}
