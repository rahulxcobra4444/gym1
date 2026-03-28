import { auth } from "@/auth"
import { redirect } from "next/navigation"
import Link from "next/link"
import { LayoutDashboard, Tag, DollarSign, Star, Shield } from "lucide-react"
import { LogoutButton } from "./logout-button"

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/offers", label: "Offers", icon: Tag },
  { href: "/dashboard/pricing", label: "Pricing", icon: DollarSign },
  { href: "/dashboard/reviews", label: "Reviews", icon: Star },
]

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const session = await auth()
  if (!session?.user) redirect("/admin/login")

  return (
    <div className="min-h-screen flex bg-[#0F172A]">
      {/* Sidebar */}
      <aside className="w-64 shrink-0 border-r border-white/5 bg-[#1E2937]/60 backdrop-blur-xl flex flex-col">
        {/* Brand */}
        <div className="px-6 py-5 border-b border-white/5">
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-2.5 h-2.5 bg-[#F59E0B] rounded-full shadow-[0_0_10px_rgba(245,158,11,0.8)]" />
            <span
              style={{
                background: "linear-gradient(135deg, #F59E0B, #FCD34D)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
              className="font-heading font-black text-xl tracking-[3px] uppercase"
            >
              AETHER
            </span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-[#F59E0B] bg-[#F59E0B]/10 px-2 py-0.5 rounded-full ml-1">
              Admin
            </span>
          </Link>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1">
          {navItems.map(({ href, label, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-slate-400 hover:text-white hover:bg-white/5 transition-colors"
            >
              <Icon className="w-4 h-4" />
              {label}
            </Link>
          ))}
        </nav>

        {/* User + logout */}
        <div className="px-4 py-4 border-t border-white/5 space-y-2">
          <div className="flex items-center gap-3 px-3 py-2">
            <div className="w-8 h-8 rounded-full bg-[#F59E0B]/20 flex items-center justify-center">
              <Shield className="w-4 h-4 text-[#F59E0B]" />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-white truncate">{session.user.name}</p>
              <p className="text-[11px] text-slate-500 truncate">{session.user.email}</p>
            </div>
          </div>
          <LogoutButton />
          <Link
            href="/"
            className="block text-xs text-slate-600 hover:text-slate-400 transition-colors px-3 py-1"
          >
            ← Back to site
          </Link>
        </div>
      </aside>

      {/* Main */}
      <main className="flex-1 overflow-auto p-8">{children}</main>
    </div>
  )
}
