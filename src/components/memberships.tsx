import { getPlans } from "@/app/admin/actions"
import { MembershipsClient } from "./memberships-client"

export async function Memberships() {
  const plans = await getPlans()
  return <MembershipsClient plans={plans} />
}
