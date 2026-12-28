import Header from './components/Header'
import Hero from './components/Hero'
import { About, Contact, Education, Experience, Footer, Projects, Technologies } from './components/Sections'
import { useReveal } from './hooks/hooks'

export default function App() {
  useReveal()

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Technologies />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
