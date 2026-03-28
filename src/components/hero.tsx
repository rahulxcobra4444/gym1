"use client"

import { motion } from "framer-motion"
import { Play } from "lucide-react"
import Link from "next/link"

export function Hero() {
  return (
    <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background with Dark Gradient Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2670&auto=format&fit=crop')]"
      />
      <div className="absolute inset-0 z-0 bg-gradient-to-b from-slate-900/80 via-slate-900/60 to-slate-900/90 dark:from-[#0F172A]/90 dark:via-[#0F172A]/70 dark:to-[#0F172A]" />

      <div className="container relative z-10 px-4 md:px-6 flex flex-col items-center text-center mt-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="flex flex-col items-center"
        >
          <p className="text-primary tracking-widest uppercase font-semibold text-sm md:text-base mb-6">
            EST. 2024 • NEW YORK CITY
          </p>
          <h1 className="font-heading font-extrabold text-6xl md:text-8xl lg:text-[10rem] leading-[0.85] tracking-tight md:tracking-[-4px] text-white mb-6 uppercase">
            Transcend <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-200 to-slate-400">Your Limits</span>
          </h1>
          <p className="max-w-2xl text-lg md:text-2xl text-slate-300 font-medium mb-10">
            Where science, luxury, and human potential converge.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
            <Link
              href="#membership"
              className="w-full sm:w-auto group relative px-8 py-4 bg-primary text-slate-900 font-bold rounded-full overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_30px_rgba(245,158,11,0.5)]"
            >
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out" />
              <span className="relative">Begin Your Journey</span>
            </Link>
            <button className="w-full sm:w-auto group flex items-center justify-center gap-3 px-8 py-4 rounded-full border border-white/30 text-white font-medium hover:bg-white/10 transition-colors duration-300">
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 group-hover:bg-primary/20 group-hover:text-primary transition-colors">
                <Play className="w-4 h-4 ml-1" />
              </span>
              Watch the Experience
            </button>
          </div>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-0 inset-x-0 w-full glass border-t border-white/10 py-4 z-20 hidden md:block"
      >
        <div className="container mx-auto px-6 flex justify-between items-center text-sm font-medium text-slate-300">
          <span>Featured in Men's Health</span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
          <span>4.98/5 from 287 members</span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
          <span>15,000 sq ft sanctuary</span>
          <span className="w-1.5 h-1.5 rounded-full bg-primary/50" />
          <span>State-of-the-Art Recovery</span>
        </div>
      </motion.div>
    </section>
  )
}
