"use client"

import { motion } from "framer-motion"
import Link from "next/link"
import { Sparkles } from "lucide-react"

export function OffersHero() {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Cinematic background */}
      <div className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2670&auto=format&fit=crop')]" />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-[#0F172A]/95 via-[#0F172A]/75 to-[#0F172A]" />

      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-primary/8 rounded-full blur-[120px] pointer-events-none z-0" />

      <div className="container relative z-10 px-4 md:px-6 flex flex-col items-center text-center mt-20">
        {/* Eyebrow label */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-2 mb-8"
        >
          <Sparkles className="w-4 h-4 text-primary" />
          <span className="text-primary tracking-[4px] uppercase font-semibold text-xs md:text-sm">
            Exclusive Promotions
          </span>
          <Sparkles className="w-4 h-4 text-primary" />
        </motion.div>

        {/* Main headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
          className="font-heading font-black text-7xl md:text-9xl lg:text-[11rem] leading-[0.85] tracking-[-3px] text-white uppercase mb-6"
        >
          Limited
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F59E0B] via-[#FCD34D] to-[#F59E0B]">
            Offers
          </span>
        </motion.h1>

        {/* Sub-headline */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="max-w-xl text-lg md:text-xl text-slate-300 font-medium mb-12 leading-relaxed"
        >
          Exclusive opportunities to join the AETHER experience — available only to those who act decisively.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-4"
        >
          <Link
            href="#offers"
            className="group relative px-10 py-4 bg-primary text-slate-900 font-bold rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(245,158,11,0.55)] text-base"
          >
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
            <span className="relative">View All Offers</span>
          </Link>
          <Link
            href="/#membership"
            className="px-10 py-4 rounded-full border border-white/25 text-white font-medium hover:bg-white/10 hover:border-white/50 transition-all duration-300 text-base"
          >
            Explore Memberships
          </Link>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs uppercase tracking-[3px] text-slate-500 font-medium">Scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-slate-500 to-transparent" />
        </motion.div>
      </div>

      {/* Bottom stats bar */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-0 inset-x-0 glass border-t border-white/10 py-4 z-20 hidden md:block"
      >
        <div className="container mx-auto px-6 flex justify-between items-center text-sm font-medium text-slate-400">
          <span>4 Active Promotions</span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
          <span>First 50 Founders Spots Remaining</span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
          <span>Offers expire without notice</span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
          <span>Zero commitment consultation</span>
        </div>
      </motion.div>
    </section>
  )
}
