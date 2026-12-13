import type { ExperienceSlug } from "./experiences.js";

type ExperienceChapter = { id: string; title: string; paragraphs: readonly string[] };

type ExperienceNarrative = {
  chapters: readonly ExperienceChapter[];
  references?: readonly { label: string; url: string }[];
  related?: readonly { label: string; to: string }[];
};

export const experienceNarratives: Record<ExperienceSlug, ExperienceNarrative> = {
  "uptoskills-ai-research": {
    chapters: [
      { id: "joining-the-team", title: "Joining the assessment team", paragraphs: [
        "I joined UptoSkills through an interview and spent February to May 2026 working with a team on AI-assisted interview assessment. Different teammates worked on question formulation, evaluation and checking processes. The broader system also considered irregularities during an assessment.",
        "My assignment focused on what happens when a candidate answers a question. An evaluation needs to determine whether the response addresses the prompt, follows the expected format and satisfies the criteria defined for the answer.",
      ] },
      { id: "answer-validation", title: "What I built and checked", paragraphs: [
        "I reviewed the requirements for answer validation and detection and implemented my assigned component. I checked whether candidate responses were appropriate, relevant and structured as expected within the scope of that component.",
        "I prepared and ran test cases, reviewed the outputs against the requirements and revisited the implementation when a case behaved incorrectly. I repeated those checks as I reworked the code.",
      ] },
      { id: "review-and-handover", title: "Progress reviews and handover", paragraphs: [
        "I reported completed work, current progress, plans, remaining tasks and issues in daily updates. The team also reviewed work about every 15 days. When an implementation fell short of a requirement, I corrected it and brought it back through review.",
        "I completed and submitted my assigned implementation. My account of the work ends at that handover.",
      ] },
    ],
    references: [{ label: "UptoSkills assessment provider", url: "https://uptoskills.com/" }],
  },
  "edunet-ai-engineer": {
    chapters: [
      { id: "program-context", title: "My role in the Tech Saksham program", paragraphs: [
        "From February to March 2025, I participated in the Tech Saksham technical training program and worked on the AI Diagnosis Prediction System. The program supplied starter code and technical guidance. My project role included contributing to the implementation and checking the outputs it generated.",
      ] },
      { id: "prototype", title: "How the prototype works", paragraphs: [
        "The Python project uses Streamlit to collect condition-specific inputs and display a prediction. The repository includes separate workflows for diabetes, heart disease, Parkinson's, lung and thyroid predictions. Each form builds an input vector for the selected saved estimator and displays its output.",
        "The project materials cover structured health data preparation and model experimentation. In the application, saved scikit-learn estimators load from local serialized artifacts. Input order and model compatibility matter because each estimator expects the features it was built to accept.",
      ] },
      { id: "validation", title: "How I tested the implementation", paragraphs: [
        "I entered test inputs, ran test cases and compared generated outputs with what I expected from the implementation. When the output looked incorrect, I reviewed the behavior, made corrections and reran the relevant cases.",
        "This was an educational prototype. A working prediction form demonstrates integration between the interface and a model. Clinical validation would require a separate process with representative data, calibration and independent evaluation.",
      ] },
      { id: "completion", title: "Program completion", paragraphs: [
        "I received a certificate for the program. The engineering case study links to the public source and explains the model-loading and prediction workflow in more detail.",
      ] },
    ],
    references: [
      { label: "Tech Saksham program", url: "https://techsaksham.org/" },
      { label: "AI Diagnosis Prediction System source", url: "https://github.com/YellankiKaushik/AI_Diagnosis_Prediction_System" },
    ],
    related: [{ label: "AI Diagnosis Prediction System case study", to: "/project/ai-diagnosis-prediction-system" }],
  },
  "crowdsource-marketing": {
    chapters: [
      { id: "campus-role", title: "My role in the campus community", paragraphs: [
        "I worked with Google Crowdsource VBIT as a Marketing Associate in 2023–2024. Our student technology community used events and workshops to introduce students to practical opportunities in AI and software.",
      ] },
      { id: "buildathon", title: "Promoting a 24-hour college buildathon", paragraphs: [
        "I helped organize and promote a 24-hour buildathon on campus. My main responsibility was marketing and student outreach. I explained what the event was for and encouraged students to try building under a time limit.",
        "I also supported workshops and awareness activities. I wanted students to see that a buildathon could give them a way to test their practical skills, explore unfamiliar technology and gain confidence through making something.",
      ] },
      { id: "communication", title: "What the work taught me about outreach", paragraphs: [
        "The work gave me practice coordinating with organizers and explaining a technical event to students with different levels of experience. In the outreach, I focused on what students could try, what they could learn and why joining was worth their time.",
      ] },
    ],
    references: [{ label: "Google Crowdsource community", url: "https://crowdsource.google.com/about/community/" }],
  },
  "aashay-social-media": {
    chapters: [
      { id: "club-context", title: "Working with the student movie club", paragraphs: [
        "I worked with Aashay VBIT, a student movie club, as a Social Media & Promotions Associate in 2023–2024. My role focused on how the club communicated its activities to students.",
      ] },
      { id: "promotions", title: "Content and event promotion", paragraphs: [
        "I supported social media content coordination and contributed to promotional planning for club activities. I worked with other members to communicate event updates and make the club's activities easier for students to discover.",
        "The work gave me experience coordinating promotional material and writing for a campus audience as part of a student team.",
      ] },
    ],
  },
  "kaggle-ai-agents-intensive-2026": {
    chapters: [
      { id: "capstone-context", title: "Taking part in the AI Agents Intensive", paragraphs: [
        "I participated in the Kaggle and Google AI Agents Intensive and worked on BuildSpec Agent for the Vibe Coding capstone. The capstone asked participants to present a problem, demonstrate how an agent addresses it and document the architecture.",
        "The idea behind BuildSpec Agent was to help someone move from an early software idea to a specification they could read and refine before starting implementation.",
      ] },
      { id: "clarification-and-output", title: "From a short idea to a planning document", paragraphs: [
        "The React interface collects a software idea and optional constraints such as audience, goal, preferred stack and deployment needs. When an idea is short and omits both goal and audience, the app can collect clarification answers before generating the blueprint.",
        "An Express endpoint calls Gemini with a response schema. The result organizes requirements, architecture, API and data drafts, implementation phases and test considerations into tabs. I can review the output in the interface, copy sections or download Markdown.",
      ] },
      { id: "submission", title: "Final submission and recognition", paragraphs: [
        "I submitted the final BuildSpec Agent entry and received an event-related badge in my Kaggle account. The project record includes a successful TypeScript check. Generated plans still require review for feasibility, estimates, security and accuracy.",
      ] },
    ],
    references: [{ label: "Kaggle capstone brief", url: "https://www.kaggle.com/competitions/vibecoding-agents-capstone-project/" }],
    related: [
      { label: "BuildSpec Agent case study", to: "/project/buildspec-agent" },
      { label: "AI Agents Intensive capstone event", to: "/event/kaggle-vibe-coding-capstone" },
    ],
  },
  "wipro-talentnext-dotnet": {
    chapters: [
      { id: "training", title: "College-based application development training", paragraphs: [
        "I spent about two months in college-based full-stack application development training. The training combined practical implementation, testing and regular assessments.",
        "I took assessments about every 15 days. The recurring checks were part of the training alongside building and testing application work.",
      ] },
    ],
  },
  "forage-tata-data-visualisation": {
    chapters: [
      { id: "simulation", title: "The Tata iQ job simulation", paragraphs: [
        "I completed data analytics simulation tasks through Forage and received certificates. This Tata iQ simulation uses a sample retail business case to practice turning data into information that company leaders can use.",
        "The published brief asks participants to frame questions for leadership, select effective visuals, work with retail data and communicate findings. Forage lists Tableau and Power BI as examples of tools used in the program. My own work artifacts are stored locally.",
      ] },
    ],
    references: [{ label: "Tata data visualisation simulation brief", url: "https://www.theforage.com/simulations/tata/data-visualisation-p5xo" }],
  },
  "forage-deloitte-data-analytics": {
    chapters: [
      { id: "simulation", title: "The Deloitte Australia job simulation", paragraphs: [
        "I completed data analytics simulation tasks through Forage and received certificates. The Deloitte Australia brief uses example tasks to introduce data analysis in a forensic and operational setting.",
        "Forage describes a Tableau dashboard task using factory telemetry and a spreadsheet-based forensic task involving classification and interpretation. Those are the published exercises. My own work artifacts are stored locally.",
      ] },
    ],
    references: [{ label: "Deloitte Australia data analytics simulation brief", url: "https://www.theforage.com/simulations/de-au/data-analytics-s5zy" }],
  },
};
