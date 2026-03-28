"use client"

import { motion } from "framer-motion"
import Image from "next/image"
import Link from "next/link"

const InstagramIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
)

const LinkedinIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
)

const coaches = [
  {
    name: "Marcus Thorne",
    role: "Head of Strength",
    bio: "Former Olympic weightlifter. Specializes in force production and explosive power.",
    img: "https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2670&auto=format&fit=crop",
  },
  {
    name: "Elena Rostova",
    role: "Director of Recovery",
    bio: "PhD in Kinesiology. Integrates advanced modalities for elite athlete regeneration.",
    img: "https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=2787&auto=format&fit=crop",
  },
  {
    name: "Julian Vance",
    role: "Performance Specialist",
    bio: "Hybrid athlete focused on VO2 max optimization and extreme endurance.",
    img: "https://images.unsplash.com/photo-1507398941214-572c25f4b1dc?q=80&w=2673&auto=format&fit=crop",
  },
  {
    name: "Sarah Chen",
    role: "Mobility & Flow",
    bio: "Master of biomechanics. Dedicated to joint longevity and pain-free movement.",
    img: "https://images.unsplash.com/photo-1548690312-e3b507d8c110?q=80&w=2670&auto=format&fit=crop",
  },
]

export function Coaches() {
  return (
    <section id="trainers" className="py-24 bg-card/10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col items-center text-center mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-text-primary mb-4 tracking-tight">
            Meet Our Elite Coaches
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            World-class instruction from practitioners who have mastered their craft.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {coaches.map((coach, i) => (
            <motion.div
              key={coach.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="group flex flex-col items-center text-center"
            >
              <div className="relative w-48 h-48 md:w-56 md:h-56 mb-8 rounded-full border-4 border-transparent group-hover:border-primary/50 transition-colors duration-500 overflow-hidden">
                <Image
                  src={coach.img}
                  alt={coach.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700 ease-[cubic-bezier(0.4,0,0.2,1)]"
                  sizes="(max-width: 768px) 192px, 224px"
                />
                <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                  <Link href="#" className="p-2 bg-primary text-primary-foreground rounded-full hover:scale-110 transition-transform">
                    <span>IG</span>
                  </Link>
                  <Link href="#" className="p-2 bg-primary text-primary-foreground rounded-full hover:scale-110 transition-transform">
                    <span>LI</span>
                  </Link>
                </div>
              </div>

              <h3 className="font-heading text-xl font-bold text-text-primary tracking-tight mb-2">
                {coach.name}
              </h3>
              <p className="text-primary font-medium text-sm mb-4 uppercase tracking-wider">
                {coach.role}
              </p>
              <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 transition-all overflow-hidden duration-300">
                <p className="text-text-secondary text-sm">
                  {coach.bio}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
