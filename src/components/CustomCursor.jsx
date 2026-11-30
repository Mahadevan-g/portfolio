import { useEffect, useState, useRef } from "react"

export default function CustomCursor() {
  const [hovered, setHovered] = useState(false)
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const cursorRef = useRef(null)

  useEffect(() => {
    if (typeof window === "undefined") return
    if (window.matchMedia("(pointer: coarse)").matches) return
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return

    const move = (e) => {
      setPos({ x: e.clientX, y: e.clientY })
      if (cursorRef.current) {
        cursorRef.current.style.left = `${e.clientX}px`
        cursorRef.current.style.top = `${e.clientY}px`
      }
    }

    const handleEnter = () => setHovered(true)
    const handleLeave = () => setHovered(false)

    document.addEventListener("mousemove", move)

    const interactive = document.querySelectorAll(
      "a, button, [role='button'], input, textarea, .cursor-interact"
    )
    interactive.forEach((el) => {
      el.addEventListener("mouseenter", handleEnter)
      el.addEventListener("mouseleave", handleLeave)
    })

    return () => {
      document.removeEventListener("mousemove", move)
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
      ref={cursorRef}
      id="custom-cursor"
      className={hovered ? "custom-cursor hovered" : "custom-cursor"}
      style={{ transform: `translate(${pos.x}px, ${pos.y}px) translate(-50%, -50%)` }}
    />
  )
}
