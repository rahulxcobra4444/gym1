"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Plus, Minus } from "lucide-react"

const faqs = [
  {
    q: "Can I combine multiple offers?",
    a: "Offers cannot be stacked. However, if you're eligible for more than one promotion, our advisors will help you identify which one delivers the greatest long-term value for your goals.",
  },
  {
    q: "How long are these offers available?",
    a: "All promotions are strictly limited. Founders Rate spots, for example, cap at 50 members with no exceptions. We recommend applying immediately to avoid missing out — offers can expire without prior notice.",
  },
  {
    q: "Is there a minimum commitment period?",
    a: "Most offers require a minimum 3-month commitment. The Corporate Wellness plan operates on annual contracts for teams. All terms are discussed transparently during your personal consultation.",
  },
  {
    q: "What happens after I apply?",
    a: "You'll hear from an AETHER membership advisor within 24 hours. They'll confirm your eligibility, answer any questions, and schedule a complimentary private tour of the facility.",
  },
  {
    q: "Are these rates locked in permanently?",
    a: "The Founders Rate is guaranteed for life — your price will never increase as long as you maintain an active membership. All other promotions apply for the stated period and then transition to standard rates.",
  },
  {
    q: "Can I upgrade my plan while on a promotional rate?",
    a: "Yes. You may upgrade at any time. In most cases, your savings are preserved at the upgraded tier, subject to availability. Our advisors will walk you through the options during your consultation.",
  },
]

export function OffersFaq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section className="py-28 bg-background relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-primary/4 rounded-full blur-[140px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center text-center mb-16"
        >
          <p className="text-primary tracking-[4px] uppercase font-semibold text-xs mb-4">Got Questions?</p>
          <h2 className="font-heading font-black text-4xl md:text-5xl text-text-primary tracking-tight md:tracking-[-2px]">
            Frequently Asked
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.06, duration: 0.5 }}
              className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                open === i ? "border-primary/40 bg-card/70" : "border-border glass hover:border-primary/20"
              }`}
            >
              <button
                onClick={() => setOpen(open === i ? null : i)}
                className="w-full flex items-center justify-between px-7 py-5 text-left group"
              >
                <span className={`font-heading font-bold text-base md:text-lg transition-colors ${open === i ? "text-text-primary" : "text-text-secondary group-hover:text-text-primary"}`}>
                  {faq.q}
                </span>
                <span className={`shrink-0 ml-4 w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                  open === i ? "bg-primary text-slate-900" : "bg-border text-text-secondary group-hover:bg-primary/10 group-hover:text-primary"
                }`}>
                  {open === i ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                  >
                    <p className="px-7 pb-6 text-text-secondary text-sm md:text-base leading-relaxed">
                      {faq.a}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
