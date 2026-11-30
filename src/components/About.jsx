import { SectionHeader, SectionContainer, GlassCard } from "@/components/ui"
import { GraduationCap, Code, Trophy } from "lucide-react"
import { stats } from "@/data/content"

export default function About() {
  return (
    <SectionContainer id="about">
      <SectionHeader
        title="About Me"
        subtitle="MCA graduate and Full Stack Developer passionate about building scalable, user-centered web applications."
      />

      <div className="grid lg:grid-cols-12 gap-12 items-start">
        {/* Photo + Bio */}
        <div className="lg:col-span-7 space-y-8">
          <div className="relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-gray-100 rounded-3xl blur-[40px] transition-opacity group-hover:opacity-50" />
            <img
              src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
              alt="Mahadevan G"
              className="relative rounded-3xl border border-gray-100 shadow-[0_20_40px_-10px_rgba(0,0,0,0.05)] w-full h-[400px] object-cover z-10"
              loading="lazy"
            />
            <div className="absolute bottom-6 left-6 flex items-center gap-3 bg-white/90 backdrop-blur px-4 py-3 rounded-xl border border-gray-100 shadow-md z-20">
              <div className="w-2 h-2 rounded-full bg-accent" />
              <span className="text-sm font-medium text-gray-900">Available for opportunities</span>
            </div>
          </div>

          <div className="space-y-6">
            <p className="text-gray-600 leading-relaxed text-lg">
              MCA graduate (8.4 CGPA, Anna University) with hands-on experience
              building full-stack web applications using Python, JavaScript, and
              SQL databases. Currently a Full Stack Developer Intern at
              IncuxAI, building production features with Python and React.js.
              NPTEL-certified in Python for Data Science.
            </p>
            <p className="text-gray-600 leading-relaxed text-lg">
              I enjoy turning complex problems into clean, performant code —
              from database schema design to responsive React interfaces and
              cloud deployment on AWS.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <GlassCard hover={false}>
              <div className="flex items-center gap-3">
                <GraduationCap className="w-5 h-5 text-accent" />
                <div>
                  <p className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">
                    Education
                  </p>
                  <p className="text-sm font-semibold text-gray-900">
                    MCA, Anna University
                  </p>
                </div>
              </div>
            </GlassCard>
            <GlassCard hover={false}>
              <div className="flex items-center gap-3">
                <Trophy className="w-5 h-5 text-accent" />
                <div>
                  <p className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">
                    Internship
                  </p>
                  <p className="text-sm font-semibold text-gray-900">
                    IncuxAI — Full Stack
                  </p>
                </div>
              </div>
            </GlassCard>
            <GlassCard hover={false}>
              <div className="flex items-center gap-3">
                <Code className="w-5 h-5 text-accent" />
                <div>
                  <p className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">
                    Certification
                  </p>
                  <p className="text-sm font-semibold text-gray-900">
                    NPTEL Python for Data Science
                  </p>
                </div>
              </div>
            </GlassCard>
            <GlassCard hover={false}>
              <div className="flex items-center gap-3">
                <span className="w-5 h-5 rounded-full bg-gray-100 flex items-center justify-center text-gray-500 text-xs font-bold">
                  8.4
                </span>
                <div>
                  <p className="text-xs font-mono font-bold text-gray-400 uppercase tracking-wider">
                    CGPA
                  </p>
                  <p className="text-sm font-semibold text-gray-900">Anna University</p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>

        {/* Stats */}
        <div className="lg:col-span-5">
          <div className="grid grid-cols-2 gap-4">
            {stats.map((stat, i) => (
              <GlassCard key={stat.label} hover={false} className="p-6 text-center">
                <span className="text-3xl md:text-4xl font-heading font-bold text-gray-900">
                  {stat.value}
                  <span className="text-lg md:text-xl text-accent">{stat.unit}</span>
                </span>
                <p className="mt-2 text-sm font-mono text-gray-500">{stat.label}</p>
                <p className="text-xs text-gray-400">{stat.desc}</p>
              </GlassCard>
            ))}
          </div>
        </div>
      </div>
    </SectionContainer>
  )
}
