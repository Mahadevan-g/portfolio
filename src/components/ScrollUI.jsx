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
    <div className="fixed top-0 left-0 h-[3px] z-[100] bg-white">
      <div
        className="h-full bg-gradient-to-r from-accent to-gray-200 shadow-[0_0_12px_rgba(37,99,235,0.5)]"
        style={{ width: `${progress}%` }}
      />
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
    <div className="fixed right-8 top-1/2 -translate-y-1/2 z-[50] flex flex-col gap-4 pointer-events-none">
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
          className={`
            w-1.5 h-1.5 rounded-full transition-all duration-300
            ${active === i ? "w-6 bg-accent shadow-[0_0_10px_rgba(37,99,235,0.6)]" : "bg-gray-200 hover:bg-gray-400"}
          `}
          aria-label={`Jump to ${id}`}
        />
      ))}
    </div>
  )
}
