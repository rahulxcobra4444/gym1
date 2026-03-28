"use client"

import { motion } from "framer-motion"
import Link from "next/link"

export function FinalCta() {
  return (
    <section className="py-32 relative overflow-hidden bg-background">
      <div className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat bg-[url('https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2670&auto=format&fit=crop')] opacity-10" />
      <div className="absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent z-0" />
      
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h2 className="font-heading text-5xl md:text-7xl font-bold text-text-primary capitalize mb-8 tracking-tight md:tracking-[-2px]">
            Ready to Enter the <span className="text-gold-gradient block mt-2">AETHER?</span>
          </h2>
          <p className="text-xl text-text-secondary leading-relaxed mb-12 max-w-2xl mx-auto">
            Your transformation begins here. Secure your place among the elite and experience peak performance like never before.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              href="#membership"
              className="w-full sm:w-auto px-10 py-5 bg-primary text-primary-foreground font-bold rounded-full overflow-hidden transition-all duration-300 hover:scale-105 shadow-[0_0_30px_rgba(245,158,11,0.3)] hover:shadow-[0_0_50px_rgba(245,158,11,0.5)] text-lg"
            >
              Apply for Membership
            </Link>
            <Link
              href="#contact"
              className="w-full sm:w-auto px-10 py-5 rounded-full border-2 border-primary/20 text-text-primary font-bold hover:border-primary hover:bg-primary/5 transition-all duration-300 text-lg"
            >
              Schedule a Private Tour
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
