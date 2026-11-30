import { useEffect, useState, useRef } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/all"
import { ArrowRight, Mail, Linkedin, Github } from "lucide-react"
import { SectionHeader } from "@/components/ui"
import { socialLinks } from "@/data/content"
import { cn } from "@/lib/utils"

export default function Hero() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMove = (e) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      })
    }
    window.addEventListener("mousemove", handleMove)
    return () => window.removeEventListener("mousemove", handleMove)
  }, [])

  useGSAP(
    () => {
      gsap.from(".hero-reveal-char", {
        y: 80,
        opacity: 0,
        duration: 0.8,
        stagger: 0.04,
        ease: "power3.out",
      })
      gsap.from(".hero-sub", {
        y: 40,
        opacity: 0,
        duration: 0.8,
        delay: 0.5,
        ease: "power3.out",
      })
      gsap.from(".hero-btn", {
        y: 40,
        opacity: 0,
        duration: 0.6,
        delay: 1,
        stagger: 0.15,
        ease: "power3.out",
      })
    },
    { scope: null }
  )

  const handleDownload = () => {
    const link = document.createElement("a")
    link.href = "/resume.pdf"
    link.download = "Mahadevan_G_Resume.pdf"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <section id="hero" className="relative min-h-screen flex flex-col justify-center items-center px-4 md:px-8 z-10 overflow-hidden">
      {/* Background gradient glow */}
      <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] bg-accent/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[600px] h-[600px] bg-gray-200/40 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <div className="flex flex-col items-center justify-center gap-8">
          <div className="relative inline-block">
            <span className="relative text-6xl md:text-8xl font-heading font-black text-transparent bg-clip-text bg-gradient-to-r from-gray-900 via-accent to-gray-900 tracking-tight hero-reveal">
              {("Mahadevan G").split("").map((ch, i) => (
                <span key={i} className="hero-reveal-char inline-block">
                  {ch === " " ? "\u00A0" : ch}
                </span>
              ))}
            </span>
          </div>

          <p className="text-xl md:text-2xl font-semibold text-accent tracking-widest hero-sub">
            Full Stack Developer
          </p>
          <p className="mt-4 text-lg md:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed hero-sub">
            I build modern, performant web applications with React, Python,
            and AWS — focused on clean code and great user experiences.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-4 hero-btn">
            <a
              href="#projects"
              className="btn-primary group"
            >
              <ArrowRight className="w-5 h-5 mr-2 -translate-y-0.5 group-hover:translate-x-1 transition-transform" />
              View Projects
            </a>
            <button
              onClick={handleDownload}
              className="btn-outline group cursor-interact"
            >
              <Mail className="w-5 h-5 mr-2 -translate-y-0.5 group-hover:translate-x-1 transition-transform" />
              Download Resume
            </button>
            <a
              href="#contact"
              className="px-8 py-4 rounded-xl border border-gray-200 bg-white text-gray-900 font-semibold text-base tracking-tight transition-all duration-300 hover:border-accent hover:text-accent hover:shadow-[0_0_20px_rgba(37,99,235,0.1)] hover:-translate-y-[2px] active:scale-95 cursor-interact"
            >
              Contact Me
            </a>
          </div>
        </div>

        <div className="mt-16 flex flex-wrap justify-center gap-4 opacity-80 hero-sub">
          {socialLinks.map(({ href, label, icon: Icon }, i) => {
            const Comp = Icon === "Github" ? Github : Icon === "Linkedin" ? Linkedin : Mail
            return (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-5 py-2.5 rounded-full border border-gray-200 bg-white text-xs font-mono text-gray-600 transition-all duration-300 hover:border-accent hover:text-accent hover:shadow-[0_0_15px_rgba(37,99,235,0.2)] cursor-interact group"
              >
                <Comp className="w-4 h-4" />
                <span>{label}</span>
              </a>
            )
          })}
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <span className="text-xs font-mono text-gray-400 tracking-widest uppercase">
          scroll down
        </span>
      </div>
    </section>
  )
}
