import Link from "next/link"
import { LayoutDashboard, Tag, DollarSign, Star } from "lucide-react"

const navItems = [
  { href: "/admin", label: "Dashboard", icon: LayoutDashboard },
  { href: "/admin/offers", label: "Offers", icon: Tag },
  { href: "/admin/pricing", label: "Pricing", icon: DollarSign },
  { href: "/admin/reviews", label: "Reviews", icon: Star },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen flex bg-background">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 border-r border-border bg-card flex flex-col">
        <div className="px-6 py-5 border-b border-border">
          <Link href="/" className="flex items-center gap-2">
            <span className="font-heading font-black text-xl text-gold-gradient">AETHER</span>
            <span className="text-xs font-semibold uppercase tracking-widest text-text-secondary bg-primary/10 text-primary px-2 py-0.5 rounded-full">Admin</span>
          </Link>
        </div>
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-text-secondary hover:text-text-primary hover:bg-primary/10 transition-colors"
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          ))}
        </nav>
        <div className="px-6 py-4 border-t border-border">
          <Link
            href="/"
            className="text-xs text-text-secondary hover:text-primary transition-colors"
          >
            ← Back to Site
          </Link>
        </div>
      </aside>

      {/* Main content */}
      <main className="flex-1 overflow-auto p-8">
        {children}
      </main>
    </div>
  )
}
