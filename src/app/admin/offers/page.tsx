import { getOffers } from "../actions"
import { OffersClient } from "./offers-client"

export default async function OffersPage() {
  const offers = await getOffers()
  return <OffersClient initial={offers} />
}
