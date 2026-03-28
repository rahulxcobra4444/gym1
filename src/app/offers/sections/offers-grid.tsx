"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Check, X, ArrowRight, Crown, Users, Zap, Building2 } from "lucide-react"

type Offer = {
  id: string
  badge: string
  badgeColor: string
  icon: React.ReactNode
  title: string
  tagline: string
  originalPrice: number | null
  discountedPrice: number
  period: string
  savingsLabel: string | null
  features: string[]
  highlight: boolean
}

const offers: Offer[] = [
  {
    id: "founders",
    badge: "Limited — 50 Spots",
    badgeColor: "bg-primary text-slate-900",
    icon: <Crown className="w-6 h-6" />,
    title: "Founders Rate",
    tagline: "Lock in a lifetime discount, reserved for AETHER's original fifty.",
    originalPrice: 499,
    discountedPrice: 349,
    period: "/mo forever",
    savingsLabel: "Save $1,800 / year",
    features: [
      "Locked-in rate — never increases",
      "Full Signature membership access",
      "Founders-only lounge & events",
      "Priority booking for all classes",
      "Commemorative member plaque",
    ],
    highlight: true,
  },
  {
    id: "couples",
    badge: "Best Value",
    badgeColor: "bg-teal-accent text-slate-900",
    icon: <Users className="w-6 h-6" />,
    title: "Couple's Sanctuary",
    tagline: "Train together, transform together — 20% off for both partners.",
    originalPrice: 998,
    discountedPrice: 798,
    period: "/mo combined",
    savingsLabel: "Save $2,400 / year",
    features: [
      "20% off for both members",
      "Shared recovery session / month",
      "Couples performance assessment",
      "Flexible scheduling",
      "Dual locker assignment",
    ],
    highlight: false,
  },
  {
    id: "bundle",
    badge: "New",
    badgeColor: "bg-violet-500 text-white",
    icon: <Zap className="w-6 h-6" />,
    title: "Peak Performance Bundle",
    tagline: "3 months of Signature access fused with our full Recovery Protocol.",
    originalPrice: 1800,
    discountedPrice: 1299,
    period: "for 3 months",
    savingsLabel: "Save $501 upfront",
    features: [
      "3-month Signature membership",
      "Unlimited Recovery Protocol sessions",
      "Monthly VO2 Max & lactate testing",
      "Bespoke nutrition plan",
      "1-on-1 onboarding with a coach",
    ],
    highlight: false,
  },
  {
    id: "corporate",
    badge: "Executive",
    badgeColor: "bg-slate-600 text-white",
    icon: <Building2 className="w-6 h-6" />,
    title: "Corporate Wellness",
    tagline: "Exclusive rates and dedicated services for executive teams of 5+.",
    originalPrice: null,
    discountedPrice: 249,
    period: "/mo per member",
    savingsLabel: "Teams of 5+ only",
    features: [
      "Up to 30% off standard rates",
      "Dedicated corporate liaison",
      "Monthly team performance reports",
      "Private facility booking (2×/mo)",
      "Branded wellness program",
    ],
    highlight: false,
  },
]

