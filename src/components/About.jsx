import { SectionHeader, SectionContainer } from "@/components/ui"
import { GraduationCap, Code, Trophy } from "lucide-react"
import { stats } from "@/data/content"

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <SectionHeader
          title="About Me"
          subtitle="MCA graduate and Full Stack Developer passionate about building scalable, user-centered web applications."
        />

        <div className="about-photo-group">
          <div className="about-photo-gradient" />
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80"
            alt="Mahadevan G"
            className="about-photo-img"
            loading="lazy"
          />
          <div className="about-photo-badge">
            <div className="about-badge-dot" />
            <span className="about-badge-text">Available for opportunities</span>
          </div>
        </div>

        <div className="about-bio">
          <p>
            MCA graduate (8.4 CGPA, Anna University) with hands-on experience
            building full-stack web applications using Python, JavaScript, and
            SQL databases. Currently a Full Stack Developer Intern at
            IncuxAI, building production features with Python and React.js.
            NPTEL-certified in Python for Data Science.
          </p>
          <p>
            I enjoy turning complex problems into clean, performant code —
            from database schema design to responsive React interfaces and
            cloud deployment on AWS.
          </p>
        </div>

        <div className="about-stats-grid">
          <div className="about-stat-card">
            <div className="about-stat-icon-wrapper">
              <GraduationCap className="icon-w-5 about-icon" />
              <div>
                <p className="about-stat-label">Education</p>
                <p className="about-stat-value">MCA, Anna University</p>
              </div>
            </div>
          </div>
          <div className="about-stat-card">
            <div className="about-stat-icon-wrapper">
              <Trophy className="icon-w-5 about-icon" />
              <div>
                <p className="about-stat-label">Internship</p>
                <p className="about-stat-value">IncuxAI — Full Stack</p>
              </div>
            </div>
          </div>
          <div className="about-stat-card">
            <div className="about-stat-icon-wrapper">
              <Code className="icon-w-5 about-icon" />
              <div>
                <p className="about-stat-label">Certification</p>
                <p className="about-stat-value">NPTEL Python for Data Science</p>
              </div>
            </div>
          </div>
          <div className="about-stat-card">
            <div className="about-stat-icon-wrapper large-icon">
              <span className="about-stat-value cgpa-badge">8.4</span>
              <div>
                <p className="about-stat-label">CGPA</p>
                <p className="about-stat-value">Anna University</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
