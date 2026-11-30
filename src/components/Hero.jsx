import { useEffect, useState } from "react"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/all"
import { ArrowRight, Mail, Linkedin, Github } from "lucide-react"
import { SectionHeader } from "@/components/ui"
import { socialLinks } from "@/data/content"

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
    <section id="hero" className="hero-section">
      <div className="hero-glow-1" />
      <div className="hero-glow-2" />
      <div className="hero-content">
        <div className="hero-inner">
          <div className="hero-name-wrapper">
            <span className="hero-name hero-reveal">
              {("Mahadevan G").split("").map((ch, i) => (
                <span key={i} className="hero-reveal-char">
                  {ch === " " ? "\u00A0" : ch}
                </span>
              ))}
            </span>
          </div>
          <p className="hero-title hero-sub">Full Stack Developer</p>
          <p className="hero-description hero-sub">
            I build modern, performant web applications with React, Python,
            and AWS — focused on clean code and great user experiences.
          </p>
          <div className="hero-buttons hero-btn">
            <a
              href="#projects"
              className="btn-primary group"
            >
              <ArrowRight className="icon-w-5 mr-2 -translate-y-0.5 group-hover:translate-x-1 transition-transform" />
              View Projects
            </a>
            <button
              onClick={handleDownload}
              className="btn-outline group"
            >
              <Mail className="icon-w-5 mr-2 -translate-y-0.5 group-hover:translate-x-1 transition-transform" />
              Download Resume
            </button>
            <a href="#contact" className="hero-contact-btn group">
              Contact Me
            </a>
          </div>
        </div>
        <div className="hero-social">
          {socialLinks.map(({ href, label, icon: Icon }, i) => {
            const Comp = Icon === "Github" ? Github : Icon === "Linkedin" ? Linkedin : Mail
            return (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="hero-social-link group"
              >
                <Comp className="icon-w-4" />
                <span>{label}</span>
              </a>
            )
          })}
        </div>
      </div>
      <div className="hero-scroll-indicator">
        <span className="hero-scroll-text">scroll down</span>
      </div>
    </section>
  )
}
