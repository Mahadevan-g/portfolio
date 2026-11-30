import { SectionHeader, GlassCard, CodeLabel } from "@/components/ui"
import { BrainIcon, UsersIcon, Clock as ClockIcon, MicIcon, GlobeIcon, FlagIcon } from "lucide-react"
import { softSkills, languages } from "@/data/content"

export default function SoftSkills() {
  return (
    <section id="softskills" className="relative z-10">
      <div className="max-w-6xl mx-auto px-4 md:px-8">
        <SectionHeader
          title="Soft Skills & Languages"
          subtitle="Interpersonal strengths and languages I communicate in."
        />

        <div className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-8">
              <BrainIcon className="w-6 h-6 text-neon" />
              <h3 className="text-lg font-mono font-bold text-neon uppercase tracking-wider">Soft Skills</h3>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {softSkills.map((skill) => (
                <GlassCard key={skill} hover={false} className="p-4 flex items-center justify-center gap-3 text-center">
                  <span className="w-8 h-8 rounded-full bg-neon/10 flex items-center justify-center text-neon text-xs font-bold">
                    <span className="opacity-60">•</span>
                  </span>
                  <span className="text-sm font-medium text-text">{skill}</span>
                </GlassCard>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-center gap-3 mb-8">
              <GlobeIcon className="w-6 h-6 text-neon" />
              <h3 className="text-lg font-mono font-bold text-neon uppercase tracking-wider">Languages</h3>
            </div>
            <div className="space-y-4">
              {languages.map((lang) => (
                <GlassCard key={lang.name} hover={false} className="p-4 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <FlagIcon className="w-5 h-5 text-text/50" />
                    <div>
                      <p className="font-medium text-text">{lang.name}</p>
                      <p className="text-xs font-mono text-text/50 uppercase tracking-wider">{lang.level}</p>
                    </div>
                  </div>
                  <div className="w-20 h-1 bg-text/10 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-neon to-electric"
                      style={{
                        width: lang.level === "Native" ? "100%" : lang.level === "Professional" ? "85%" : "65%",
                      }}
                    />
                  </div>
                </GlassCard>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
