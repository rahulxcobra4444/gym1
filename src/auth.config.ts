import type { NextAuthConfig } from "next-auth"

/**
 * Edge-compatible auth config (no Node.js-only imports).
 * Used in middleware.ts so it runs on the Edge runtime.
 */
export const authConfig: NextAuthConfig = {
  pages: {
    signIn: "/admin/login",
  },
  session: { strategy: "jwt" },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user
      const isDashboard = nextUrl.pathname.startsWith("/dashboard")
      if (isDashboard) return isLoggedIn
      return true
    },
  },
  providers: [], // filled in auth.ts
}
