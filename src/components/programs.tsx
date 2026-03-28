"use client"

import { motion } from "framer-motion"
import { Dumbbell, Activity, HeartPulse, Shield, ArrowRight } from "lucide-react"
import Link from "next/link"

const programs = [
  {
    title: "Strength Forge",
    desc: "Develop foundational power and structural integrity using Olympic weightlifting and slow-cadence strength cycles.",
    iconName: "Dumbbell",
  },
  {
    title: "Hypertrophy Lab",
    desc: "Scientific muscle-building protocols focusing on tension, volume, and progressive overload in our state-of-the-art lab.",
    iconName: "Activity",
  },
  {
    title: "Recovery Protocol",
    desc: "Active recovery, mobility, and deep tissue regeneration to ensure you return to your next session stronger.",
    iconName: "HeartPulse",
  },
  {
    title: "Performance Lab",
    desc: "Data-driven conditioning sessions focusing on VO2 max, lactate threshold, and overall metabolic efficiency.",
    iconName: "Shield",
  },
]

export function Programs() {
  return (
    <section id="programs" className="py-24 bg-card/30">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-primary capitalize mb-4 tracking-tight">
            Signature Programs
          </h2>
          <div className="h-1 w-24 bg-primary rounded-full" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {programs.map((program, i) => (
            <motion.div
              key={program.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group relative p-8 rounded-2xl bg-card border border-border hover:border-primary/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_8px_30px_rgba(245,158,11,0.15)]"
            >
              <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors duration-300 group-hover:scale-110">
                {program.iconName === "Dumbbell" && <Dumbbell className="w-7 h-7 text-primary group-hover:text-teal-accent transition-colors duration-300" />}
                {program.iconName === "Activity" && <Activity className="w-7 h-7 text-primary group-hover:text-teal-accent transition-colors duration-300" />}
                {program.iconName === "HeartPulse" && <HeartPulse className="w-7 h-7 text-primary group-hover:text-teal-accent transition-colors duration-300" />}
                {program.iconName === "Shield" && <Shield className="w-7 h-7 text-primary group-hover:text-teal-accent transition-colors duration-300" />}
              </div>
              
              <h3 className="text-xl font-bold text-text-primary mb-4 font-heading tracking-tight">
                {program.title}
              </h3>
              
              <p className="text-text-secondary text-sm md:text-base leading-relaxed mb-8">
                {program.desc}
              </p>

              <Link
                href="#contact"
                className="absolute bottom-8 left-8 right-8 flex items-center gap-2 text-sm font-semibold text-primary group-hover:text-teal-accent transition-colors"
              >
                Explore Program
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
