"use client"

import { motion } from "framer-motion"
import Link from "next/link"

export function OffersCta() {
  return (
    <section className="py-32 relative overflow-hidden bg-background">
      {/* Background image */}
      <div className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat bg-[url('https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=2675&auto=format&fit=crop')] opacity-[0.07]" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-0" />

      {/* Gold glow */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
        <div className="w-[600px] h-[300px] bg-primary/8 rounded-full blur-[100px]" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.85 }}
          className="max-w-4xl mx-auto text-center"
        >
          <p className="text-primary tracking-[4px] uppercase font-semibold text-xs mb-6">Don't Wait</p>

          <h2 className="font-heading font-black text-5xl md:text-7xl text-text-primary tracking-tight md:tracking-[-3px] mb-6 leading-[0.9]">
            Ready to secure
            <span className="text-gold-gradient block mt-2">your spot?</span>
          </h2>

          <p className="text-lg md:text-xl text-text-secondary leading-relaxed mb-14 max-w-2xl mx-auto">
            These offers are finite by design. Every day that passes is a day someone else claims your place among AETHER's founding members.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <Link
              href="#offers"
              className="w-full sm:w-auto px-12 py-5 bg-primary text-slate-900 font-bold rounded-full overflow-hidden transition-all duration-300 hover:scale-105 shadow-[0_0_30px_rgba(245,158,11,0.25)] hover:shadow-[0_0_55px_rgba(245,158,11,0.55)] text-lg"
            >
              Apply Now
            </Link>
            <Link
              href="tel:+12125550100"
              className="w-full sm:w-auto px-12 py-5 rounded-full border-2 border-border text-text-primary font-bold hover:border-primary hover:bg-primary/5 transition-all duration-300 text-lg"
            >
              Call Us: +1 (212) 555-0100
            </Link>
          </div>

          <p className="mt-8 text-xs text-text-secondary tracking-wider">
            All promotions are subject to availability and may be withdrawn at any time without notice.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
