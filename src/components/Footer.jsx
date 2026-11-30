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
    <footer className="border-t border-gray-100 bg-white py-12 px-4 md:px-8 z-10 relative">
      <div className="max-w-7xl mx-auto">
        <SectionDivider />

        <div className="mt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-sm">
          <div className="flex items-center gap-2">
            <span className="font-mono font-bold text-accent text-xs tracking-widest uppercase">MG</span>
            <span className="font-semibold text-gray-900">Mahadevan G</span>
          </div>
          <p className="text-gray-500 font-mono text-xs">
            &copy; {new Date().getFullYear()} Mahadevan G. All rights reserved.
          </p>
          <div className="flex gap-6 text-gray-400 text-xs font-mono">
            {socialLinks.map(({ href, label, icon }) => {
              const Comp = ICON_MAP[icon]
              return (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-accent transition-colors cursor-interact"
                >
                  <Comp className="w-4 h-4" />
                </a>
              )
            })}
          </div>
        </div>
      </div>
    </footer>
  )
}
