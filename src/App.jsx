import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/layout/Navbar'
import Hero from './components/sections/Hero'
import ClickSpark from './components/ui/ClickSpark'
import Reveal from './components/ui/Reveal'
import About from './components/sections/About'
import Skills from './components/sections/Skills'
import Projects from './components/sections/Projects'
import ProcessingProjects from './components/sections/ProcessingProjects'
import GraphicDesign from './components/sections/GraphicDesign'
import VideoSection from './components/sections/VideoSection'
import Contact from './components/sections/Contact'
import { LanguageProvider } from './i18n/LanguageContext'

export default function App() {
  // Images loading after mount push the page taller, which shifts every
  // ScrollTrigger start position calculated at mount time — refresh once
  // everything (including below-the-fold project/design images) has loaded.
  useEffect(() => {
    const refresh = () => ScrollTrigger.refresh()
    if (document.readyState === 'complete') {
      refresh()
    } else {
      window.addEventListener('load', refresh)
      return () => window.removeEventListener('load', refresh)
    }
  }, [])

  return (
    <LanguageProvider>
      <ClickSpark
        sparkColor="#c9a96e"
        sparkSize={12}
        sparkRadius={20}
        sparkCount={8}
        duration={400}
        easing="ease-out"
      >
        <Navbar />
        <main>
          <Hero />
          <div className="zigzag-divider" aria-hidden="true" />
          <Reveal><About /></Reveal>
          <div className="zigzag-divider" aria-hidden="true" />
          <Reveal><Skills /></Reveal>
          <div className="zigzag-divider" aria-hidden="true" />
          <Reveal><Projects /></Reveal>
          <div className="zigzag-divider" aria-hidden="true" />
          <Reveal><ProcessingProjects /></Reveal>
          <div className="zigzag-divider" aria-hidden="true" />
          <Reveal><GraphicDesign /></Reveal>
          <div className="zigzag-divider" aria-hidden="true" />
          <Reveal><VideoSection /></Reveal>
          <Reveal><Contact /></Reveal>
        </main>
      </ClickSpark>
    </LanguageProvider>
  )
}
