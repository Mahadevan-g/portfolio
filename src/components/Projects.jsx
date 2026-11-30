import { SectionHeader, SectionContainer } from "@/components/ui"
import { ExternalLink, Github as GhIcon } from "lucide-react"
import { projects } from "@/data/content"

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <SectionHeader
        title="Projects"
        subtitle="Selected work I've built — case studies with live demos and source code."
      />

      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.id} className="projects-card group">
            <div className="projects-image-wrapper">
              <img
                src={project.image}
                alt={project.title}
                className="projects-image"
                loading="lazy"
              />
              <div className="projects-links">
                <a
                  href={project.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="projects-link-btn"
                  title="Live Demo"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
                <a
                  href={project.githubLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="projects-link-btn"
                  title="GitHub"
                >
                  <GhIcon className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="projects-card-header">
              <h3>{project.title}</h3>
              <span className="projects-status">{project.status}</span>
            </div>

            <p className="projects-description">{project.description}</p>

            <div className="projects-tags">
              {project.tech.map((tag) => (
                <span key={tag} className="code-label">{tag}</span>
              ))}
            </div>

            <div className="projects-card-actions">
              <a
                href={project.liveLink}
                target="_blank"
                rel="noopener noreferrer"
                className="projects-link-primary"
              >
                <ExternalLink className="w-4 h-4" />
                Live Demo
              </a>
              <a
                href={project.githubLink}
                target="_blank"
                rel="noopener noreferrer"
                className="projects-link-secondary"
              >
                <GhIcon className="w-4 h-4" />
                Source
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
