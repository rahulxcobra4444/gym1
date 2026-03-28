"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Check } from "lucide-react"

const plans = [
  {
    name: "Starter",
    description: "Access to training zones and basic group classes.",
    monthly: 299,
    annual: 249,
    features: [
      "Access to main facility",
      "2 Group classes / week",
      "Locker room access",
      "Basic towel service",
    ],
  },
  {
    name: "Signature",
    description: "Full access to facility, recovery lounge, and unlimited classes.",
    monthly: 499,
    annual: 399,
    popular: true,
    features: [
      "Unlimited group classes",
      "Recovery Lounge access",
      "1x Personal Training / month",
      "Infrared Sauna access",
      "Nutrition consultation",
    ],
  },
  {
    name: "Legacy",
    description: "The ultimate AETHER experience. VIP treatment and guaranteed access.",
    monthly: 899,
    annual: 749,
    features: [
      "Dedicated personal locker",
      "Unlimited Personal Training",
      "Priority class booking",
      "Full Recovery Protocol",
      "Monthly VO2 Max testing",
    ],
  },
]

export function Memberships() {
  const [isAnnual, setIsAnnual] = useState(false)

  return (
    <section id="membership" className="py-24 bg-card/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-12">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-primary mb-6 tracking-tight">
            Choose Your Path
          </h2>
          <div className="flex items-center gap-4 bg-card glass border border-border p-1.5 rounded-full mb-8">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                !isAnnual ? "bg-primary text-primary-foreground shadow-md" : "text-text-secondary hover:text-text-primary"
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-6 py-2 rounded-full text-sm font-semibold transition-all ${
                isAnnual ? "bg-primary text-primary-foreground shadow-md" : "text-text-secondary hover:text-text-primary"
              }`}
            >
              Annual <span className="ml-1 text-[10px] uppercase text-teal-accent">(Save 20%)</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className={`relative rounded-3xl p-8 flex flex-col border ${
                plan.popular 
                  ? "border-primary bg-card/80 shadow-[0_0_40px_rgba(245,158,11,0.15)] z-10 py-12" 
                  : "border-border glass"
              }`}
            >
              {plan.popular && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-primary text-primary-foreground px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest shadow-lg">
                  Most Popular
                </div>
              )}

              <h3 className="font-heading text-2xl font-bold text-text-primary mb-2 mt-4">
                {plan.name}
              </h3>
              <p className="text-text-secondary text-sm mb-6 min-h-[40px]">
                {plan.description}
              </p>

              <div className="mb-8 flex items-end gap-1">
                <span className="text-5xl font-heading font-black text-text-primary tracking-tighter">
                  ${isAnnual ? plan.annual : plan.monthly}
                </span>
                <span className="text-text-secondary font-medium mb-1">/mo</span>
              </div>

              <div className="space-y-4 mb-8 flex-1">
                {plan.features.map((feature, j) => (
                  <div key={j} className="flex items-start gap-3">
                    <Check className="w-5 h-5 shrink-0 text-teal-accent" />
                    <span className="text-text-secondary text-sm">{feature}</span>
                  </div>
                ))}
              </div>

              <button
                className={`w-full py-4 rounded-full font-bold transition-all duration-300 transform hover:scale-105 ${
                  plan.popular 
                    ? "bg-primary text-primary-foreground shadow-[0_4px_20px_rgba(245,158,11,0.4)]" 
                    : "glass text-text-primary border border-primary/20 hover:border-primary hover:bg-primary/10"
                }`}
              >
                Select Plan
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
