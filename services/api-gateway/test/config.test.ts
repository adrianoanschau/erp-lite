import { describe, expect, it } from "vitest"
import { DEV_DEFAULT_JWT_SECRET, loadConfig } from "../src/config.js"

describe("loadConfig", () => {
  it("loads local defaults when environment variables are omitted", () => {
    const config = loadConfig({})

    expect(config.host).toBe("0.0.0.0")
    expect(config.port).toBe(3000)
    expect(config.logLevel).toBe("info")
    expect(config.corsOrigin).toEqual(["http://localhost:5173"])
    expect(config.jwt.secret).toBe(DEV_DEFAULT_JWT_SECRET)
    expect(config.usingDefaultJwtSecret).toBe(true)
    expect(config.mockFallback).toBe(false)
    expect(config.upstreamTimeoutMs).toBe(10_000)
    expect(config.services).toEqual({
      identity: { mode: "proxy", url: "http://localhost:8081" },
      registry: { mode: "proxy", url: "http://localhost:8082" },
      inventory: { mode: "proxy", url: "http://localhost:8083" },
      sales: { mode: "proxy", url: "http://localhost:8084" },
      finance: { mode: "proxy", url: "http://localhost:8085" },
    })
  })

  it("parses custom environment variables and trims trailing slashes", () => {
    const config = loadConfig({
      NODE_ENV: "production",
      HOST: "127.0.0.1",
      PORT: "4000",
      LOG_LEVEL: "warn",
      CORS_ORIGIN: "https://erp.netlify.app, https://admin.erp.local",
      JWT_SECRET: "super-secret-production-key",
      JWT_ISSUER: "erp-lite-identity",
      JWT_AUDIENCE: "erp-lite",
      UPSTREAM_TIMEOUT_MS: "5000",
      IDENTITY_SERVICE_URL: "https://identity.onrender.com/",
      REGISTRY_SERVICE_URL: "https://registry.onrender.com///",
      INVENTORY_SERVICE_URL: "https://inventory.onrender.com",
      SALES_SERVICE_URL: "https://sales.onrender.com",
      FINANCE_SERVICE_URL: "https://finance.onrender.com",
    })

    expect(config.host).toBe("127.0.0.1")
    expect(config.port).toBe(4000)
    expect(config.logLevel).toBe("warn")
    expect(config.corsOrigin).toEqual([
      "https://erp.netlify.app",
      "https://admin.erp.local",
    ])
    expect(config.jwt).toEqual({
      secret: "super-secret-production-key",
      issuer: "erp-lite-identity",
      audience: "erp-lite",
    })
    expect(config.usingDefaultJwtSecret).toBe(false)
    expect(config.upstreamTimeoutMs).toBe(5000)
    expect(config.services.identity).toEqual({
      mode: "proxy",
      url: "https://identity.onrender.com",
    })
    expect(config.services.registry).toEqual({
      mode: "proxy",
      url: "https://registry.onrender.com",
    })
  })

  it("supports MOCK_FALLBACK and explicit per-service mock targets", () => {
    const mixed = loadConfig({
      MOCK_FALLBACK: "true",
      INVENTORY_SERVICE_URL: "http://localhost:8083/",
    })

    expect(mixed.mockFallback).toBe(true)
    expect(mixed.services).toEqual({
      identity: { mode: "mock" },
      registry: { mode: "mock" },
      inventory: { mode: "proxy", url: "http://localhost:8083" },
      sales: { mode: "mock" },
      finance: { mode: "mock" },
    })

    const singleMock = loadConfig({
      MOCK_FALLBACK: "false",
      FINANCE_SERVICE_URL: "MOCK",
    })

    expect(singleMock.mockFallback).toBe(false)
    expect(singleMock.services.finance).toEqual({ mode: "mock" })
    expect(singleMock.services.sales).toEqual({
      mode: "proxy",
      url: "http://localhost:8084",
    })
  })

  it("allows wildcard CORS origin", () => {
    const config = loadConfig({ CORS_ORIGIN: "*" })
    expect(config.corsOrigin).toBe(true)
  })

  it("requires JWT_SECRET in production", () => {
    expect(() => loadConfig({ NODE_ENV: "production" })).toThrow(
      /JWT_SECRET is required/,
    )
  })

  it("rejects invalid port, timeout, boolean, and service URLs", () => {
    expect(() => loadConfig({ PORT: "99999" })).toThrow(/Invalid PORT/)
    expect(() => loadConfig({ PORT: "abc" })).toThrow(/Invalid PORT/)
    expect(() => loadConfig({ MOCK_FALLBACK: "maybe" })).toThrow(
      /Invalid MOCK_FALLBACK/,
    )
    expect(() => loadConfig({ UPSTREAM_TIMEOUT_MS: "0" })).toThrow(
      /Invalid UPSTREAM_TIMEOUT_MS/,
    )
    expect(() => loadConfig({ IDENTITY_SERVICE_URL: "not-a-url" })).toThrow(
      /Invalid IDENTITY_SERVICE_URL/,
    )
    expect(() =>
      loadConfig({ SALES_SERVICE_URL: "ftp://sales.internal" }),
    ).toThrow(/Invalid SALES_SERVICE_URL protocol/)
  })
})
