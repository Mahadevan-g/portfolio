import { useEffect, useState } from "react"
import { initLenis } from "@/lib/lenis"
import { ScrollProgressProvider } from "@/context/ScrollContext"
import Preloader from "@/components/Preloader"
import CustomCursor from "@/components/CustomCursor"
import { ScrollProgress, SectionDots } from "@/components/ScrollUI"
import HeroScene from "@/components/HeroScene"
import Hero from "@/components/Hero"
import About from "@/components/About"
import Skills from "@/components/Skills"
import Experience from "@/components/Experience"
import Education from "@/components/Education"
import Projects from "@/components/Projects"
import Contact from "@/components/Contact"
import Footer from "@/components/Footer"

export default function App() {
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    initLenis()
    const handleLoad = () => {
      setTimeout(() => setLoaded(true), 1800)
    }
    window.addEventListener("load", handleLoad)
    return () => window.removeEventListener("load", handleLoad)
  }, [])

  return (
    <ScrollProgressProvider>
      <div className="relative min-h-screen bg-white overflow-x-hidden">
        {/* Preloader */}
        {!loaded && <Preloader />}

        {/* 3D Hero Scene (fixed behind hero content) */}
        {!loaded && <HeroScene />}

        {/* Scroll UI */}
        <ScrollProgress />
        <SectionDots />
        <CustomCursor />

        <main>
          <Hero />
          <About />
          <Skills />
          <Experience />
          <Education />
          <Projects />
          <Contact />
          <Footer />
        </main>
      </div>
    </ScrollProgressProvider>
  )
}
