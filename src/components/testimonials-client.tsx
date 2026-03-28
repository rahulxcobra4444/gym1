"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Star } from "lucide-react"
import type { Review } from "@/app/admin/actions"

export function TestimonialsClient({ reviews }: { reviews: Review[] }) {
  if (reviews.length === 0) return null

  return (
    <section className="py-24 bg-card/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-center text-text-primary capitalize mb-16 tracking-tight">
          Voices of <span className="text-gold-gradient">AETHER</span>
        </h2>

        <div className={`grid grid-cols-1 gap-8 ${reviews.length === 1 ? "max-w-md mx-auto" : reviews.length === 2 ? "md:grid-cols-2 max-w-3xl mx-auto" : "md:grid-cols-3"}`}>
          {reviews.map((r, i) => (
            <motion.div
              key={r.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="glass p-8 rounded-2xl flex flex-col items-center text-center group"
            >
              <div className="flex gap-1 mb-8">
                {[...Array(r.rating)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>

              <blockquote className="text-lg md:text-xl text-text-secondary italic leading-relaxed mb-8 flex-1">
                "{r.quote}"
              </blockquote>

              <div className="flex flex-col items-center">
                <div className="relative w-16 h-16 rounded-full overflow-hidden mb-4 border-2 border-primary/50 group-hover:border-primary transition-colors">
                  {r.img ? (
                    <Image
                      src={r.img}
                      alt={r.name}
                      fill
                      className="object-cover"
                      sizes="64px"
                    />
                  ) : (
                    <div className="w-full h-full bg-primary/10 flex items-center justify-center text-primary font-bold text-xl">
                      {r.name.charAt(0)}
                    </div>
                  )}
                </div>
                <div className="font-heading font-bold text-text-primary text-lg">{r.name}</div>
                <div className="text-xs uppercase tracking-widest text-primary font-semibold mt-1">{r.title}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
