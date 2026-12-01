import { CalendarDays, GraduationCap } from "lucide-react";
import SectionHeading from "@/components/SectionHeading";

const education = [
  {
    degree: "Bachelor of Technology in Computer Science and Engineering",
    school: "Vignana Bharathi Institute of Technology (VBIT)",
    period: "2021 – 2025",
    gpa: "7.79 / 10.0 SGPA ",
    description:
      "Undergraduate program with a strong foundation in Computer Science, Artificial Intelligence, Machine Learning, and Data Analytics. Gained hands-on experience through academic projects focused on AI-driven systems and full-stack development.",
    coursework: [
      "Artificial Intelligence",
      "Machine Learning",
      "Data Analytics",
      "Data Structures & Algorithms",
      "Database Management Systems",
      "Web Technologies",
    ],
  },
  {
    degree: "Intermediate (MPC)",
    school: "Narayana Junior College",
    period: "2019 – 2021",
    gpa: "81.4%",
    description:
      "Completed intermediate education with specialization in Mathematics, Physics, and Chemistry, building strong analytical and problem-solving fundamentals.",
    coursework: ["Mathematics", "Physics", "Chemistry"],
  },
  {
    degree: "Secondary School Certificate (SSC)",
    school: "Dilsukhnagar Public School",
    period: "2017 – 2019",
    gpa: "95%",
    description:
      "Completed secondary education with strong academic performance, demonstrating discipline, consistency, and early interest in science and technology.",
    coursework: ["Science", "Mathematics", "Computer Basics"],
  },
];


export default function EducationSection() {
  return <div className="wrap band">
    <SectionHeading title="Education" />
    <div className="record-stack">
      {education.map(entry => <article className="record-card education-card golden-surface" key={entry.degree}>
        <span className="record-icon" aria-hidden="true"><GraduationCap size={23} /></span>
        <div className="record-card-content">
          <header className="education-header">
            <div>
              <h3 className="record-title">{entry.degree}</h3>
              <div className="record-meta">
                <span className="record-organization">{entry.school}</span>
                <span><CalendarDays size={15} aria-hidden="true" />{entry.period}</span>
              </div>
            </div>
            <p className="education-score"><span className="sr-only">Academic score </span>{entry.gpa.trim()}</p>
          </header>
          <p className="copy">{entry.description}</p>
          <ul className="skills-pills" role="list" aria-label="Coursework">
            {entry.coursework.map(course => <li key={course}>{course}</li>)}
          </ul>
        </div>
      </article>)}
    </div>
  </div>;
}
