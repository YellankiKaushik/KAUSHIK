import { CalendarDays, GraduationCap } from "lucide-react";
import { education } from "@/data/careerRecords";
import SectionHeading from "@/components/SectionHeading";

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
