"use client"

import { useState, useTransition } from "react"
import { Plus, Pencil, Trash2, X, Check } from "lucide-react"
import { saveOffer, deleteOffer, type Offer } from "../actions"

const empty: Offer = {
  id: "",
  title: "",
  description: "",
  badge: "",
  expiresAt: null,
  active: true,
}

export function OffersClient({ initial }: { initial: Offer[] }) {
  const [offers, setOffers] = useState(initial)
  const [editing, setEditing] = useState<Offer | null>(null)
  const [isPending, startTransition] = useTransition()

  function openNew() {
    setEditing({ ...empty })
  }

  function openEdit(offer: Offer) {
    setEditing({ ...offer })
  }

  function close() {
    setEditing(null)
  }

  function handleSave() {
    if (!editing) return
    startTransition(async () => {
      await saveOffer(editing)
      const updated = editing.id
        ? offers.map((o) => (o.id === editing.id ? editing : o))
        : [...offers, { ...editing, id: Date.now().toString() }]
      setOffers(updated)
      setEditing(null)
    })
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      await deleteOffer(id)
      setOffers(offers.filter((o) => o.id !== id))
    })
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-heading text-3xl font-bold text-text-primary mb-1">Offers</h1>
          <p className="text-text-secondary text-sm">Create and manage promotional offers shown on the site.</p>
        </div>
        <button
          onClick={openNew}
          className="flex items-center gap-2 px-4 py-2.5 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:bg-primary/90 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Offer
        </button>
      </div>

      <div className="space-y-4">
        {offers.length === 0 && (
          <div className="glass rounded-2xl border border-border p-10 text-center text-text-secondary">
            No offers yet. Click "Add Offer" to create one.
          </div>
        )}
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="glass rounded-2xl border border-border p-5 flex items-start justify-between gap-4"
          >
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <span className="font-heading font-bold text-text-primary">{offer.title}</span>
                {offer.badge && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-primary/10 text-primary">
                    {offer.badge}
                  </span>
                )}
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-semibold ml-auto ${
                    offer.active ? "bg-teal-400/10 text-teal-400" : "bg-border text-text-secondary"
                  }`}
                >
                  {offer.active ? "Active" : "Inactive"}
                </span>
              </div>
              <p className="text-text-secondary text-sm">{offer.description}</p>
              {offer.expiresAt && (
                <p className="text-xs text-text-secondary mt-1">Expires: {offer.expiresAt}</p>
              )}
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                onClick={() => openEdit(offer)}
                className="p-2 rounded-lg text-text-secondary hover:text-primary hover:bg-primary/10 transition-colors"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(offer.id)}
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
          <div className="glass rounded-2xl border border-border w-full max-w-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading font-bold text-text-primary text-lg">
                {editing.id ? "Edit Offer" : "New Offer"}
              </h2>
              <button onClick={close} className="p-1 rounded-lg text-text-secondary hover:text-text-primary">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <Field label="Title">
                <input
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="input"
                  placeholder="Summer Kickoff"
                />
              </Field>
              <Field label="Description">
                <textarea
                  value={editing.description}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                  className="input resize-none"
                  rows={3}
                  placeholder="Get 3 months for the price of 2..."
                />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Badge (optional)">
                  <input
                    value={editing.badge}
                    onChange={(e) => setEditing({ ...editing, badge: e.target.value })}
                    className="input"
                    placeholder="Limited Time"
                  />
                </Field>
                <Field label="Expires (optional)">
                  <input
                    type="date"
                    value={editing.expiresAt ?? ""}
                    onChange={(e) => setEditing({ ...editing, expiresAt: e.target.value || null })}
                    className="input"
                  />
                </Field>
              </div>
              <label className="flex items-center gap-3 cursor-pointer">
                <div
                  onClick={() => setEditing({ ...editing, active: !editing.active })}
                  className={`w-10 h-5 rounded-full transition-colors ${editing.active ? "bg-primary" : "bg-border"} relative`}
                >
                  <span
                    className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${
                      editing.active ? "left-5" : "left-0.5"
                    }`}
                  />
                </div>
                <span className="text-sm font-medium text-text-primary">Active</span>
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
                disabled={isPending || !editing.title}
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
