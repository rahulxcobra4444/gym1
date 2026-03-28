"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import * as React from "react"
import { useInView } from "framer-motion"

const stats = [
  { label: "Members", value: 300, suffix: "+" },
  { label: "Classes/Week", value: 85, suffix: "" },
  { label: "Trainers", value: 24, suffix: "" },
  { label: "Square Feet", value: 15, suffix: "k" },
]

function Counter({ end, suffix }: { end: number, suffix: string }) {
  const [count, setCount] = React.useState(0)
  const ref = React.useRef(null)
  const isInView = useInView(ref, { once: true })

  React.useEffect(() => {
    if (isInView) {
      let start = 0
      const duration = 2000
      const stepTime = Math.abs(Math.floor(duration / end))
      
      const timer = setInterval(() => {
        start += 1
        setCount(start)
        if (start === end) clearInterval(timer)
      }, stepTime)
      if(end === 0) clearInterval(timer)
      return () => clearInterval(timer)
    }
  }, [isInView, end])

  return (
    <div ref={ref} className="text-4xl md:text-5xl font-heading font-bold text-text-primary">
      {count}{suffix}
    </div>
  )
}

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 w-full">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="relative aspect-[4/5] w-full rounded-2xl overflow-hidden shadow-2xl"
          >
            <Image 
              src="https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=2669&auto=format&fit=crop"
              alt="AETHER Facility"
              fill
              className="object-cover hover:scale-105 transition-transform duration-700"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
            <div className="absolute inset-0 border border-white/10 rounded-2xl pointer-events-none" />
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <h2 className="font-heading text-4xl md:text-6xl font-bold mb-6 text-text-primary">
              Crafted for<br />
              <span className="text-gold-gradient">The Few.</span>
            </h2>
            <p className="text-lg text-text-secondary leading-relaxed mb-8">
              AETHER is not a gym. It is an exclusive sanctuary designed for high achievers who demand the best from themselves and their environment. We merge cutting-edge performance science with holistic recovery and unparalleled luxury.
            </p>
            <p className="text-lg text-text-secondary leading-relaxed mb-12">
              Our curated community benefits from world-class striking coaches, functional movement experts, and state-of-the-art restorative therapies.
            </p>

            <div className="grid grid-cols-2 gap-x-8 gap-y-10">
              {stats.map((stat, i) => (
                <div key={i} className="flex flex-col gap-2">
                  <Counter end={stat.value} suffix={stat.suffix} />
                  <span className="text-sm uppercase tracking-widest text-primary font-semibold">{stat.label}</span>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}
