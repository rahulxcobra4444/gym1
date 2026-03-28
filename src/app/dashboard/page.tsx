import Link from "next/link"
import { getOffers, getPlans, getReviews } from "./actions"
import { Tag, DollarSign, Star, TrendingUp, ArrowRight } from "lucide-react"

export default async function DashboardPage() {
  const [offers, plans, reviews] = await Promise.all([
    getOffers(),
    getPlans(),
    getReviews(),
  ])

  const activeOffers = offers.filter((o) => o.active).length
  const approvedReviews = reviews.filter((r) => r.approved).length
  const lowestPrice = plans.length ? Math.min(...plans.map((p) => p.monthly)) : 0

  const cards = [
    {
      label: "Active Offers",
      value: activeOffers,
      total: offers.length,
      sub: "Showing on /offers",
      icon: Tag,
      href: "/dashboard/offers",
      accent: "text-[#F59E0B]",
      bg: "bg-[#F59E0B]/10",
    },
    {
      label: "Membership Plans",
      value: plans.length,
      total: null,
      sub: `From ₹${lowestPrice}/mo`,
      icon: DollarSign,
      href: "/dashboard/pricing",
      accent: "text-teal-400",
      bg: "bg-teal-400/10",
    },
    {
      label: "Approved Reviews",
      value: approvedReviews,
      total: reviews.length,
      sub: "Live on homepage",
      icon: Star,
      href: "/dashboard/reviews",
      accent: "text-violet-400",
      bg: "bg-violet-400/10",
    },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-white mb-1">Dashboard</h1>
        <p className="text-slate-400 text-sm">
          Changes here reflect on the live site immediately via revalidation.
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-10">
        {cards.map(({ label, value, total, sub, icon: Icon, href, accent, bg }) => (
          <Link
            key={label}
            href={href}
            className="group bg-[#1E2937]/60 backdrop-blur-sm rounded-2xl p-6 border border-white/5 hover:border-[#F59E0B]/30 transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${accent}`} />
              </div>
              <TrendingUp className="w-4 h-4 text-slate-600 group-hover:text-[#F59E0B] transition-colors" />
            </div>
            <div className="font-heading text-3xl font-black text-white mb-0.5">
              {value}
              {total !== null && (
                <span className="text-base font-medium text-slate-500 ml-1">/ {total}</span>
              )}
            </div>
            <div className="text-sm font-medium text-slate-400">{label}</div>
            <div className={`text-xs mt-1 ${accent}`}>{sub}</div>
          </Link>
        ))}
      </div>

      {/* Quick view tables */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {/* Recent offers */}
        <div className="bg-[#1E2937]/60 rounded-2xl border border-white/5 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading font-bold text-white text-sm">Active Promotions</h2>
            <Link
              href="/dashboard/offers"
              className="text-xs text-[#F59E0B] hover:underline flex items-center gap-1"
            >
              Manage <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {offers.slice(0, 4).map((o) => (
              <div key={o.id} className="flex items-center justify-between text-sm">
                <span className="text-slate-300 font-medium truncate mr-4">{o.title}</span>
                <span
                  className={`shrink-0 px-2 py-0.5 rounded-full text-xs font-semibold ${
                    o.active
                      ? "bg-teal-400/10 text-teal-400"
                      : "bg-slate-700 text-slate-400"
                  }`}
                >
                  {o.active ? "Live" : "Off"}
                </span>
              </div>
            ))}
            {offers.length === 0 && (
              <p className="text-slate-500 text-sm">No offers yet.</p>
            )}
          </div>
        </div>

        {/* Recent reviews */}
        <div className="bg-[#1E2937]/60 rounded-2xl border border-white/5 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading font-bold text-white text-sm">Customer Reviews</h2>
            <Link
              href="/dashboard/reviews"
              className="text-xs text-[#F59E0B] hover:underline flex items-center gap-1"
            >
              Manage <ArrowRight className="w-3 h-3" />
            </Link>
          </div>
          <div className="space-y-3">
            {reviews.slice(0, 4).map((r) => (
              <div key={r.id} className="flex items-center justify-between text-sm">
                <div className="min-w-0 mr-4">
                  <span className="text-slate-300 font-medium">{r.name}</span>
                  <span className="text-slate-500 ml-2 text-xs truncate">{r.title}</span>
                </div>
                <span
                  className={`shrink-0 px-2 py-0.5 rounded-full text-xs font-semibold ${
                    r.approved
                      ? "bg-teal-400/10 text-teal-400"
                      : "bg-amber-400/10 text-amber-400"
                  }`}
                >
                  {r.approved ? "Live" : "Hidden"}
                </span>
              </div>
            ))}
            {reviews.length === 0 && (
              <p className="text-slate-500 text-sm">No reviews yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
