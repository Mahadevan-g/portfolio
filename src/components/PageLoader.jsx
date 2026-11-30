import { useEffect, useState } from "react"

export default function PageLoader() {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    let t = 0
    const id = setInterval(() => {
      t += Math.random() * 12 + 3
      setProgress(Math.min(Math.floor(t), 99))
      if (t >= 100) {
        setProgress(100)
        clearInterval(id)
        setTimeout(() => setDone(true), 400)
      }
    }, 120)
    return () => clearInterval(id)
  }, [])

  if (done) return null

  const rotate = progress * 3.6

  return (
    <div id="loader" className="z-[99999]">
      <div className="relative flex flex-col items-center justify-center">
        <div className="relative mb-8">
          <svg
            className="w-20 h-20 animate-spin"
            viewBox="0 0 48 48"
            fill="none"
          >
            <circle
              cx="24"
              cy="24"
              r="18"
              stroke="url(#grad)"
              strokeWidth="3"
              strokeDasharray="80 80"
              strokeDashoffset="0"
            >
              <animateTransform
                attributeName="transform"
                type="rotate"
                from="0 24 24"
                to="360 24 24"
                dur="1.2s"
                repeatCount="indefinite"
              />
            </circle>
            <defs>
              <linearGradient id="grad" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stopColor="#8b5cf6" />
                <stop offset="100%" stopColor="#22d3ee" />
              </linearGradient>
            </defs>
          </svg>
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-4xl md:text-6xl font-bold text-text tracking-tighter">
              MG
            </span>
          </div>
        </div>
        <div className="flex items-baseline gap-2 text-neon font-bold">
          <span className="text-2xl md:text-3xl">{progress}</span>
          <span className="text-sm font-mono">%</span>
        </div>
        <div className="mt-8 w-64 h-1 bg-text/10 rounded-full overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-neon to-electric"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="mt-6 text-xs text-text-muted font-mono tracking-widest uppercase">
          loading portfolio...
        </p>
      </div>
    </div>
  )
}
