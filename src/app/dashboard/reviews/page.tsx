import { getReviews } from "../actions"
import { DashboardReviewsClient } from "./reviews-client"

export default async function DashboardReviewsPage() {
  const reviews = await getReviews()
  return <DashboardReviewsClient initial={reviews} />
}
