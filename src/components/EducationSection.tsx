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
  return <div className="band soft"><div className="wrap">
    <SectionHeading title="Education" />
    <div className="section-records">{education.map(entry => <details key={entry.degree} className="disclosure golden-surface">
      <summary><span className="record-title">{entry.degree}</span><span className="meta block mt-1">{entry.school} · {entry.period}</span></summary>
      <div className="disclosure-body copy"><p>{entry.description}</p><p>{entry.gpa.trim()}</p><p>Coursework includes {entry.coursework.join(", ")}.</p></div>
    </details>)}</div>
  </div></div>;
}
