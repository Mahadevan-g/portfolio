import { createContext, useContext, useEffect, useState } from "react"

const ScrollProgressContext = createContext(null)

export function ScrollProgressProvider({ children }) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const update = () => {
      const winScroll =
        document.body.scrollTop || document.documentElement.scrollTop
      const height =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight
      setProgress(height ? Math.min(Math.max(winScroll / height, 0), 1) : 0)
    }
    window.addEventListener("scroll", update, { passive: true })
    update()
    return () => window.removeEventListener("scroll", update)
  }, [])

  return (
    <ScrollProgressContext.Provider value={progress}>{children}</ScrollProgressContext.Provider>
  )
}

export function useScrollProgress() {
  const ctx = useContext(ScrollProgressContext)
  if (ctx === null) throw new Error("useScrollProgress must be used within ScrollProgressProvider")
  return ctx
}

export function useMouse() {
  const [mouse, setMouse] = useState({ x: 0, y: 0 })
  useEffect(() => {
    const move = (e) => {
      setMouse({
        x: (e.clientX / window.innerWidth) * 2 - 1,
        y: -(e.clientY / window.innerHeight) * 2 + 1,
      })
    }
    window.addEventListener("mousemove", move)
    return () => window.removeEventListener("mousemove", move)
  }, [])
  return mouse
}
