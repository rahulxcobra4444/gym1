"use client"

import { useState, useTransition } from "react"
import { Pencil, X, Check, Plus, Trash2 } from "lucide-react"
import { savePlan, type Plan } from "../actions"

export function PricingClient({ initial }: { initial: Plan[] }) {
  const [plans, setPlans] = useState(initial)
  const [editing, setEditing] = useState<Plan | null>(null)
  const [isPending, startTransition] = useTransition()
  const [newFeature, setNewFeature] = useState("")

  function openEdit(plan: Plan) {
    setEditing({ ...plan, features: [...plan.features] })
    setNewFeature("")
  }

  function close() {
    setEditing(null)
  }

  function handleSave() {
    if (!editing) return
    startTransition(async () => {
      await savePlan(editing)
      setPlans(plans.map((p) => (p.id === editing.id ? editing : p)))
      setEditing(null)
    })
  }

  function addFeature() {
    if (!editing || !newFeature.trim()) return
    setEditing({ ...editing, features: [...editing.features, newFeature.trim()] })
    setNewFeature("")
  }

  function removeFeature(idx: number) {
    if (!editing) return
    setEditing({ ...editing, features: editing.features.filter((_, i) => i !== idx) })
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-text-primary mb-1">Pricing</h1>
        <p className="text-text-secondary text-sm">Update membership plan prices and features.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div
            key={plan.id}
            className={`glass rounded-2xl border p-6 flex flex-col ${
              plan.popular ? "border-primary shadow-[0_0_30px_rgba(245,158,11,0.1)]" : "border-border"
            }`}
          >
            {plan.popular && (
              <span className="self-start mb-3 px-3 py-0.5 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest rounded-full">
                Most Popular
              </span>
            )}
            <h3 className="font-heading text-xl font-bold text-text-primary mb-1">{plan.name}</h3>
            <p className="text-text-secondary text-sm mb-4">{plan.description}</p>
            <div className="flex items-end gap-1 mb-4">
              <span className="text-4xl font-heading font-black text-text-primary">₹{plan.monthly}</span>
              <span className="text-text-secondary text-sm mb-1">/mo</span>
              <span className="text-text-secondary text-xs mb-1 ml-2">(₹{plan.annual}/mo annual)</span>
            </div>
            <ul className="space-y-1.5 flex-1 mb-5">
              {plan.features.map((f, i) => (
                <li key={i} className="text-sm text-text-secondary flex items-start gap-2">
                  <span className="text-teal-accent mt-0.5">✓</span> {f}
                </li>
              ))}
            </ul>
            <button
              onClick={() => openEdit(plan)}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-primary/30 text-primary text-sm font-semibold hover:bg-primary/10 transition-colors"
            >
              <Pencil className="w-4 h-4" /> Edit Plan
            </button>
          </div>
        ))}
      </div>

      {/* Edit Modal */}
      {editing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="glass rounded-2xl border border-border w-full max-w-lg p-6 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-6">
              <h2 className="font-heading font-bold text-text-primary text-lg">Edit {editing.name}</h2>
              <button onClick={close} className="p-1 rounded-lg text-text-secondary hover:text-text-primary">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4">
              <Field label="Description">
                <textarea
                  value={editing.description}
                  onChange={(e) => setEditing({ ...editing, description: e.target.value })}
                  className="input resize-none"
                  rows={2}
                />
              </Field>

              <div className="grid grid-cols-2 gap-4">
                <Field label="Monthly Price ($)">
                  <input
                    type="number"
                    value={editing.monthly}
                    onChange={(e) => setEditing({ ...editing, monthly: Number(e.target.value) })}
                    className="input"
                    min={0}
                  />
                </Field>
                <Field label="Annual Price ($)">
                  <input
                    type="number"
                    value={editing.annual}
                    onChange={(e) => setEditing({ ...editing, annual: Number(e.target.value) })}
                    className="input"
                    min={0}
                  />
                </Field>
              </div>

              <Field label="Features">
                <div className="space-y-2 mb-2">
                  {editing.features.map((f, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <span className="flex-1 text-sm text-text-primary bg-background border border-border rounded-lg px-3 py-2">
                        {f}
                      </span>
                      <button
                        onClick={() => removeFeature(i)}
                        className="p-1.5 text-text-secondary hover:text-red-400 transition-colors"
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
                    onKeyDown={(e) => e.key === "Enter" && addFeature()}
                    className="input flex-1 text-sm"
                    placeholder="Add a feature..."
                  />
                  <button
                    onClick={addFeature}
                    className="p-2 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </Field>

              <label className="flex items-center gap-3 cursor-pointer">
                <div
                  onClick={() => setEditing({ ...editing, popular: !editing.popular })}
                  className={`w-10 h-5 rounded-full transition-colors ${editing.popular ? "bg-primary" : "bg-border"} relative`}
                >
                  <span
                    className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${
                      editing.popular ? "left-5" : "left-0.5"
                    }`}
                  />
                </div>
                <span className="text-sm font-medium text-text-primary">Mark as Most Popular</span>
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
                disabled={isPending}
                className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground rounded-xl font-semibold text-sm hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                <Check className="w-4 h-4" /> Save Changes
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
