import { Mail, Linkedin, Github } from "lucide-react"
import { SectionDivider } from "@/components/ui"
import { socialLinks } from "@/data/content"

const ICON_MAP = {
  Github,
  Linkedin,
  Mail,
}

export default function Footer() {
  return (
    <footer id="footer" className="footer-section">
      <div className="footer-container">
        <SectionDivider />
        <div className="footer-content">
          <div className="footer-brand">
            <span className="footer-brand-initials">MG</span>
            <span className="footer-brand-name">Mahadevan G</span>
          </div>
          <p className="footer-copyright">
            &copy; {new Date().getFullYear()} Mahadevan G. All rights reserved.
          </p>
          <div className="footer-social">
            {socialLinks.map(({ href, label, icon }) => {
              const Comp = ICON_MAP[icon]
              return (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-social-link cursor-interact"
                >
                  <Comp className="icon-w-4" />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}
