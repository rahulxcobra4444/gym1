import { Navbar } from "@/components/navbar"
import { Hero } from "@/components/hero"
import { About } from "@/components/about"
import { Programs } from "@/components/programs"
import { Facilities } from "@/components/facilities"
import { Coaches } from "@/components/coaches"
import { Testimonials } from "@/components/testimonials"
import { Memberships } from "@/components/memberships"
import { FinalCta } from "@/components/final-cta"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <Hero />
      <About />
      <Programs />
      <Facilities />
      <Coaches />
      <Testimonials />
      <Memberships />
      <FinalCta />
      <Footer />
    </main>
  )
}
