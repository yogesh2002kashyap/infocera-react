import { useEffect } from 'react'
import Navbar       from '../components/Navbar'
import Hero         from '../components/Hero'
import Marquee      from '../components/Marquee'
import Services     from '../components/Services'
import About        from '../components/About'
import Features     from '../components/Features'
import Stats        from '../components/Stats'
import Portfolio    from '../components/Portfolio'
import Testimonials from '../components/Testimonials'
import Contact      from '../components/Contact'
import Footer       from '../components/Footer'
import useScrollReveal from '../hooks/useScrollReveal'

export default function Home() {
  useScrollReveal()

  // Re-run reveal on route mount in case of navigation
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <About />
        <Features />
        <Stats />
        <Portfolio />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
