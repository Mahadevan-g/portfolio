import { SectionHeader, SectionContainer } from "@/components/ui"
import { skillGroups } from "@/data/content"

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <SectionHeader
        title="Skills"
        subtitle="Technologies and tools I work with to build modern applications."
      />

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div key={group.title} className="skills-card">
            <h3>{group.title}</h3>
            <div className="skills-tags">
              {group.items.map((skill) => (
                <span key={skill} className="code-label cursor-default">
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
