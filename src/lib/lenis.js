import Lenis from "lenis"

let lenisInstance = null

export function initLenis({ onScroll } = {}) {
  if (lenisInstance) return lenisInstance
  if (typeof window === "undefined") return null

  lenisInstance = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    direction: "vertical",
    gestureDirection: "vertical",
    smooth: true,
    mouseMultiplier: 1,
    smoothTouch: false,
    touchMultiplier: 2,
    infinite: false,
  })

  if (onScroll) {
    lenisInstance.on("scroll", onScroll)
  }

  function raf(time) {
    lenisInstance && lenisInstance.raf(time)
    requestAnimationFrame(raf)
  }
  requestAnimationFrame(raf)

  return lenisInstance
}

export function getLenis() {
  return lenisInstance
}
