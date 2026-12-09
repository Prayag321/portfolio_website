import Navbar from '@/components/Navbar'
import ScrollySection from '@/components/ScrollySection'
import Projects from '@/components/Projects'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <ScrollySection />
        <Projects />
      </main>
      <Footer />
    </>
  )
}
