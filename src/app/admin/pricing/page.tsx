import { getPlans } from "../actions"
import { PricingClient } from "./pricing-client"

export default async function PricingPage() {
  const plans = await getPlans()
  return <PricingClient initial={plans} />
}
