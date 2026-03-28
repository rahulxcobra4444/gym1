import { getPlans } from "../actions"
import { DashboardPricingClient } from "./pricing-client"

export default async function DashboardPricingPage() {
  const plans = await getPlans()
  return <DashboardPricingClient initial={plans} />
}
