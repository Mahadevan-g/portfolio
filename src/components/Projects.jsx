import { SectionHeader, SectionContainer, GlassCard, CodeLabel } from "@/components/ui"
import { ExternalLink, Github as GhIcon } from "lucide-react"
import { projects } from "@/data/content"

export default function Projects() {
  return (
    <SectionContainer id="projects">
      <SectionHeader
        title="Projects"
        subtitle="Selected work I've built — case studies with live demos and source code."
      />

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project) => (
          <GlassCard key={project.id} className="h-full flex flex-col group">
            <div className="relative h-48 rounded-xl border border-gray-100 overflow-hidden mb-6 group-hover:shadow-[0_20_40px_-10px_rgba(0,0,0,0.08)] transition-all duration-300">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                loading="lazy"
              />
              <div className="absolute top-4 right-4 flex gap-2">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/90 backdrop-blur text-gray-900 hover:bg-accent hover:text-white transition-colors border border-gray-100"
                  title="Live Demo"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-white/90 backdrop-blur text-gray-900 hover:bg-accent hover:text-white transition-colors border border-gray-100"
                  title="GitHub"
                >
                  <GhIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="flex items-start justify-between gap-2 mb-2">
              <h3 className="text-lg font-heading font-bold text-gray-900 group-hover:text-accent transition-colors">
                {project.title}
              </h3>
              <span className="text-xs font-mono px-2 py-1 rounded border border-gray-100 bg-gray-50 text-gray-500">
                {project.status}
              </span>
            </div>

            <p className="text-gray-600 text-sm leading-relaxed mb-6 flex-1">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {project.tech.map((tag) => (
                <CodeLabel key={tag}>{tag}</CodeLabel>
              ))}
            </div>

            <div className="flex gap-3">
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-accent text-white font-semibold text-sm transition-all duration-300 hover:bg-accent-hover hover:shadow-[0_0_20px_rgba(37,99,235,0.4)]"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl border border-gray-200 bg-white text-gray-700 font-semibold text-sm transition-all duration-300 hover:border-accent hover:text-accent"
              >
                <GhIcon className="w-4 h-4" />
                Source
              </a>
            </div>
          </GlassCard>
        ))}
      </div>
    </SectionContainer>
  )
}
