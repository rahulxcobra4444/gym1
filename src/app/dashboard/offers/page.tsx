import { getOffers } from "../actions"
import { DashboardOffersClient } from "./offers-client"

export default async function DashboardOffersPage() {
  const offers = await getOffers()
  return <DashboardOffersClient initial={offers} />
}
