"use client"

import { useState, useTransition } from "react"
import { Plus, Pencil, Trash2, X, Check, Star } from "lucide-react"
import { saveReview, deleteReview, type Review } from "../actions"

const empty: Review = {
  id: "",
  quote: "",
  name: "",
  title: "",
  img: "",
  rating: 5,
  approved: false,
}

export function ReviewsClient({ initial }: { initial: Review[] }) {
  const [reviews, setReviews] = useState(initial)
  const [editing, setEditing] = useState<Review | null>(null)
  const [isPending, startTransition] = useTransition()

  function openNew() {
    setEditing({ ...empty })
  }

  function openEdit(review: Review) {
    setEditing({ ...review })
  }

  function close() {
    setEditing(null)
  }

  function handleSave() {
    if (!editing) return
    startTransition(async () => {
      await saveReview(editing)
      const updated = editing.id
        ? reviews.map((r) => (r.id === editing.id ? editing : r))
        : [...reviews, { ...editing, id: Date.now().toString() }]
      setReviews(updated)
      setEditing(null)
    })
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      await deleteReview(id)
      setReviews(reviews.filter((r) => r.id !== id))
    })
  }

  function toggleApprove(review: Review) {
    const updated = { ...review, approved: !review.approved }
    startTransition(async () => {
      await saveReview(updated)
      setReviews(reviews.map((r) => (r.id === review.id ? updated : r)))
    })
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-heading text-3xl font-bold text-text-primary mb-1">Reviews</h1>
          <p className="text-text-secondary text-sm">Manage customer testimonials shown on the site.</p>
        </div>
        <button
          onClick={openNew}
          className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Review
        </button>
      </div>

      <div className="space-y-4">
        {reviews.length === 0 && (
          <div className="glass rounded-2xl border border-border p-10 text-center text-text-secondary">
            No reviews yet.
          </div>
        )}
        {reviews.map((review) => (
          <div
            key={review.id}
            className="glass rounded-2xl border border-border p-5 flex items-start gap-4"
          >
            {/* Avatar */}
            {review.img ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={review.img}
                alt={review.name}
                className="w-12 h-12 rounded-full object-cover border-2 border-primary/30 shrink-0"
              />
            ) : (
              <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0 text-primary font-bold text-lg">
                {review.name.charAt(0)}
              </div>
            )}

            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-heading font-bold text-text-primary">{review.name}</span>
                <span className="text-xs text-text-secondary">{review.title}</span>
                <div className="flex gap-0.5 ml-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3 h-3 ${i < review.rating ? "fill-primary text-primary" : "text-border"}`}
                    />
                  ))}
                </div>
              </div>
              <p className="text-text-secondary text-sm italic line-clamp-2">"{review.quote}"</p>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => toggleApprove(review)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                  review.approved
                    ? "bg-teal-400/10 text-teal-400 hover:bg-teal-400/20"
                    : "bg-amber-400/10 text-amber-400 hover:bg-amber-400/20"
                }`}
              >
                {review.approved ? "Live" : "Hidden"}
              </button>
              <button
                onClick={() => openEdit(review)}
                className="p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-primary/10 transition-colors"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(review.id)}
                disabled={isPending}
                className="p-2 rounded-lg text-text-secondary hover:text-red-400 hover:bg-red-400/10 transition-colors"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="glass rounded-2xl border border-border w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading font-bold text-text-primary text-lg">
                {editing.id ? "Edit Review" : "New Review"}
              </h2>
              <button onClick={close} className="p-1 rounded-lg text-text-secondary hover:text-text-primary">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <Field label="Quote">
                <textarea
                  value={editing.quote}
                  onChange={(e) => setEditing({ ...editing, quote: e.target.value })}
                  className="input resize-none"
                  rows={3}
                  placeholder="What did the customer say?"
                />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Name">
                  <input
                    value={editing.name}
                    onChange={(e) => setEditing({ ...editing, name: e.target.value })}
                    className="input"
                    placeholder="James L."
                  />
                </Field>
                <Field label="Title / Role">
                  <input
                    value={editing.title}
                    onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                    className="input"
                    placeholder="CEO • Completed Ironman"
                  />
                </Field>
              </div>
              <Field label="Photo URL (optional)">
                <input
                  value={editing.img}
                  onChange={(e) => setEditing({ ...editing, img: e.target.value })}
                  className="input"
                  placeholder="https://..."
                />
              </Field>
              <Field label="Rating">
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <button
                      key={n}
                      onClick={() => setEditing({ ...editing, rating: n })}
                      className="p-1"
                    >
                      <Star
                        className={`w-6 h-6 transition-colors ${
                          n <= editing.rating ? "fill-primary text-primary" : "text-border"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </Field>
              <label className="flex items-center gap-3 cursor-pointer">
                <div
                  onClick={() => setEditing({ ...editing, approved: !editing.approved })}
                  className={`w-10 h-5 rounded-full transition-colors ${editing.approved ? "bg-primary" : "bg-border"} relative`}
                >
                  <span
                    className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${
                      editing.approved ? "left-5" : "left-0.5"
                    }`}
                  />
                </div>
                <span className="text-sm font-medium text-text-primary">Show on site</span>
              </label>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={close}
                className="px-4 py-2 rounded-xl text-sm font-medium text-text-secondary hover:text-text-primary transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={isPending || !editing.name || !editing.quote}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                <Check className="w-4 h-4" /> Save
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
      <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5">
        {label}
      </label>
      {children}
    </div>
  )
}
