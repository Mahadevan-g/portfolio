import { SectionHeader, SectionContainer } from "@/components/ui"
import { Briefcase, Code, Clock } from "lucide-react"
import { experience } from "@/data/content"

export default function Experience() {
  return (
    <section id="experience" className="experience-section">
      <SectionHeader
        title="Experience"
        subtitle="Professional journey in full-stack development."
      />

      <div className="experience-container">
        <div className="experience-timeline-line" />
        {experience.map((exp, i) => (
          <div key={exp.id} className="experience-item">
            <div className="experience-dot" />
            <div className="experience-header">
              <span className="experience-company">{exp.company.toUpperCase()}</span>
              <span className="experience-period">{exp.period}</span>
            </div>
            <h3 className="experience-role">{exp.role}</h3>
            <p className="experience-location">{exp.location}</p>
            <ul className="experience-points">
              {exp.points.map((p, j) => (
                <li key={j} className="experience-point">
                  <div className="experience-point-dot" />
                  <span className="experience-point-text">{p}</span>
                </li>
              ))}
            </ul>
            <div className="experience-tech">
              {["Python", "React.js", "REST APIs", "JavaScript"].map((t, k) => (
                <span key={k} className="code-label">
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
