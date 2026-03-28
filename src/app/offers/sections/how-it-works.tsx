"use client"

import { motion } from "framer-motion"
import { MessageCircle, ClipboardCheck, Sparkles } from "lucide-react"

const steps = [
  {
    number: "01",
    icon: <MessageCircle className="w-7 h-7" />,
    title: "Apply in Seconds",
    description:
      'Click "Claim This Offer" on any promotion, fill in your details, and our team receives your application instantly.',
  },
  {
    number: "02",
    icon: <ClipboardCheck className="w-7 h-7" />,
    title: "Personal Consultation",
    description:
      "A dedicated AETHER membership advisor will reach out within 24 hours to walk you through the offer terms and schedule your tour.",
  },
  {
    number: "03",
    icon: <Sparkles className="w-7 h-7" />,
    title: "Begin Your Journey",
    description:
      "Your rate is locked in, your locker assigned, and your first session booked. Your transformation starts from day one.",
  },
]

export function HowItWorks() {
  return (
    <section className="py-28 bg-card/20 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2670&auto=format&fit=crop')] bg-cover bg-center opacity-[0.03]" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="flex flex-col items-center text-center mb-20"
        >
          <p className="text-primary tracking-[4px] uppercase font-semibold text-xs mb-4">Simple Process</p>
          <h2 className="font-heading font-black text-4xl md:text-5xl text-text-primary tracking-tight md:tracking-[-2px] mb-5">
            How to Redeem
          </h2>
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-primary to-transparent" />
        </motion.div>

        <div className="relative max-w-5xl mx-auto">
          {/* Connector line */}
          <div className="absolute top-14 left-[calc(16.67%+1rem)] right-[calc(16.67%+1rem)] h-px bg-gradient-to-r from-primary/30 via-primary/60 to-primary/30 hidden lg:block" />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ delay: i * 0.15, duration: 0.65 }}
                className="flex flex-col items-center text-center"
              >
                {/* Number + icon ring */}
                <div className="relative mb-8">
                  <div className="w-28 h-28 rounded-full border border-primary/20 flex items-center justify-center bg-card/50 backdrop-blur-sm">
                    <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      {step.icon}
                    </div>
                  </div>
                  <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-primary flex items-center justify-center text-slate-900 font-heading font-black text-xs">
                    {step.number.slice(1)}
                  </span>
                </div>

                <h3 className="font-heading font-black text-xl text-text-primary mb-3 tracking-tight">
                  {step.title}
                </h3>
                <p className="text-text-secondary text-sm leading-relaxed max-w-xs">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
