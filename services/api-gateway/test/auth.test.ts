import { SignJWT } from "jose"
import { describe, expect, it } from "vitest"
import { signAccessToken, verifyAccessToken } from "../src/auth.js"

const SECRET = "test-jwt-secret-key-for-unit-tests"

async function signToken(
  payload: Record<string, unknown>,
  options: {
    secret?: string
    expiresIn?: string
    issuer?: string
    audience?: string
  } = {},
): Promise<string> {
  const key = new TextEncoder().encode(options.secret ?? SECRET)
  let jwt = new SignJWT(payload).setProtectedHeader({ alg: "HS256" })
  if (options.issuer) jwt = jwt.setIssuer(options.issuer)
  if (options.audience) jwt = jwt.setAudience(options.audience)
  jwt = jwt.setExpirationTime(options.expiresIn ?? "1h")
  return jwt.sign(key)
}

describe("verifyAccessToken", () => {
  it("accepts a valid HS256 JWT and extracts user claims", async () => {
    const token = await signToken({
      sub: "usr_maria",
      email: "maria@comercio.local",
      name: "Maria Souza",
    })

    const user = await verifyAccessToken(token, { secret: SECRET })
    expect(user).toEqual({
      id: "usr_maria",
      email: "maria@comercio.local",
      name: "Maria Souza",
    })
  })

  it("rejects tokens signed with a different secret", async () => {
    const token = await signToken({ sub: "usr_maria" }, { secret: "other-key" })
    const user = await verifyAccessToken(token, { secret: SECRET })
    expect(user).toBeNull()
  })

  it("rejects expired tokens", async () => {
    const token = await signToken({ sub: "usr_maria" }, { expiresIn: "-5s" })
    const user = await verifyAccessToken(token, { secret: SECRET })
    expect(user).toBeNull()
  })

  it("rejects tokens without a subject claim", async () => {
    const token = await signToken({ email: "maria@comercio.local" })
    const user = await verifyAccessToken(token, { secret: SECRET })
    expect(user).toBeNull()
  })

  it("rejects malformed tokens", async () => {
    expect(await verifyAccessToken("not-a-jwt", { secret: SECRET })).toBeNull()
  })

  it("validates issuer and audience when configured", async () => {
    const validToken = await signToken(
      { sub: "usr_maria" },
      { issuer: "erp-identity", audience: "erp-lite" },
    )
    const wrongIssuer = await signToken(
      { sub: "usr_maria" },
      { issuer: "other-issuer", audience: "erp-lite" },
    )

    expect(
      await verifyAccessToken(validToken, {
        secret: SECRET,
        issuer: "erp-identity",
        audience: "erp-lite",
      }),
    ).toEqual({ id: "usr_maria" })

    expect(
      await verifyAccessToken(wrongIssuer, {
        secret: SECRET,
        issuer: "erp-identity",
        audience: "erp-lite",
      }),
    ).toBeNull()
  })

  it("signs and verifies tokens symmetrically with signAccessToken", async () => {
    const jwtConfig = {
      secret: SECRET,
      issuer: "erp-identity",
      audience: "erp-lite",
    }
    const token = await signAccessToken(
      {
        id: "usr_maria",
        email: "maria@comercio.local",
        name: "Maria Souza",
      },
      jwtConfig,
    )

    expect(await verifyAccessToken(token, jwtConfig)).toEqual({
      id: "usr_maria",
      email: "maria@comercio.local",
      name: "Maria Souza",
    })
  })
})
