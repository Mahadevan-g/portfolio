import { SectionHeader, SectionContainer, CodeLabel } from "@/components/ui"
import { Briefcase, Code, Clock } from "lucide-react"
import { experience } from "@/data/content"

export default function Experience() {
  return (
    <SectionContainer id="experience">
      <SectionHeader
        title="Experience"
        subtitle="Professional journey in full-stack development."
      />

      <div className="relative max-w-3xl mx-auto">
        {/* Timeline line */}
        <div className="absolute left-10 top-0 bottom-0 w-0.5 bg-gray-200" />

        {experience.map((exp, i) => (
          <div key={exp.id} className="relative pl-20 pb-24 last:pb-0">
            {/* Timeline dot */}
            <div className="absolute left-0 top-3 w-4 h-4 rounded-full bg-accent border-4 border-white shadow-[0_0_0_4px_rgba(37,99,235,0.2)] z-10" />

            <div className="flex flex-col md:flex-row md:items-start gap-4 mb-6">
              <span className="text-xs font-mono font-bold text-accent tracking-widest uppercase">
                {exp.company.toUpperCase()}
              </span>
              <span className="ml-auto md:ml-0 text-xs font-mono text-gray-400">
                {exp.period}
              </span>
            </div>

            <h3 className="text-xl font-heading font-bold text-gray-900 mb-1">
              {exp.role}
            </h3>
            <p className="text-sm font-mono text-accent/70 font-medium mb-4">
              {exp.location}
            </p>

            <ul className="space-y-3 text-gray-600 leading-relaxed">
              {exp.points.map((p, j) => (
                <li key={j} className="flex items-start gap-2">
                  <span className="mt-1 w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                  {p}
                </li>
              ))}
            </ul>

            <div className="flex gap-3 mt-6">
              {["Python", "React.js", "REST APIs", "JavaScript"].map((t, k) => (
                <CodeLabel key={k}>{t}</CodeLabel>
              ))}
            </div>
          </div>
        ))}
      </div>
    </SectionContainer>
  )
}
