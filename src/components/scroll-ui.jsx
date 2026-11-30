import { useEffect, useState, useRef } from "react"
import { cn } from "@/lib/utils"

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
    <div className="fixed top-0 left-0 h-[3px] z-[60] bg-bg">
      <div
        className="h-full bg-gradient-to-r from-neon to-electric shadow-[0_0_12px_rgba(139,92,246,0.6)]"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}

export function SectionDots() {
  const sections = ["hero", "about", "experience", "skills", "projects", "education", "contact"]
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
          if (scrollY + innerHeight * 0.3 >= top && scrollY + innerHeight * 0.3 < bottom) {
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
    <div className="fixed right-6 top-1/2 -translate-y-1/2 z-[50] flex flex-col gap-3">
      {sections.map((id, i) => (
        <button
          key={id}
          onClick={() => {
            const el = document.getElementById(id)
            if (el) el.scrollIntoView({ behavior: "smooth" })
          }}
          className={cnDot(
            "w-2 h-2 rounded-full transition-all duration-300",
            active === i
              ? "w-8 bg-neon shadow-[0_0_10px_rgba(139,92,246,0.6)]"
              : "bg-text/10 hover:bg-text/30"
          )}
          aria-label={`Jump to ${id}`}
        />
      ))}
    </div>
  )
}

function cnDot(...classes) {
  return classes.filter(Boolean).join(" ")
}

export function CustomCursor() {
  const [hovered, setHovered] = useState(false)
  const [pos, setPos] = useState({ x: 0, y: 0 })

  useEffect(() => {
    if (typeof window === "undefined") return
    if (window.matchMedia("(pointer: coarse)").matches) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const cursor = document.getElementById("cursor")
    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY })
      if (cursor) {
        cursor.style.left = `${e.clientX}px`
        cursor.style.top = `${e.clientY}px`
      }
    }
    const handleEnter = () => setHovered(true)
    const handleLeave = () => setHovered(false)

    document.addEventListener("mousemove", move)
    document.addEventListener("mouseenter", handleEnter, true)
    document.addEventListener("mouseleave", handleLeave, true)

    const interactive = document.querySelectorAll("a, button, [role='button'], input, textarea, .cursor-interact")
    interactive.forEach((el) => {
      el.addEventListener("mouseenter", handleEnter)
      el.addEventListener("mouseleave", handleLeave)
    })

    return () => {
      document.removeEventListener("mousemove", move)
      document.removeEventListener("mouseenter", handleEnter, true)
      document.removeEventListener("mouseleave", handleLeave, true)
      interactive.forEach((el) => {
        el.removeEventListener("mouseenter", handleEnter)
        el.removeEventListener("mouseleave", handleLeave)
      })
    }
  }, [])

  if (
    typeof window === "undefined" ||
    window.matchMedia("(pointer: coarse)").matches ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  ) {
    return null
  }

  return (
    <div
      id="cursor"
      className={hovered ? "hovered" : ""}
      style={{ transform: `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)` }}
    />
  )
}
