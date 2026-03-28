"use server"

import { revalidatePath } from "next/cache"
import { promises as fs } from "fs"
import path from "path"

const dataDir = path.join(process.cwd(), "src", "data")

// ── Generic helpers ──────────────────────────────────────────────────────────

async function readJson<T>(file: string): Promise<T> {
  const raw = await fs.readFile(path.join(dataDir, file), "utf-8")
  return JSON.parse(raw) as T
}

async function writeJson<T>(file: string, data: T): Promise<void> {
  await fs.writeFile(path.join(dataDir, file), JSON.stringify(data, null, 2))
}

// ── Types ────────────────────────────────────────────────────────────────────

export type Offer = {
  id: string
  title: string
  description: string
  badge: string
  expiresAt: string | null
  active: boolean
}

export type Plan = {
  id: string
  name: string
  description: string
  monthly: number
  annual: number
  popular: boolean
  features: string[]
}

export type Review = {
  id: string
  quote: string
  name: string
  title: string
  img: string
  rating: number
  approved: boolean
}

// ── Revalidation helper ───────────────────────────────────────────────────────

function revalidateAll(extra: string[] = []) {
  const paths = ["/", "/offers", "/admin/offers", "/dashboard/offers", ...extra]
  paths.forEach((p) => revalidatePath(p))
}

// ── Offers ───────────────────────────────────────────────────────────────────

export async function getOffers(): Promise<Offer[]> {
  return readJson<Offer[]>("offers.json")
}

export async function saveOffer(offer: Offer): Promise<void> {
  const offers = await getOffers()
  const idx = offers.findIndex((o) => o.id === offer.id)
  if (idx >= 0) {
    offers[idx] = offer
  } else {
    offers.push({ ...offer, id: Date.now().toString() })
  }
  await writeJson("offers.json", offers)
  revalidateAll()
}

export async function deleteOffer(id: string): Promise<void> {
  const offers = await getOffers()
  await writeJson("offers.json", offers.filter((o) => o.id !== id))
  revalidateAll()
}

// ── Pricing ──────────────────────────────────────────────────────────────────

export async function getPlans(): Promise<Plan[]> {
  return readJson<Plan[]>("pricing.json")
}

export async function savePlan(plan: Plan): Promise<void> {
  const plans = await getPlans()
  const idx = plans.findIndex((p) => p.id === plan.id)
  if (idx >= 0) {
    plans[idx] = plan
  }
  await writeJson("pricing.json", plans)
  revalidatePath("/")
  revalidatePath("/admin/pricing")
  revalidatePath("/dashboard/pricing")
}

// ── Reviews ──────────────────────────────────────────────────────────────────

export async function getReviews(): Promise<Review[]> {
  return readJson<Review[]>("reviews.json")
}

export async function saveReview(review: Review): Promise<void> {
  const reviews = await getReviews()
  const idx = reviews.findIndex((r) => r.id === review.id)
  if (idx >= 0) {
    reviews[idx] = review
  } else {
    reviews.push({ ...review, id: Date.now().toString() })
  }
  await writeJson("reviews.json", reviews)
  revalidatePath("/")
  revalidatePath("/admin/reviews")
  revalidatePath("/dashboard/reviews")
}

export async function deleteReview(id: string): Promise<void> {
  const reviews = await getReviews()
  await writeJson("reviews.json", reviews.filter((r) => r.id !== id))
  revalidatePath("/")
  revalidatePath("/admin/reviews")
  revalidatePath("/dashboard/reviews")
}
