import type { Metadata } from "next"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { OffersHero } from "./sections/offers-hero"
import { ActivePromotions } from "./sections/active-promotions"
import { OffersGrid } from "./sections/offers-grid"
import { HowItWorks } from "./sections/how-it-works"
import { OffersFaq } from "./sections/offers-faq"
import { OffersCta } from "./sections/offers-cta"
import { getOffers } from "@/app/admin/actions"

export const metadata: Metadata = {
  title: "Special Offers | AETHER Fitness",
  description:
    "Exclusive membership promotions and limited-time offers. Secure your place among AETHER's elite with unparalleled rates.",
}

// Always fetch fresh — no caching so admin changes appear immediately
export const dynamic = "force-dynamic"

export default async function OffersPage() {
  const allOffers = await getOffers()
  const activeOffers = allOffers.filter((o) => o.active)

  return (
    <main className="flex flex-col min-h-screen bg-background">
      <Navbar />
      <OffersHero />
      {/* Live data from admin dashboard */}
      <ActivePromotions offers={activeOffers} />
      <OffersGrid />
      <HowItWorks />
      <OffersFaq />
      <OffersCta />
      <Footer />
    </main>
  )
}
