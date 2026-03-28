"use client"

import { useState, useTransition } from "react"
import { Plus, Pencil, Trash2, X, Check, Crown, Users, Zap, Building2, Sparkles } from "lucide-react"
import { saveOffer, deleteOffer, type Offer } from "../actions"
import { useToast } from "@/hooks/use-toast"
import { ToastList } from "@/components/toast-list"

const empty: Offer = {
  id: "",
  title: "",
  description: "",
  badge: "",
  expiresAt: null,
  active: true,
}

type Template = { icon: React.ReactNode; title: string; description: string; badge: string }

const TEMPLATES: Template[] = [
  {
    icon: <Crown className="w-5 h-5" />,
    title: "Founders Rate",
    description: "Lock in a lifetime discount, reserved for AETHER's original fifty. Full Signature access, founders-only lounge & events, priority booking for all classes.",
    badge: "Limited — 50 Spots",
  },
  {
    icon: <Users className="w-5 h-5" />,
    title: "Couple's Sanctuary",
    description: "Train together, transform together — 20% off for both partners. Includes shared recovery session, couples performance assessment, and dual locker assignment.",
    badge: "Best Value",
  },
  {
    icon: <Zap className="w-5 h-5" />,
    title: "Peak Performance Bundle",
    description: "3 months of Signature access fused with our full Recovery Protocol. Includes VO2 Max testing, bespoke nutrition plan, and 1-on-1 onboarding with a coach.",
    badge: "New",
  },
  {
    icon: <Building2 className="w-5 h-5" />,
    title: "Corporate Wellness",
    description: "Exclusive rates and dedicated services for executive teams of 5+. Up to 30% off standard rates with a dedicated corporate liaison and monthly performance reports.",
    badge: "Executive",
  },
]

