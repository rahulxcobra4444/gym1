import { getReviews } from "@/app/admin/actions"
import { TestimonialsClient } from "./testimonials-client"

export async function Testimonials() {
  const reviews = await getReviews()
  const approved = reviews.filter((r) => r.approved)
  return <TestimonialsClient reviews={approved} />
}
