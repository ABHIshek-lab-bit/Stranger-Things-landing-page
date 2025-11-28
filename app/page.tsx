import Hero from "@/components/hero"
import About from "@/components/about"
import Features from "@/components/features"
import Seasons from "@/components/seasons"
import Cast from "@/components/cast"
import Monsters from "@/components/monsters"
import Trailer from "@/components/trailer"
import FanTheories from "@/components/fan-theories"
import Achievements from "@/components/achievements"
import Testimonials from "@/components/testimonials"
import CTASection from "@/components/cta-section"
import Contact from "@/components/contact"
import Footer from "@/components/footer"
import ParticlesBackground from "@/components/particles-background"
import FloatingImages from "@/components/floating-images"
import CinematicIntro from "@/components/cinematic-intro"
import CursorEffect from "@/components/cursor-effect"
import FloatingCTA from "@/components/floating-cta"

export default function StrangerThingsPage() {
  return (
    <main className="relative min-h-screen vhs-effect">
      <CinematicIntro />
      <CursorEffect />
      <ParticlesBackground />
      <FloatingImages />
      <FloatingCTA />
      <Hero />
      <About />
      <Features />
      <Seasons />
      <Cast />
      <Monsters />
      <Trailer />
      <FanTheories />
      <Achievements />
      <Testimonials />
      <CTASection />
      <Contact />
      <Footer />
    </main>
  )
}