export function DashboardOffersClient({ initial }: { initial: Offer[] }) {
  const [offers, setOffers] = useState(initial)
  const [editing, setEditing] = useState<Offer | null>(null)
  const [isPending, startTransition] = useTransition()
  const { toasts, toast, dismiss } = useToast()

  function openNew() { setEditing({ ...empty }) }
  function openEdit(o: Offer) { setEditing({ ...o }) }
  function close() { setEditing(null) }

  function handleSave() {
    if (!editing) return
    startTransition(async () => {
      try {
        await saveOffer(editing)
        const isNew = !editing.id
        const saved = isNew ? { ...editing, id: Date.now().toString() } : editing
        setOffers(isNew ? [...offers, saved] : offers.map((o) => (o.id === editing.id ? saved : o)))
        toast(isNew ? "Offer created — live on /offers" : "Offer updated — live on /offers")
        setEditing(null)
      } catch {
        toast("Failed to save offer", "error")
      }
    })
  }

  function handleDelete(id: string) {
    startTransition(async () => {
      try {
        await deleteOffer(id)
        setOffers(offers.filter((o) => o.id !== id))
        toast("Offer deleted")
      } catch {
        toast("Failed to delete offer", "error")
      }
    })
  }

  return (
    <div>
      <ToastList toasts={toasts} dismiss={dismiss} />

      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="font-heading text-3xl font-bold text-white mb-1">Offers</h1>
          <p className="text-slate-400 text-sm">
            Active offers appear in the "Current Promotions" banner on the public{" "}
            <a href="/offers" target="_blank" className="text-[#F59E0B] underline">/offers</a> page.
          </p>
        </div>
        <button
          onClick={openNew}
          className="flex items-center gap-2 px-4 py-2.5 bg-[#F59E0B] text-slate-900 rounded-xl font-semibold text-sm hover:bg-[#F59E0B]/90 transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Offer
        </button>
      </div>

      {/* List */}
      <div className="space-y-3">
        {offers.length === 0 && (
          <div className="bg-[#1E2937]/60 rounded-2xl border border-white/5 p-10 text-center text-slate-500">
            No offers yet. Click "Add Offer" to create one.
          </div>
        )}
        {offers.map((offer) => (
          <div
            key={offer.id}
            className="bg-[#1E2937]/60 rounded-2xl border border-white/5 p-5 flex items-start justify-between gap-4 hover:border-white/10 transition-colors"
          >
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className="font-heading font-bold text-white">{offer.title}</span>
                {offer.badge && (
                  <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-[#F59E0B]/10 text-[#F59E0B]">
                    {offer.badge}
                  </span>
                )}
                <span
                  className={`px-2 py-0.5 rounded-full text-xs font-semibold ml-auto ${
                    offer.active
                      ? "bg-teal-400/10 text-teal-400"
                      : "bg-slate-700 text-slate-400"
                  }`}
                >
                  {offer.active ? "Live" : "Inactive"}
                </span>
              </div>
              <p className="text-slate-400 text-sm">{offer.description}</p>
              {offer.expiresAt && (
                <p className="text-xs text-slate-500 mt-1">Expires: {offer.expiresAt}</p>
              )}
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                onClick={() => openEdit(offer)}
                className="p-2 rounded-lg text-slate-400 hover:text-[#F59E0B] hover:bg-[#F59E0B]/10 transition-colors"
              >
                <Pencil className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleDelete(offer.id)}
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
                {editing.id ? "Edit Offer" : "New Offer"}
              </h2>
              <button onClick={close} className="p-1.5 rounded-lg text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Templates — only shown for new offers */}
            {!editing.id && (
              <div className="mb-6">
                <p className="flex items-center gap-1.5 text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" /> Start from a template
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {TEMPLATES.map((t) => (
                    <button
                      key={t.title}
                      type="button"
                      onClick={() => setEditing({ ...editing, title: t.title, description: t.description, badge: t.badge })}
                      className={`flex items-center gap-2.5 p-3 rounded-xl border text-left transition-all duration-200 group ${
                        editing.title === t.title
                          ? "border-[#F59E0B]/60 bg-[#F59E0B]/10 text-[#F59E0B]"
                          : "border-white/8 bg-white/3 text-slate-400 hover:border-white/15 hover:text-slate-200"
                      }`}
                    >
                      <span className={`shrink-0 ${editing.title === t.title ? "text-[#F59E0B]" : "text-slate-500 group-hover:text-slate-300"}`}>
                        {t.icon}
                      </span>
                      <span className="text-xs font-semibold leading-tight">{t.title}</span>
                    </button>
                  ))}
                </div>
                <div className="mt-3 h-px bg-white/5" />
              </div>
            )}

            <div className="space-y-4">
              <Field label="Title">
                <input
                  value={editing.title}
                  onChange={(e) => setEditing({ ...editing, title: e.target.value })}
                  className="dash-input"
                  placeholder="Summer Kickoff"
                />
              </Field>
              <Field label="Description">
                <textarea
                  value={editing.description}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                  className="dash-input resize-none"
                  rows={3}
                  placeholder="Get 3 months for the price of 2..."
                />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Badge">
                  <input
                    value={editing.badge}
                    onChange={(e) => setEditing({ ...editing, badge: e.target.value })}
                    className="dash-input"
                    placeholder="Limited Time"
                  />
                </Field>
                <Field label="Expires">
                  <input
                    type="date"
                    value={editing.expiresAt ?? ""}
                    onChange={(e) =>
                      setEditing({ ...editing, expiresAt: e.target.value || null })
                    }
                    className="dash-input"
                  />
                </Field>
              </div>
              <label className="flex items-center gap-3 cursor-pointer select-none">
                <div
                  onClick={() => setEditing({ ...editing, active: !editing.active })}
                  className={`w-10 h-5 rounded-full transition-colors relative ${
                    editing.active ? "bg-[#F59E0B]" : "bg-slate-700"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${
                      editing.active ? "left-5" : "left-0.5"
                    }`}
                  />
                </div>
                <span className="text-sm font-medium text-slate-300">Active (show on site)</span>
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
                disabled={isPending || !editing.title}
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
