import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { OffersHero } from "./sections/offers-hero"
import { OffersGrid } from "./sections/offers-grid"
import { HowItWorks } from "./sections/how-it-works"
import { OffersFaq } from "./sections/offers-faq"
import { OffersCta } from "./sections/offers-cta"

export const metadata: Metadata = {
  title: "Special Offers | AETHER Fitness",
  description:
    "Exclusive membership promotions and limited-time offers. Secure your place among AETHER's elite with unparalleled rates.",
}

export default function OffersPage() {
  return (
    <main className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <OffersHero />
      <OffersGrid />
      <HowItWorks />
      <OffersFaq />
      <OffersCta />
      <Footer />
    </main>
  )
}
