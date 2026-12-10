import { describe, expect, it } from "vitest"
import {
  extractBearerToken,
  isPublicRoute,
  matchServicePrefix,
  normalizePath,
} from "../src/routes.js"

describe("normalizePath", () => {
  it("strips query string and trailing slash", () => {
    expect(normalizePath("/customers/?status=active")).toBe("/customers")
    expect(normalizePath("/auth/login?next=/")).toBe("/auth/login")
    expect(normalizePath("/")).toBe("/")
    expect(normalizePath("")).toBe("/")
  })
})

describe("matchServicePrefix", () => {
  it("maps every contract prefix to its domain service", () => {
    expect(matchServicePrefix("/auth/login")?.service).toBe("identity")
    expect(matchServicePrefix("/customers")?.service).toBe("registry")
    expect(matchServicePrefix("/customers/cus_maria")?.service).toBe("registry")
    expect(matchServicePrefix("/products")?.service).toBe("registry")
    expect(matchServicePrefix("/suppliers")?.service).toBe("registry")
    expect(matchServicePrefix("/stocks")?.service).toBe("inventory")
    expect(matchServicePrefix("/stock-movements")?.service).toBe("inventory")
    expect(matchServicePrefix("/orders/1042/confirm")?.service).toBe("sales")
    expect(matchServicePrefix("/receivables/rcv_1041/pay")?.service).toBe(
      "finance",
    )
  })

  it("does not match partial prefix collisions or unknown paths", () => {
    expect(matchServicePrefix("/stock")).toBeNull()
    expect(matchServicePrefix("/customers-extra")).toBeNull()
    expect(matchServicePrefix("/health")).toBeNull()
    expect(matchServicePrefix("/healthcheck")).toBeNull()
    expect(matchServicePrefix("/unknown")).toBeNull()
  })
})

describe("isPublicRoute", () => {
  it("allows contract public routes, health, docs, and OPTIONS", () => {
    expect(isPublicRoute("OPTIONS", "/customers")).toBe(true)
    expect(isPublicRoute("GET", "/health")).toBe(true)
    expect(isPublicRoute("GET", "/healthcheck")).toBe(true)
    expect(isPublicRoute("GET", "/docs")).toBe(true)
    expect(isPublicRoute("GET", "/docs/json")).toBe(true)
    expect(isPublicRoute("POST", "/auth/login")).toBe(true)
    expect(isPublicRoute("GET", "/auth/invitations/convite-valido")).toBe(true)
    expect(isPublicRoute("POST", "/auth/invitations/convite-valido")).toBe(true)
  })

  it("protects authenticated auth routes and all domain routes", () => {
    expect(isPublicRoute("GET", "/auth/me")).toBe(false)
    expect(isPublicRoute("POST", "/auth/logout")).toBe(false)
    expect(isPublicRoute("POST", "/auth/invitations")).toBe(false)
    expect(isPublicRoute("DELETE", "/auth/invitations/convite-valido")).toBe(
      false,
    )
    expect(isPublicRoute("GET", "/auth/invitations/a/b")).toBe(false)
    expect(isPublicRoute("GET", "/customers")).toBe(false)
    expect(isPublicRoute("POST", "/orders")).toBe(false)
    expect(isPublicRoute("GET", "/stocks")).toBe(false)
    expect(isPublicRoute("POST", "/stock-movements")).toBe(false)
    expect(isPublicRoute("GET", "/receivables")).toBe(false)
  })
})

describe("extractBearerToken", () => {
  it("extracts token from valid Bearer headers", () => {
    expect(extractBearerToken("Bearer abc.def.ghi")).toBe("abc.def.ghi")
    expect(extractBearerToken("bearer   token-123")).toBe("token-123")
  })

  it("returns null for missing or malformed authorization headers", () => {
    expect(extractBearerToken(undefined)).toBeNull()
    expect(extractBearerToken(["Bearer a"])).toBeNull()
    expect(extractBearerToken("")).toBeNull()
    expect(extractBearerToken("Basic dXNlcjpwYXNz")).toBeNull()
    expect(extractBearerToken("Bearer ")).toBeNull()
    expect(extractBearerToken("Bearer token with spaces")).toBeNull()
  })
})
