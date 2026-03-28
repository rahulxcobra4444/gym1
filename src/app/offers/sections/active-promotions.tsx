"use client"

import { motion } from "framer-motion"
import { Tag, Calendar } from "lucide-react"
import type { Offer } from "@/app/admin/actions"

export function ActivePromotions({ offers }: { offers: Offer[] }) {
  if (offers.length === 0) return null

  return (
    <section className="py-16 bg-card/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-r from-primary/3 via-transparent to-teal-accent/3 pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-col items-center text-center mb-10"
        >
          <p className="text-primary tracking-[4px] uppercase font-semibold text-xs mb-3">
            Live Promotions
          </p>
          <h2 className="font-heading font-black text-3xl md:text-4xl text-text-primary tracking-tight">
            Current Offers
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 max-w-5xl mx-auto">
          {offers.map((offer, i) => (
            <motion.div
              key={offer.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.55 }}
              className="glass rounded-2xl border border-border p-6 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 hover:shadow-[0_8px_30px_rgba(245,158,11,0.08)]"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="w-9 h-9 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Tag className="w-4 h-4 text-primary" />
                </div>
                {offer.badge && (
                  <span className="px-2.5 py-1 rounded-full text-xs font-bold bg-primary text-primary-foreground">
                    {offer.badge}
                  </span>
                )}
              </div>

              <h3 className="font-heading font-bold text-text-primary text-lg mb-2">
                {offer.title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed mb-4">
                {offer.description}
              </p>

              {offer.expiresAt && (
                <div className="flex items-center gap-1.5 text-xs text-text-secondary">
                  <Calendar className="w-3.5 h-3.5 text-primary" />
                  Expires {new Date(offer.expiresAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                  })}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