export function OffersGrid() {
  const [claimingId, setClaimingId] = useState<string | null>(null)

  return (
    <section id="offers" className="py-28 bg-background relative overflow-hidden">
      {/* Subtle ambient */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-primary/4 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-teal-accent/4 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center text-center mb-20"
        >
          <p className="text-primary tracking-[4px] uppercase font-semibold text-xs mb-4">Current Promotions</p>
          <h2 className="font-heading font-black text-4xl md:text-6xl text-text-primary tracking-tight md:tracking-[-2px] mb-5">
            Choose Your Advantage
          </h2>
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent" />
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
          {offers.map((offer, i) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              whileHover={{ y: -8, transition: { duration: 0.25 } }}
              className={`relative flex flex-col rounded-3xl border p-7 group cursor-pointer transition-shadow duration-300 ${
                offer.highlight
                  ? "border-primary bg-card/90 shadow-[0_0_50px_rgba(245,158,11,0.12)]  hover:shadow-[0_8px_60px_rgba(245,158,11,0.25)]"
                  : "border-border glass hover:border-primary/40 hover:shadow-[0_8px_40px_rgba(245,158,11,0.10)]"
              }`}
            >
              {/* Badge */}
              <span className={`absolute -top-3 left-6 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${offer.badgeColor}`}>
                {offer.badge}
              </span>

              {/* Icon */}
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 mt-2 transition-colors duration-300 ${
                offer.highlight
                  ? "bg-primary/20 text-primary group-hover:bg-primary/30"
                  : "bg-primary/10 text-primary group-hover:bg-primary/20"
              }`}>
                {offer.icon}
              </div>

              {/* Title + tagline */}
              <h3 className="font-heading font-black text-xl text-text-primary mb-2 tracking-tight">
                {offer.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed mb-5 flex-none">
                {offer.tagline}
              </p>

              {/* Pricing */}
              <div className="mb-5">
                {offer.originalPrice && (
                  <span className="text-sm text-text-secondary line-through mr-2">
                    ${offer.originalPrice}
                  </span>
                )}
                <span className="font-heading font-black text-3xl text-primary tracking-tight">
                  ${offer.discountedPrice}
                </span>
                <span className="text-text-secondary text-sm ml-1">{offer.period}</span>
                {offer.savingsLabel && (
                  <div className="mt-1.5 inline-flex items-center gap-1 bg-teal-accent/10 text-teal-accent text-xs font-semibold px-2.5 py-1 rounded-full">
                    {offer.savingsLabel}
                  </div>
                )}
              </div>

              {/* Features */}
              <ul className="space-y-2.5 mb-7 flex-1">
                {offer.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2.5 text-sm text-text-secondary">
                    <Check className="w-4 h-4 shrink-0 text-teal-accent mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <button
                onClick={() => setClaimingId(offer.id)}
                className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-sm transition-all duration-300 group-hover:gap-3 ${
                  offer.highlight
                    ? "bg-primary text-slate-900 hover:shadow-[0_4px_20px_rgba(245,158,11,0.45)]"
                    : "border border-primary/30 text-primary hover:bg-primary hover:text-slate-900 hover:border-primary hover:shadow-[0_4px_20px_rgba(245,158,11,0.3)]"
                }`}
              >
                Claim This Offer
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Claim Modal */}
      <AnimatePresence>
        {claimingId && (
          <ClaimModal
            offer={offers.find((o) => o.id === claimingId)!}
            onClose={() => setClaimingId(null)}
          />
        )}
      </AnimatePresence>
    </section>
  )
}

function ClaimModal({ offer, onClose }: { offer: Offer; onClose: () => void }) {
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: "", email: "", phone: "" })

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.25 }}
        className="glass rounded-3xl border border-border w-full max-w-md p-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-1.5 rounded-lg text-text-secondary hover:text-text-primary hover:bg-border/50 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-6"
          >
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-5">
              <Check className="w-8 h-8 text-primary" />
            </div>
            <h3 className="font-heading font-black text-2xl text-text-primary mb-2">You're on the list</h3>
            <p className="text-text-secondary text-sm leading-relaxed">
              Our membership team will contact you within 24 hours to confirm your <span className="text-primary font-semibold">{offer.title}</span> offer.
            </p>
          </motion.div>
        ) : (
          <>
            <div className="mb-6">
              <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3 ${offer.badgeColor}`}>
                {offer.badge}
              </span>
              <h3 className="font-heading font-black text-2xl text-text-primary mb-1">{offer.title}</h3>
              <p className="text-text-secondary text-sm">{offer.tagline}</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5">Full Name</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="input"
                  placeholder="James L."
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5">Email Address</label>
                <input
                  required
                  type="email"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="input"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-text-secondary uppercase tracking-wider mb-1.5">Phone (optional)</label>
                <input
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  className="input"
                  placeholder="+1 (555) 000-0000"
                />
              </div>
              <button
                type="submit"
                className="w-full py-4 bg-primary text-slate-900 font-bold rounded-2xl hover:shadow-[0_4px_25px_rgba(245,158,11,0.45)] hover:scale-[1.02] transition-all duration-300 mt-2"
              >
                Apply for This Offer
              </button>
              <p className="text-center text-xs text-text-secondary">
                No commitment required. We'll be in touch within 24 hours.
              </p>
            </form>
          </>
        )}
      </motion.div>
    </motion.div>
  )
}
