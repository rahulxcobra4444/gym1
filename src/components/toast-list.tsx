"use client"

import { AnimatePresence, motion } from "framer-motion"
import { CheckCircle, XCircle, X } from "lucide-react"
import type { ToastItem } from "@/hooks/use-toast"

export function ToastList({
  toasts,
  dismiss,
}: {
  toasts: ToastItem[]
  dismiss: (id: string) => void
}) {
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 pointer-events-none">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className={`pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl shadow-2xl border text-sm font-medium min-w-[260px] ${
              t.type === "success"
                ? "bg-[#1E2937] border-teal-400/20 text-teal-300"
                : "bg-[#1E2937] border-red-400/20 text-red-300"
            }`}
          >
            {t.type === "success" ? (
              <CheckCircle className="w-4 h-4 shrink-0 text-teal-400" />
            ) : (
              <XCircle className="w-4 h-4 shrink-0 text-red-400" />
            )}
            <span className="flex-1">{t.message}</span>
            <button
              onClick={() => dismiss(t.id)}
              className="text-slate-500 hover:text-slate-300 transition-colors"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}
