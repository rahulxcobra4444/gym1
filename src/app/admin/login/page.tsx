import type { Metadata } from "next"
import { LoginForm } from "./login-form"
import { auth } from "@/auth"
import { redirect } from "next/navigation"

export const metadata: Metadata = {
  title: "Admin Login | AETHER Fitness",
}

export default async function LoginPage() {
  const session = await auth()
  if (session?.user) redirect("/dashboard")

  return (
    <div className="min-h-screen bg-[#0F172A] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Ambient gold glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#F59E0B]/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-md">
        {/* Logo */}
        <div className="flex items-center justify-center gap-3 mb-10">
          <div className="w-3 h-3 bg-[#F59E0B] rounded-full shadow-[0_0_16px_rgba(245,158,11,0.9)]" />
          <span className="font-heading font-black text-3xl tracking-[4px] uppercase text-white">
            AETHER
          </span>
        </div>

        <div className="bg-[#1E2937]/60 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
          <h1 className="font-heading font-black text-2xl text-white mb-1 text-center">
            Admin Access
          </h1>
          <p className="text-slate-400 text-sm text-center mb-8">
            Sign in to manage your gym's content
          </p>
          <LoginForm />
        </div>

        <p className="text-center text-xs text-slate-600 mt-6">
          AETHER Fitness — Restricted Area
        </p>
      </div>
    </div>
  )
}
