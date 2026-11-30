import { SectionHeader, SectionContainer, GlassCard } from "@/components/ui"
import { GraduationCap } from "lucide-react"
import { education } from "@/data/content"

export default function Education() {
  return (
    <SectionContainer id="education">
      <SectionHeader
        title="Education"
        subtitle="Academic background and qualifications."
      />

      <div className="grid lg:grid-cols-2 gap-8">
        {education.map((edu) => (
          <GlassCard key={edu.id} className="p-6 h-full flex flex-col">
            <div className="flex items-center gap-3 mb-4">
              <GraduationCap className="w-5 h-5 text-accent" />
              <span className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">
                {edu.degree.split(" ").slice(0, 2).join(" ")}
              </span>
            </div>
            <h3 className="text-xl font-heading font-bold text-gray-900 mb-1">
              {edu.degree}
            </h3>
            <p className="text-sm font-mono text-gray-500 mb-2">{edu.institution}</p>
            <div className="flex items-center gap-2 text-xs font-mono text-gray-500 mb-auto">
              <span>{edu.year}</span>
              <span className="w-px h-3 bg-gray-200 mx-1" />
              <span>{edu.grade}</span>
            </div>
          </GlassCard>
        ))}
      </div>
    </SectionContainer>
  )
}
