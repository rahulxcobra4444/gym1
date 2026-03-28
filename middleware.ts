import NextAuth from "next-auth"
import { authConfig } from "./src/auth.config"

/**
 * Edge-compatible middleware. Uses the lightweight authConfig (no Node.js APIs).
 * Protects all /dashboard/* routes — unauthenticated users → /admin/login.
 */
export const { auth: middleware } = NextAuth(authConfig)

export const config = {
  matcher: ["/dashboard/:path*"],
}
