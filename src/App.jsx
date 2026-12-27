import { useEffect } from 'react'
import Navbar from './components/Navbar'
import TopComponent from './components/TopComponent'
import Detail from './components/Detail'
import Services from './components/Services'
import Pricing from './components/Pricing'
import Portfolio from './components/Portfolio'
import { Stats, Team, Testimonials, Faq, BackToTop } from './components/Extras'
import Blogs from './components/Blogs'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  // Scroll-reveal: fade/slide sections in as they enter the viewport.
  useEffect(() => {
    const targets = document.querySelectorAll('[data-reveal]')
    if (!('IntersectionObserver' in window)) {
      targets.forEach((t) => t.classList.add('revealed'))
      return undefined
    }
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')
          observer.unobserve(entry.target)
        }
      }),
      { threshold: 0.12 },
    )
    targets.forEach((t) => observer.observe(t))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <TopComponent />
        <Detail />
        <Stats />
        <Services />
        <Pricing />
        <Portfolio />
        <Team />
        <Testimonials />
        <Blogs />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  )
}
