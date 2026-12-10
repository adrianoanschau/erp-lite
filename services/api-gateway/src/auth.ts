import { jwtVerify, SignJWT } from "jose"
import type { JwtConfig } from "./config.js"

export interface AuthenticatedUser {
  id: string
  email?: string
  name?: string
}

export async function signAccessToken(
  user: AuthenticatedUser,
  config: JwtConfig,
  expiresIn = "8h",
): Promise<string> {
  const secretKey = new TextEncoder().encode(config.secret)
  const payload: Record<string, string> = {}
  if (user.email) payload.email = user.email
  if (user.name) payload.name = user.name

  let jwt = new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime(expiresIn)

  if (config.issuer) jwt = jwt.setIssuer(config.issuer)
  if (config.audience) jwt = jwt.setAudience(config.audience)

  return jwt.sign(secretKey)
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
