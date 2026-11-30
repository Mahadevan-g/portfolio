import { SectionHeader, SectionContainer } from "@/components/ui"
import { GraduationCap } from "lucide-react"
import { education } from "@/data/content"

export default function Education() {
  return (
    <section id="education" className="education-section">
      <SectionHeader
        title="Education"
        subtitle="Academic background and qualifications."
      />

      <div className="education-grid">
        {education.map((edu) => (
          <div key={edu.id} className="education-card">
            <div className="education-card-header">
              <GraduationCap className="w-5 h-5 education-icon" />
              <span className="education-card-label">
                {edu.degree.split(" ").slice(0, 2).join(" ")}
              </span>
            </div>
            <h3>{edu.degree}</h3>
            <p className="education-institution">{edu.institution}</p>
            <div className="education-meta">
              <span>{edu.year}</span>
              <span className="education-meta-divider" />
              <span>{edu.grade}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
