import Link from "next/link"
import { getOffers, getPlans, getReviews } from "./actions"
import { Tag, DollarSign, Star, TrendingUp } from "lucide-react"

export default async function AdminDashboard() {
  const [offers, plans, reviews] = await Promise.all([getOffers(), getPlans(), getReviews()])

  const activeOffers = offers.filter((o) => o.active).length
  const approvedReviews = reviews.filter((r) => r.approved).length
  const lowestPrice = Math.min(...plans.map((p) => p.monthly))

  const cards = [
    {
      label: "Active Offers",
      value: activeOffers,
      total: offers.length,
      icon: Tag,
      href: "/admin/offers",
      color: "text-amber-400",
      bg: "bg-amber-400/10",
    },
    {
      label: "Membership Plans",
      value: plans.length,
      total: null,
      icon: DollarSign,
      href: "/admin/pricing",
      color: "text-teal-400",
      bg: "bg-teal-400/10",
      sub: `From $${lowestPrice}/mo`,
    },
    {
      label: "Approved Reviews",
      value: approvedReviews,
      total: reviews.length,
      icon: Star,
      href: "/admin/reviews",
      color: "text-yellow-400",
      bg: "bg-yellow-400/10",
    },
  ]

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-heading text-3xl font-bold text-text-primary mb-1">Dashboard</h1>
        <p className="text-text-secondary text-sm">Manage your gym's offers, pricing, and reviews.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        {cards.map(({ label, value, total, icon: Icon, href, color, bg, sub }) => (
          <Link
            key={label}
            href={href}
            className="glass rounded-2xl p-6 border border-border hover:border-primary/40 transition-colors group"
          >
            <div className="flex items-start justify-between mb-4">
              <div className={`w-10 h-10 rounded-xl ${bg} flex items-center justify-center`}>
                <Icon className={`w-5 h-5 ${color}`} />
              </div>
              <TrendingUp className="w-4 h-4 text-text-secondary group-hover:text-primary transition-colors" />
            </div>
            <div className="font-heading text-3xl font-black text-text-primary mb-1">
              {value}
              {total !== null && (
                <span className="text-base font-medium text-text-secondary ml-1">/ {total}</span>
              )}
            </div>
            <div className="text-sm font-medium text-text-secondary">{label}</div>
            {sub && <div className="text-xs text-primary mt-1">{sub}</div>}
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Recent Offers */}
        <div className="glass rounded-2xl border border-border p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading font-bold text-text-primary">Recent Offers</h2>
            <Link href="/admin/offers" className="text-xs text-primary hover:underline">Manage →</Link>
          </div>
          <div className="space-y-3">
            {offers.slice(0, 3).map((offer) => (
              <div key={offer.id} className="flex items-center justify-between text-sm">
                <span className="text-text-primary font-medium">{offer.title}</span>
                <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${offer.active ? "bg-teal-400/10 text-teal-400" : "bg-border text-text-secondary"}`}>
                  {offer.active ? "Active" : "Inactive"}
                </span>
              </div>
            ))}
            {offers.length === 0 && <p className="text-text-secondary text-sm">No offers yet.</p>}
          </div>
        </div>

        {/* Recent Reviews */}
        <div className="glass rounded-2xl border border-border p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-heading font-bold text-text-primary">Recent Reviews</h2>
            <Link href="/admin/reviews" className="text-xs text-primary hover:underline">Manage →</Link>
          </div>
          <div className="space-y-3">
            {reviews.slice(0, 3).map((r) => (
              <div key={r.id} className="flex items-center justify-between text-sm">
                <div>
                  <span className="text-text-primary font-medium">{r.name}</span>
                  <span className="text-text-secondary ml-2 text-xs">{r.title}</span>
                </div>
                <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${r.approved ? "bg-teal-400/10 text-teal-400" : "bg-amber-400/10 text-amber-400"}`}>
                  {r.approved ? "Live" : "Hidden"}
                </span>
              </div>
            ))}
            {reviews.length === 0 && <p className="text-text-secondary text-sm">No reviews yet.</p>}
          </div>
        </div>
      </div>
    </div>
  )
}
