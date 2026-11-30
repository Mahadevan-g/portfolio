import { useEffect, useState } from "react"
import { Loader2 } from "lucide-react"

export default function Preloader() {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)

  useEffect(() => {
    let t = 0
    const id = setInterval(() => {
      t += Math.random() * 14 + 6
      setProgress(Math.min(Math.floor(t), 99))
      if (t >= 100) {
        setProgress(100)
        clearInterval(id)
        setTimeout(() => setDone(true), 500)
      }
    }, 110)
    return () => clearInterval(id)
  }, [])

  if (done) return null

  return (
    <div
      id="preloader"
      className="fixed inset-0 z-[100000] bg-white flex flex-col items-center justify-center"
    >
      <div className="relative mb-10">
        <div className="w-20 h-20 animate-spin flex items-center justify-center">
          <Loader2 className="w-10 h-10 text-accent animate-spin" />
        </div>
        <div className="absolute -top-6 left-1/2 -translate-x-1/2 font-mono font-bold text-accent tracking-tighter text-sm">
          MG
        </div>
      </div>
      <div className="flex items-baseline gap-2 text-accent font-heading font-bold text-2xl md:text-3xl">
        <span>{progress}</span>
        <span className="text-sm font-mono text-gray-400">%</span>
      </div>
      <div className="mt-10 w-64 h-1 bg-gray-100 rounded-full overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-accent to-gray-200"
          style={{ width: `${progress}%` }}
        />
      </div>
      <p className="mt-6 text-xs font-mono text-gray-400 tracking-widest uppercase">
        loading experience…
      </p>
    </div>
  )
}
