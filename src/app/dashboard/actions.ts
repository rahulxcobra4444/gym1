"use server"

/**
 * Dashboard server actions — thin wrappers that add an auth guard
 * before delegating to the shared admin actions.
 * Middleware already blocks unauthenticated requests to /dashboard/*,
 * but checking here adds defence-in-depth for direct action invocations.
 */

import { auth } from "@/auth"
import { redirect } from "next/navigation"
import {
  getOffers as _getOffers,
  saveOffer as _saveOffer,
  deleteOffer as _deleteOffer,
  getPlans as _getPlans,
  savePlan as _savePlan,
  getReviews as _getReviews,
  saveReview as _saveReview,
  deleteReview as _deleteReview,
} from "@/app/admin/actions"

export type { Offer, Plan, Review } from "@/app/admin/actions"

async function requireAdmin() {
  const session = await auth()
  if (!session?.user) redirect("/admin/login")
}

// ── Offers ────────────────────────────────────────────────────────────────────

export async function getOffers() {
  await requireAdmin()
  return _getOffers()
}

export async function saveOffer(
  offer: Awaited<ReturnType<typeof _getOffers>>[number]
) {
  await requireAdmin()
  return _saveOffer(offer)
}

export async function deleteOffer(id: string) {
  await requireAdmin()
  return _deleteOffer(id)
}

// ── Pricing ───────────────────────────────────────────────────────────────────

export async function getPlans() {
  await requireAdmin()
  return _getPlans()
}

export async function savePlan(
  plan: Awaited<ReturnType<typeof _getPlans>>[number]
) {
  await requireAdmin()
  return _savePlan(plan)
}

// ── Reviews ───────────────────────────────────────────────────────────────────

export async function getReviews() {
  await requireAdmin()
  return _getReviews()
}

export async function saveReview(
  review: Awaited<ReturnType<typeof _getReviews>>[number]
) {
  await requireAdmin()
  return _saveReview(review)
}

export async function deleteReview(id: string) {
  await requireAdmin()
  return _deleteReview(id)
}
