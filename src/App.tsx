import { useState, useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Skills from './components/Skills'
import FeaturedProject from './components/FeaturedProject'
import ProjectGrid from './components/ProjectGrid'
import Experience from './components/Experience'
import About from './components/About'
import Education from './components/Education'
import CTA from './components/CTA'
import Footer from './components/Footer'

function App() {
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark)
  }, [isDark])

  const toggleTheme = () => setIsDark((prev) => !prev)

  return (
    <div
      className={`min-h-screen transition-colors duration-500 ${
        isDark ? 'dark bg-navy text-white' : 'bg-cream text-gray-900'
      }`}
    >
      <Navbar isDark={isDark} onToggleTheme={toggleTheme} />

      <button
        onClick={toggleTheme}
        className="fixed bottom-6 right-6 z-50 w-12 h-12 rounded-full border border-current/20 backdrop-blur-sm bg-nav-muted/80 dark:bg-white/5 flex items-center justify-center text-lg hover:scale-110 transition-transform duration-300 hidden md:flex lg:hidden"
        aria-label="Toggle theme"
      >
        {isDark ? '☀' : '☾'}
      </button>

      <main>
        <Hero isDark={isDark} />
        <About />
        <Skills />
        <FeaturedProject />
        <ProjectGrid />
        <Experience />
        <Education />
        <CTA />
      </main>

      <Footer />
    </div>
  )
}

export default App
