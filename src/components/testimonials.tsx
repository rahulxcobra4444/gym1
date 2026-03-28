"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import { Star } from "lucide-react"

const testimonials = [
  {
    quote: "AETHER isn't just a place to train; it's an ecosystem for human optimization. The attention to detail is staggering.",
    name: "James L.",
    title: "CEO • Completed Ironman",
    img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=2574&auto=format&fit=crop",
  },
  {
    quote: "The recovery protocol here transformed my career. The infrared saunas and expert staff are unmatched in New York.",
    name: "Samantha V.",
    title: "Professional Athlete",
    img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=2696&auto=format&fit=crop",
  },
  {
    quote: "I've belonged to luxury clubs worldwide. Nothing compares to the sanctuary that AETHER has created.",
    name: "Marcus R.",
    title: "Venture Capitalist",
    img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=2574&auto=format&fit=crop",
  },
]

export function Testimonials() {
  return (
    <section className="py-24 bg-card/5 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="container mx-auto px-6 relative z-10">
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-center text-text-primary capitalize mb-16 tracking-tight">
          Voices of <span className="text-gold-gradient">AETHER</span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((test, i) => (
            <motion.div
              key={test.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="glass p-8 rounded-2xl flex flex-col items-center text-center group"
            >
              <div className="flex gap-1 mb-8">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              
              <blockquote className="text-lg md:text-xl text-text-secondary italic leading-relaxed mb-8 flex-1">
                "{test.quote}"
              </blockquote>
              
              <div className="flex flex-col items-center">
                <div className="relative w-16 h-16 rounded-full overflow-hidden mb-4 border-2 border-primary/50 group-hover:border-primary transition-colors">
                  <Image 
                    src={test.img} 
                    alt={test.name} 
                    fill 
                    className="object-cover" 
                    sizes="64px"
                  />
                </div>
                <div className="font-heading font-bold text-text-primary text-lg">
                  {test.name}
                </div>
                <div className="text-xs uppercase tracking-widest text-primary font-semibold mt-1">
                  {test.title}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
