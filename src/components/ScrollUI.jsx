import { useEffect, useState } from "react"

export function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const winScroll =
        document.body.scrollTop || document.documentElement.scrollTop
      const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight
      setProgress(height ? (winScroll / height) * 100 : 0)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div className="scroll-progress">
      <div className="scroll-progress-bar" style={{ width: `${progress}%` }} />
    </div>
  )
}

export function SectionDots() {
  const sections = ["hero", "about", "skills", "experience", "education", "projects", "contact"]
  const [active, setActive] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const scrollY = window.scrollY
      const innerHeight = window.innerHeight
      let idx = 0
      sections.forEach((id, i) => {
        const el = document.getElementById(id)
        if (el) {
          const rect = el.getBoundingClientRect()
          const top = rect.top + scrollY
          const bottom = top + el.offsetHeight
          if (scrollY + innerHeight * 0.25 >= top && scrollY + innerHeight * 0.25 < bottom) {
            idx = i
          }
        }
      })
      setActive(idx)
    }
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  return (
    <div className="section-dots">
      {sections.map((id, i) => (
        <button
          key={id}
          onClick={() => {
            const el = document.getElementById(id)
            if (el) {
              const lenis = window.__lenis
              if (lenis) {
                lenis.scrollTo(el)
              } else {
                el.scrollIntoView({ behavior: "smooth" })
              }
            }
          }}
          className={`section-dot ${active === i ? "active" : ""}`}
          aria-label={`Jump to ${id}`}
        />
      ))}
    </div>
  )
}
