import Hero from '../components/Hero'
import About from '../components/About'
import Services from '../components/Services'
import Sectors from '../components/Sectors'
import Stats from '../components/Stats'
import WhyUs from '../components/WhyUs'
import Contact from '../components/Contact'

export default function HomePage() {
  return (
    <div className="home-page">
      <Hero />
      <About />
      <Services />
      <Sectors />
      <Stats />
      <WhyUs />
      <Contact />
    </div>
  )
}
