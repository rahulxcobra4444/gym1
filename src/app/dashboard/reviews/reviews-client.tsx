"use client"

import { useState, useTransition } from "react"
import { Plus, Pencil, Trash2, X, Check, Star } from "lucide-react"
import { saveReview, deleteReview, type Review } from "../actions"
import { useToast } from "@/hooks/use-toast"
import { ToastList } from "@/components/toast-list"

const empty: Review = {
  id: "",
  quote: "",
  name: "",
  title: "",
  img: "",
  rating: 5,
  approved: false,
}

export function DashboardReviewsClient({ initial }: { initial: Review[] }) {
  const [reviews, setReviews] = useState(initial)
  const [editing, setEditing] = useState<Review | null>(null)
  const [isPending, startTransition] = useTransition()
  const { toasts, toast, dismiss } = useToast()

  function openNew() { setEditing({ ...empty }) }
  function openEdit(r: Review) { setEditing({ ...r }) }
  function close() { setEditing(null) }

  function handleSave() {
    if (!editing) return
    startTransition(async () => {
      try {
        await saveReview(editing)
        const isNew = !editing.id
        const saved = isNew ? { ...editing, id: Date.now().toString() } : editing
        setReviews(isNew ? [...reviews, saved] : reviews.map((r) => (r.id === editing.id ? saved : r)))
        toast(isNew ? "Review added" : "Review updated — changes live on site")
        setEditing(null)
      } catch {
        toast("Failed to save review", "error")
      }
    })
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      try {
        await deleteReview(id)
        setReviews(reviews.filter((r) => r.id !== id))
        toast("Review deleted")
      } catch {
        toast("Failed to delete review", "error")
      }
    })
  }

  function toggleApproved(review: Review) {
    const updated = { ...review, approved: !review.approved }
    startTransition(async () => {
      try {
        await saveReview(updated)
        setReviews(reviews.map((r) => (r.id === review.id ? updated : r)))
        toast(updated.approved ? "Review is now live" : "Review hidden from site")
      } catch {
        toast("Failed to update review", "error")
      }
    })
  }

  return (
    <div>
      <ToastList toasts={toasts} dismiss={dismiss} />

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-heading text-3xl font-bold text-white mb-1">Reviews</h1>
          <p className="text-slate-400 text-sm">
            Toggle "Live" to show or hide a review on the homepage testimonials section.
          </p>
        </div>
        <button
          onClick={openNew}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#F59E0B] text-slate-900 rounded-xl font-semibold text-sm hover:bg-[#F59E0B]/90 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Review
        </button>
      </div>

      <div className="space-y-3">
        {reviews.length === 0 && (
          <div className="bg-[#1E2937]/60 rounded-2xl border border-white/5 p-10 text-center text-slate-500">
            No reviews yet.
          </div>
        )}
        {reviews.map((review) => (
          <div
            key={review.id}
            className="bg-[#1E2937]/60 rounded-2xl border border-white/5 p-5 flex items-start gap-4 hover:border-white/10 transition-colors"
          >
            {review.img ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={review.img}
                alt={review.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-[#F59E0B]/20 shrink-0"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-[#F59E0B]/10 flex items-center justify-center shrink-0 text-[#F59E0B] font-bold text-lg">
                {review.name.charAt(0) || "?"}
              </div>
            )}

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className="font-heading font-bold text-white">{review.name}</span>
                <span className="text-xs text-slate-500">{review.title}</span>
                <div className="flex gap-0.5 ml-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${i < review.rating ? "fill-[#F59E0B] text-[#F59E0B]" : "text-slate-700"}`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-slate-400 text-sm italic line-clamp-2">"{review.quote}"</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => toggleApproved(review)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  review.approved
                    ? "bg-teal-400/10 text-teal-400 hover:bg-teal-400/20"
                    : "bg-slate-700 text-slate-400 hover:bg-slate-600"
                }`}
              >
                {review.approved ? "Live" : "Hidden"}
              </button>
              <button
                onClick={() => openEdit(review)}
                className="p-2 rounded-lg text-slate-400 hover:text-[#F59E0B] hover:bg-[#F59E0B]/10 transition-colors"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(review.id)}
                disabled={isPending}
                className="p-2 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-400/10 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={close}
        >
          <div
            className="bg-[#1E2937] border border-white/10 rounded-3xl w-full max-w-lg p-7 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading font-bold text-white text-lg">
                {editing.id ? "Edit Review" : "New Review"}
              </h2>
              <button onClick={close} className="p-1.5 rounded-lg text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <Field label="Quote">
                <textarea
                  value={editing.quote}
                  onChange={(e) => setEditing({ ...editing, quote: e.target.value })}
                  className="dash-input resize-none"
                  rows={3}
                  placeholder="What did the customer say?"
                />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Name">
                  <input
                    value={editing.name}
                    onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                    className="dash-input"
                    placeholder="James L."
                  />
                </Field>
                <Field label="Title / Role">
                  <input
                    value={editing.title}
                    onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                    className="dash-input"
                    placeholder="CEO • Completed Ironman"
                  />
                </Field>
              </div>
              <Field label="Photo URL (optional)">
                <input
                  value={editing.img}
                  onChange={(e) => setEditing({ ...editing, img: e.target.value })}
                  className="dash-input"
                  placeholder="https://..."
                />
              </Field>
              <Field label="Rating">
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setEditing({ ...editing, rating: n })}
                    >
                      <Star
                        className={`w-6 h-6 transition-colors ${
                          n <= editing.rating
                            ? "fill-[#F59E0B] text-[#F59E0B]"
                            : "text-slate-600"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </Field>
              <label className="flex items-center gap-3 cursor-pointer select-none">
                <div
                  onClick={() => setEditing({ ...editing, approved: !editing.approved })}
                  className={`w-10 h-5 rounded-full transition-colors relative ${
                    editing.approved ? "bg-[#F59E0B]" : "bg-slate-700"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${
                      editing.approved ? "left-5" : "left-0.5"
                    }`}
                  />
                </div>
                <span className="text-sm font-medium text-slate-300">Show on site</span>
              </label>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={close}
                className="px-4 py-2 rounded-xl text-sm text-slate-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={isPending || !editing.name || !editing.quote}
                className="flex items-center gap-2 px-4 py-2.5 bg-[#F59E0B] text-slate-900 rounded-xl font-semibold text-sm hover:bg-[#F59E0B]/90 transition-colors disabled:opacity-50"
              >
                <Check className="w-4 h-4" />
                {isPending ? "Saving…" : "Save"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">
        {label}
      </label>
      {children}
    </div>
  )
}
