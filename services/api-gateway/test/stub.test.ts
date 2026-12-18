import type { FastifyInstance } from "fastify"
import { afterAll, beforeAll, describe, expect, it } from "vitest"
import { buildApp } from "../src/app.js"
import { loadConfig } from "../src/config.js"

/**
 * C2 · full stub mode: every upstream is contracts/mock.
 * The gateway still validates a real HS256 JWT after login.
 */
describe("api-gateway full stub (C2)", () => {
  let app: FastifyInstance
  let accessToken: string

  beforeAll(async () => {
    const config = loadConfig({
      JWT_SECRET: "c2-stub-jwt-secret-with-at-least-32-bytes",
      MOCK_FALLBACK: "true",
      IDENTITY_SERVICE_URL: "mock",
      REGISTRY_SERVICE_URL: "mock",
      INVENTORY_SERVICE_URL: "mock",
      SALES_SERVICE_URL: "mock",
      FINANCE_SERVICE_URL: "mock",
    })
    app = await buildApp(config, { logger: false })

    const loginRes = await app.inject({
      method: "POST",
      url: "/auth/login",
      payload: { email: "maria@comercio.local", password: "qualquer" },
    })
    expect(loginRes.statusCode).toBe(200)
    accessToken = (loginRes.json() as { accessToken: string }).accessToken
  })

  afterAll(async () => {
    await app.close()
  })

  it("serves health and OpenAPI docs without a token", async () => {
    const health = await app.inject({ method: "GET", url: "/healthcheck" })
    expect(health.statusCode).toBe(200)
    expect(health.json()).toMatchObject({
      status: "ok",
      service: "api-gateway",
    })

    const docs = await app.inject({ method: "GET", url: "/docs/json" })
    expect(docs.statusCode).toBe(200)
    const openapi = docs.json() as {
      paths: Record<string, unknown>
    }
    expect(openapi.paths["/healthcheck"]).toBeTruthy()
    expect(openapi.paths["/customers"]).toBeTruthy()
    expect(openapi.paths["/orders"]).toBeTruthy()
    expect(openapi.paths["/auth/login"]).toBeTruthy()
  })

  it("rejects protected stub routes without a bearer token", async () => {
    const res = await app.inject({ method: "GET", url: "/customers" })
    expect(res.statusCode).toBe(401)
    expect(res.json()).toEqual({
      error: {
        code: "unauthorized",
        message: "Informe um token válido.",
      },
    })
  })

  it("returns contract fixtures through the stub for each domain prefix", async () => {
    const headers = { authorization: `Bearer ${accessToken}` }

    const customers = await app.inject({
      method: "GET",
      url: "/customers",
      headers,
    })
    expect(customers.statusCode).toBe(200)
    expect(
      (customers.json() as { items: { id: string }[] }).items.map((i) => i.id),
    ).toEqual(expect.arrayContaining(["cus_maria", "cus_joao"]))

    const products = await app.inject({
      method: "GET",
      url: "/products",
      headers,
    })
    expect(products.statusCode).toBe(200)
    expect(
      (products.json() as { items: { id: string }[] }).items.map((i) => i.id),
    ).toEqual(expect.arrayContaining(["prd_pao", "prd_cafe", "prd_leite"]))

    const suppliers = await app.inject({
      method: "GET",
      url: "/suppliers",
      headers,
    })
    expect(suppliers.statusCode).toBe(200)
    expect(
      (suppliers.json() as { items: unknown[] }).items.length,
    ).toBeGreaterThan(0)

    const stocks = await app.inject({
      method: "GET",
      url: "/stocks",
      headers,
    })
    expect(stocks.statusCode).toBe(200)
    expect(
      (stocks.json() as { items: { productId: string; quantity: number }[] })
        .items,
    ).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ productId: "prd_leite", quantity: 15 }),
      ]),
    )

    const orders = await app.inject({
      method: "GET",
      url: "/orders",
      headers,
    })
    expect(orders.statusCode).toBe(200)
    expect(
      (orders.json() as { items: { id: string }[] }).items.map((i) => i.id),
    ).toEqual(expect.arrayContaining(["1041", "1042"]))

    const receivables = await app.inject({
      method: "GET",
      url: "/receivables",
      headers,
    })
    expect(receivables.statusCode).toBe(200)
    expect(
      (receivables.json() as { items: unknown[] }).items.length,
    ).toBeGreaterThan(0)
  })

  it("exposes first-access invitation routes from the stub", async () => {
    const valid = await app.inject({
      method: "GET",
      url: "/auth/invitations/convite-valido",
    })
    expect(valid.statusCode).toBe(200)
    expect(valid.json()).toMatchObject({
      valid: true,
      name: "João Lima",
      email: "joao@comercio.local",
    })

    const invalid = await app.inject({
      method: "GET",
      url: "/auth/invitations/token-invalido",
    })
    expect(invalid.statusCode).toBe(404)
    expect(invalid.json()).toMatchObject({
      error: { code: "invalid_token" },
    })
  })

  it("returns 404 not_found for paths outside the contract", async () => {
    const res = await app.inject({ method: "GET", url: "/unknown-route" })
    expect(res.statusCode).toBe(404)
    expect(res.json()).toEqual({
      error: {
        code: "not_found",
        message: "Recurso não encontrado.",
      },
    })
  })
})
