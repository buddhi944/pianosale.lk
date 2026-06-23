import { createFileRoute } from '@tanstack/react-router'
import { Navbar } from '../components/Navbar'
import { Hero } from '../components/Hero'
import { PianoCategories } from '../components/PianoCategories'
import { RentalSection } from '../components/RentalSection'
import { WhyChoose } from '../components/WhyChoose'
import { Showroom } from '../components/Showroom'
import { SocialSection } from '../components/SocialSection'
import { FAQ } from '../components/FAQ'
import { Contact } from '../components/Contact'
import { Footer } from '../components/Footer'
import { CursorSpotlight } from '../components/CursorSpotlight'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <>
      <CursorSpotlight />
      <Navbar />
      <main>
        <Hero />
        <div className="section-divider" />
        <PianoCategories />
        <div className="section-divider" />
        <RentalSection />
        <div className="section-divider" />
        <WhyChoose />
        <div className="section-divider" />
        <Showroom />
        <div className="section-divider" />
        <SocialSection />
        <div className="section-divider" />
        <FAQ />
        <div className="section-divider" />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
