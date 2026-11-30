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
    <div id="preloader">
      <div className="preloader-content">
        <div className="preloader-spinner">
          <Loader2 className="preloader-spinner-icon" />
          <div className="preloader-initials">MG</div>
        </div>
        <div className="preloader-percentage">
          <span>{progress}</span>
          <span>%</span>
        </div>
        <div className="preloader-bar-container">
          <div className="preloader-bar" style={{ width: `${progress}%` }} />
        </div>
        <p className="preloader-text">loading experience…</p>
      </div>
    </div>
  )
}
