import Navbar from './components/layout/Navbar/Navbar'
import Footer from './components/layout/Footer/Footer'
import Hero from './components/sections/Hero/Hero'
import Questions from './components/sections/Questions/Questions'
import Work from './components/sections/Work/Work'
import Writing from './components/sections/Writing/Writing'
import CV from './components/sections/CV/CV'
import Speaking from './components/sections/Speaking/Speaking'

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Questions />
        <Work />
        <Writing />
        <CV />
        <Speaking />
      </main>
      <Footer />
    </>
  )
}
