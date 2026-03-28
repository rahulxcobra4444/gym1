"use client"

import { motion } from "framer-motion"
import Image from "next/image"

const facilities = [
  { img: "https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2670&auto=format&fit=crop", title: "Lifting Platforms", desc: "Eleiko calibrated plates & bars." },
  { img: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2670&auto=format&fit=crop", title: "Functional Area", desc: "Turf, sleds, and plyo boxes." },
  { img: "https://images.unsplash.com/photo-1583416750470-965b2707b355?q=80&w=2670&auto=format&fit=crop", title: "Recovery Lounge", desc: "Hyperice tools & compression." },
  { img: "https://images.unsplash.com/photo-1521804906057-1df8fdb718b7?q=80&w=2670&auto=format&fit=crop", title: "Infrared Sauna", desc: "Deep cellular detoxification." },
  { img: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2670&auto=format&fit=crop", title: "Ice Baths", desc: "Cold plunge therapy at 39°F." },
  { img: "https://images.unsplash.com/photo-1623874514711-0f321325f318?q=80&w=2670&auto=format&fit=crop", title: "Locker Rooms", desc: "Luxury amenities & plush towels." },
  { img: "https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=2669&auto=format&fit=crop", title: "Performance Lab", desc: "VO2 Max and Lactate testing." },
  { img: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?q=80&w=2670&auto=format&fit=crop", title: "Juice Bar", desc: "Post-workout nutrition & coffee." },
]

export function Facilities() {
  return (
    <section id="facilities" className="py-24">
      <div className="container mx-auto px-6">
        <h2 className="font-heading text-4xl md:text-5xl font-bold text-center text-text-primary capitalize mb-16 tracking-tight">
          Our Sanctuary
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 auto-rows-[300px]">
          {facilities.map((fac, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.5 }}
              className={`relative rounded-xl overflow-hidden group ${
                i === 0 || i === 3 ? "lg:col-span-2 lg:row-span-2" : "col-span-1"
              }`}
            >
              <Image
                src={fac.img}
                alt={fac.title}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
              
              <div className="absolute inset-0 p-6 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                <h3 className="text-white font-heading font-bold text-xl md:text-2xl mb-2 translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  {fac.title}
                </h3>
                <p className="text-slate-300 text-sm translate-y-4 group-hover:translate-y-0 transition-transform duration-300 delay-75">
                  {fac.desc}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
