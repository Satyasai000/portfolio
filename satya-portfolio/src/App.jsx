import Hero from './components/Hero'
import About from './components/About'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-600 to-purple-800 text-white">
      <Hero />
      <About />
      <Experience />
      <Projects />
      <Contact />
    </div>
  )
}
