"use client"

import { useState, useTransition } from "react"
import { Pencil, X, Check, Plus, Trash2 } from "lucide-react"
import { savePlan, type Plan } from "../actions"
import { useToast } from "@/hooks/use-toast"
import { ToastList } from "@/components/toast-list"

export function DashboardPricingClient({ initial }: { initial: Plan[] }) {
  const [plans, setPlans] = useState(initial)
  const [editing, setEditing] = useState<Plan | null>(null)
  const [newFeature, setNewFeature] = useState("")
  const [isPending, startTransition] = useTransition()
  const { toasts, toast, dismiss } = useToast()

  function openEdit(plan: Plan) {
    setEditing({ ...plan, features: [...plan.features] })
    setNewFeature("")
  }

  function addFeature() {
    if (!editing || !newFeature.trim()) return
    setEditing({ ...editing, features: [...editing.features, newFeature.trim()] })
    setNewFeature("")
  }

  function removeFeature(i: number) {
    if (!editing) return
    setEditing({ ...editing, features: editing.features.filter((_, idx) => idx !== i) })
  }

  function handleSave() {
    if (!editing) return
    startTransition(async () => {
      try {
        await savePlan(editing)
        setPlans(plans.map((p) => (p.id === editing.id ? editing : p)))
        toast("Plan updated — live on /membership")
        setEditing(null)
      } catch {
        toast("Failed to update plan", "error")
      }
    })
  }

  return (
    <div>
      <ToastList toasts={toasts} dismiss={dismiss} />

      <div className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-white mb-1">Pricing</h1>
        <p className="text-slate-400 text-sm">
          Edit plan prices and features. Changes reflect on the homepage membership section instantly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`bg-[#1E2937]/60 rounded-2xl border p-6 flex flex-col ${
              plan.popular ? "border-[#F59E0B]/40" : "border-white/5"
            }`}
          >
            {plan.popular && (
              <span className="self-start mb-3 px-3 py-0.5 bg-[#F59E0B] text-slate-900 text-xs font-bold uppercase tracking-widest rounded-full">
                Most Popular
              </span>
            )}
            <h3 className="font-heading text-xl font-bold text-white mb-1">{plan.name}</h3>
            <p className="text-slate-400 text-sm mb-4">{plan.description}</p>
            <div className="flex items-end gap-1 mb-4">
              <span className="text-4xl font-heading font-black text-white">₹{plan.monthly}</span>
              <span className="text-slate-400 text-sm mb-1">/mo</span>
              <span className="text-slate-500 text-xs mb-1 ml-1">(₹{plan.annual} annual)</span>
            </div>
            <ul className="space-y-1.5 flex-1 mb-5">
              {plan.features.map((f, i) => (
                <li key={i} className="text-sm text-slate-400 flex items-start gap-2">
                  <span className="text-teal-400 mt-0.5">✓</span> {f}
                </li>
              ))}
            </ul>
            <button
              onClick={() => openEdit(plan)}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-[#F59E0B]/20 text-[#F59E0B] text-sm font-semibold hover:bg-[#F59E0B]/10 transition-colors"
            >
              <Pencil className="w-4 h-4" /> Edit Plan
            </button>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {editing && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
          onClick={() => setEditing(null)}
        >
          <div
            className="bg-[#1E2937] border border-white/10 rounded-3xl w-full max-w-lg p-7 shadow-2xl max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading font-bold text-white text-lg">Edit {editing.name}</h2>
              <button
                onClick={() => setEditing(null)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <Field label="Description">
                <textarea
                  value={editing.description}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                  className="dash-input resize-none"
                  rows={2}
                />
              </Field>
              <div className="grid grid-cols-2 gap-4">
                <Field label="Monthly (₹)">
                  <input
                    type="number"
                    value={editing.monthly}
                    onChange={(e) => setEditing({ ...editing, monthly: Number(e.target.value) })}
                    className="dash-input"
                    min={0}
                  />
                </Field>
                <Field label="Annual (₹)">
                  <input
                    type="number"
                    value={editing.annual}
                    onChange={(e) => setEditing({ ...editing, annual: Number(e.target.value) })}
                    className="dash-input"
                    min={0}
                  />
                </Field>
              </div>
              <Field label="Features">
                <div className="space-y-2 mb-2">
                  {editing.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="flex-1 text-sm text-slate-300 bg-[#0F172A] border border-white/10 rounded-lg px-3 py-2">
                        {f}
                      </span>
                      <button
                        onClick={() => removeFeature(i)}
                        className="p-1.5 text-slate-500 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    value={newFeature}
                    onChange={(e) => setNewFeature(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addFeature())}
                    className="dash-input flex-1 text-sm"
                    placeholder="Add feature…"
                  />
                  <button
                    onClick={addFeature}
                    className="p-2 bg-[#F59E0B]/10 text-[#F59E0B] rounded-lg hover:bg-[#F59E0B]/20 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </Field>
              <label className="flex items-center gap-3 cursor-pointer select-none">
                <div
                  onClick={() => setEditing({ ...editing, popular: !editing.popular })}
                  className={`w-10 h-5 rounded-full transition-colors relative ${
                    editing.popular ? "bg-[#F59E0B]" : "bg-slate-700"
                  }`}
                >
                  <span
                    className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${
                      editing.popular ? "left-5" : "left-0.5"
                    }`}
                  />
                </div>
                <span className="text-sm font-medium text-slate-300">Mark as Most Popular</span>
              </label>
            </div>

            <div className="flex justify-end gap-3 mt-6">
              <button
                onClick={() => setEditing(null)}
                className="px-4 py-2 rounded-xl text-sm text-slate-400 hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                disabled={isPending}
                className="flex items-center gap-2 px-4 py-2.5 bg-[#F59E0B] text-slate-900 rounded-xl font-semibold text-sm hover:bg-[#F59E0B]/90 transition-colors disabled:opacity-50"
              >
                <Check className="w-4 h-4" />
                {isPending ? "Saving…" : "Save Changes"}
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
