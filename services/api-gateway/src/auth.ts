import { jwtVerify } from "jose"
import type { JwtConfig } from "./config.js"

export interface AuthenticatedUser {
  id: string
  email?: string
  name?: string
}

export async function verifyAccessToken(
  token: string,
  config: JwtConfig,
): Promise<AuthenticatedUser | null> {
  try {
    const secretKey = new TextEncoder().encode(config.secret)
    const { payload } = await jwtVerify(token, secretKey, {
      algorithms: ["HS256"],
      ...(config.issuer ? { issuer: config.issuer } : {}),
      ...(config.audience ? { audience: config.audience } : {}),
    })

    if (typeof payload.sub !== "string" || payload.sub.trim().length === 0) {
      return null
    }

    const user: AuthenticatedUser = { id: payload.sub.trim() }
    if (typeof payload.email === "string" && payload.email.trim().length > 0) {
      user.email = payload.email.trim()
    }
    if (typeof payload.name === "string" && payload.name.trim().length > 0) {
      user.name = payload.name.trim()
    }
    return user
  } catch {
    return null
  }
}
