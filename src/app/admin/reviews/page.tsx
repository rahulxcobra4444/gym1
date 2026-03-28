import { getReviews } from "../actions"
import { ReviewsClient } from "./reviews-client"

export default async function ReviewsPage() {
  const reviews = await getReviews()
  return <ReviewsClient initial={reviews} />
}
