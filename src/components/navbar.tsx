"use client"

import * as React from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ArrowLeft } from "lucide-react"
import { ThemeToggle } from "./theme-toggle"

const LINKS = [
  { name: "Programs", href: "#programs" },
  { name: "Facilities", href: "#facilities" },
  { name: "Trainers", href: "#trainers" },
  { name: "Membership", href: "#membership" },
  { name: "Offers", href: "/offers" },
]

export function Navbar() {
  const [scrolled, setScrolled] = React.useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false)
  const pathname = usePathname()
  const isHome = pathname === "/"

  React.useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled ? "bg-background/80 backdrop-blur-lg border-b border-border shadow-sm py-3" : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
          <div className="flex items-center gap-4">
            {!isHome && (
              <Link
                href="/"
                className="flex items-center gap-1.5 text-sm font-medium text-text-secondary hover:text-primary transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Home
              </Link>
            )}
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-3 h-3 bg-primary rounded-full shadow-[0_0_12px_rgba(245,158,11,0.8)] group-hover:scale-110 transition-transform" />
              <span className="font-heading font-bold text-2xl tracking-[3px] uppercase text-text-primary">
                AETHER
              </span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center gap-8">
            {isHome && LINKS.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-text-secondary hover:text-primary transition-colors hover:scale-105 transform inline-block"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <ThemeToggle />
            <Link
              href="/admin"
              className="text-sm font-medium text-text-secondary hover:text-primary transition-colors"
            >
              Admin
            </Link>
            <Link
              href="#contact"
              className="text-sm font-medium px-4 py-2 rounded-full border border-border hover:border-primary hover:text-primary transition-colors text-text-primary"
            >
              Book a Tour
            </Link>
            <Link
              href="#membership"
              className="text-sm font-medium px-6 py-2 rounded-full bg-primary text-primary-foreground hover:scale-105 hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all ease-[cubic-bezier(0.4,0,0.2,1)] duration-300"
            >
              Join AETHER
            </Link>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <ThemeToggle />
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2 text-text-primary hover:text-primary transition-colors"
              aria-label="Open Menu"
            >
              <Menu className="w-6 h-6" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-[60] bg-background/95 backdrop-blur-xl flex flex-col justify-center items-center"
          >
            <button
              onClick={() => setMobileMenuOpen(false)}
              className="absolute top-6 right-6 p-2 text-text-primary hover:text-primary transition-colors"
              aria-label="Close Menu"
            >
              <X className="w-8 h-8" />
            </button>

            <nav className="flex flex-col items-center gap-8">
              {LINKS.map((link) => (
                <Link
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="font-heading text-3xl font-medium tracking-wide text-text-primary hover:text-primary transition-colors"
                >
                  {link.name}
                </Link>
              ))}
              <div className="flex flex-col items-center gap-4 mt-8 w-full">
                <Link
                  href="#contact"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full max-w-xs text-center text-lg font-medium px-8 py-3 rounded-full border border-border text-text-primary hover:border-primary hover:text-primary transition-colors"
                >
                  Book a Tour
                </Link>
                <Link
                  href="#membership"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full max-w-xs text-center text-lg font-medium px-8 py-3 rounded-full bg-primary text-primary-foreground shadow-[0_0_20px_rgba(245,158,11,0.3)] hover:scale-105 transition-transform"
                >
                  Join AETHER
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
