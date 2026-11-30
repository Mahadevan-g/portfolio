import { SectionHeader, SectionContainer, GlassCard, CodeLabel } from "@/components/ui"
import { skillGroups } from "@/data/content"

export default function Skills() {
  return (
    <SectionContainer id="skills">
      <SectionHeader
        title="Skills"
        subtitle="Technologies and tools I work with to build modern applications."
      />

      <div className="grid lg:grid-cols-3 gap-8">
        {skillGroups.map((group) => (
          <GlassCard key={group.title} className="p-6 flex flex-col h-full">
            <h3 className="text-sm font-mono font-bold text-accent uppercase tracking-wider mb-6">
              {group.title}
            </h3>
            <div className="flex flex-wrap gap-3">
              {group.items.map((skill) => (
                <CodeLabel key={skill} className="cursor-default">
                  {skill}
                </CodeLabel>
              ))}
            </div>
          </GlassCard>
        ))}
      </div>
    </SectionContainer>
  )
}
