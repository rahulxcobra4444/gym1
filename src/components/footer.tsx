"use client"

import Link from "next/link"
import { ArrowRight } from "lucide-react"

const InstagramIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5"/>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/>
  </svg>
)

const YoutubeIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/>
    <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/>
  </svg>
)

const LinkedinIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/>
    <rect width="4" height="12" x="2" y="9"/>
    <circle cx="4" cy="4" r="2"/>
  </svg>
)

export function Footer() {
  return (
    <footer className="bg-background pt-24 pb-12 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          <div className="flex flex-col pr-4">
            <Link href="/" className="flex items-center gap-2 group mb-6">
              <div className="w-3 h-3 bg-primary rounded-full shadow-[0_0_12px_rgba(245,158,11,0.8)] group-hover:scale-110 transition-transform" />
              <span className="font-heading font-bold text-2xl tracking-[3px] uppercase text-text-primary">
                AETHER
              </span>
            </Link>
            <p className="text-text-secondary text-sm leading-relaxed mb-6">
              An exclusive sanctuary designed for high achievers who demand the best from themselves and their environment.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 glass text-text-primary hover:text-primary hover:border-primary transition-all duration-300 rounded-full">
                <InstagramIcon />
              </a>
              <a href="#" className="p-2 glass text-text-primary hover:text-primary hover:border-primary transition-all duration-300 rounded-full">
                <YoutubeIcon />
              </a>
              <a href="#" className="p-2 glass text-text-primary hover:text-primary hover:border-primary transition-all duration-300 rounded-full">
                <LinkedinIcon />
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-text-primary">Quick Links</h4>
            <ul className="space-y-4 text-sm text-text-secondary">
              <li><Link href="#about" className="hover:text-primary transition-colors">The Philosophy</Link></li>
              <li><Link href="#facilities" className="hover:text-primary transition-colors">Sanctuary</Link></li>
              <li><Link href="#trainers" className="hover:text-primary transition-colors">Elite Coaches</Link></li>
              <li><Link href="#membership" className="hover:text-primary transition-colors">Membership</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-text-primary">Programs</h4>
            <ul className="space-y-4 text-sm text-text-secondary">
              <li><Link href="#programs" className="hover:text-primary transition-colors">Strength Forge</Link></li>
              <li><Link href="#programs" className="hover:text-primary transition-colors">Hypertrophy Lab</Link></li>
              <li><Link href="#programs" className="hover:text-primary transition-colors">Recovery Protocol</Link></li>
              <li><Link href="#programs" className="hover:text-primary transition-colors">Performance Lab</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-heading font-bold text-lg mb-6 text-text-primary">Join the Inner Circle</h4>
            <p className="text-text-secondary text-sm mb-4">
              Subscribe to receive exclusive insights on performance and recovery.
            </p>
            <form className="relative flex items-center" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Email Address"
                className="w-full glass bg-transparent border border-border rounded-full py-3 px-6 text-sm text-text-primary focus:outline-none focus:border-primary transition-colors"
              />
              <button 
                type="submit"
                className="absolute right-1 top-1 bottom-1 px-4 bg-primary text-primary-foreground rounded-full hover:bg-gold-gradient transition-colors flex items-center justify-center group"
              >
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>

        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between text-xs text-text-secondary gap-4">
          <p>© {new Date().getFullYear()} AETHER FITNESS. All Rights Reserved.</p>
          <div className="flex gap-6">
            <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
            <Link href="#" className="hover:text-primary transition-colors">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
