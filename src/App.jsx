import { useScrollPosition } from './hooks/useScrollAnimation'
import Navigation from './components/Navigation'
import Hero from './components/Hero'
import About from './components/About'
import Works from './components/Works'
import Services from './components/Services'
import Pricing from './components/Pricing'
import Reviews from './components/Reviews'
import Contact from './components/Contact'
import Footer from './components/Footer'

function App() {
  const scrollY = useScrollPosition()

  return (
    <div className="min-h-screen bg-white overflow-x-hidden">
      <Navigation scrollY={scrollY} />
      <Hero scrollY={scrollY} />
      <About />
      <Works />
      <Services />
      <Pricing />
      <Reviews />
      <Contact />
      <Footer />
    </div>
  )
}

export default App
