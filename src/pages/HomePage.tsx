import Navbar from '../components/layout/Navbar/Navbar'
import Footer from '../components/layout/Footer/Footer'
import Hero from '../components/sections/Hero/Hero'
import Questions from '../components/sections/Questions/Questions'
import Work from '../components/sections/Work/Work'
import Writing from '../components/sections/Writing/Writing'
import About from '../components/sections/About/About'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Questions />
        <Work />
        <Writing />
        <About />
      </main>
      <Footer />
    </>
  )
}
