import { createServer, type IncomingMessage, type Server } from "node:http"
import type { AddressInfo } from "node:net"
import type { FastifyInstance } from "fastify"
import { SignJWT } from "jose"
import { afterAll, beforeAll, describe, expect, it } from "vitest"
import { buildApp } from "../src/app.js"
import { loadConfig } from "../src/config.js"

const JWT_SECRET = "integration-test-jwt-secret"

interface RecordedRequest {
  service: string
  method: string
  url: string
  headers: Record<string, string | string[] | undefined>
  body: unknown
}

async function readJsonBody(req: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = []
  for await (const chunk of req) {
    chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk))
  }
  if (chunks.length === 0) return null
  const text = Buffer.concat(chunks).toString("utf8")
  try {
    return JSON.parse(text)
  } catch {
    return text
  }
}

async function startStubService(
  serviceName: string,
): Promise<{ server: Server; url: string }> {
  const server = createServer(async (req, res) => {
    const body = await readJsonBody(req)
    const payload: RecordedRequest = {
      service: serviceName,
      method: req.method ?? "GET",
      url: req.url ?? "/",
      headers: req.headers,
      body,
    }

    if (req.url === "/auth/logout" && req.method === "POST") {
      res.statusCode = 204
      res.end()
      return
    }

    const status = req.method === "POST" && req.url === "/orders" ? 201 : 200
    res.statusCode = status
    res.setHeader("content-type", "application/json; charset=utf-8")
    res.end(JSON.stringify(payload))
  })

  await new Promise<void>((resolve) => {
    server.listen(0, "127.0.0.1", () => resolve())
  })

  const address = server.address() as AddressInfo
  return { server, url: `http://127.0.0.1:${address.port}` }
}

async function createToken(
  claims: Record<string, unknown> = {
    sub: "usr_maria",
    email: "maria@comercio.local",
    name: "Maria Souza",
  },
  secret = JWT_SECRET,
): Promise<string> {
  return new SignJWT(claims)
    .setProtectedHeader({ alg: "HS256" })
    .setExpirationTime("1h")
    .sign(new TextEncoder().encode(secret))
}

describe("api-gateway app", () => {
  const servers: Server[] = []
  let app: FastifyInstance
  let validToken: string

  beforeAll(async () => {
    const identity = await startStubService("identity")
    const registry = await startStubService("registry")
    const inventory = await startStubService("inventory")
    const sales = await startStubService("sales")
    const finance = await startStubService("finance")
    servers.push(
      identity.server,
      registry.server,
      inventory.server,
      sales.server,
      finance.server,
    )

    const config = loadConfig({
      JWT_SECRET,
      CORS_ORIGIN: "http://localhost:5173",
      IDENTITY_SERVICE_URL: identity.url,
      REGISTRY_SERVICE_URL: registry.url,
      INVENTORY_SERVICE_URL: inventory.url,
      SALES_SERVICE_URL: sales.url,
      FINANCE_SERVICE_URL: finance.url,
    })

    app = await buildApp(config, { logger: false })
    validToken = await createToken()
  })

  afterAll(async () => {
    await app.close()
    await Promise.all(
      servers.map(
        (server) =>
          new Promise<void>((resolve, reject) => {
            server.close((err) => (err ? reject(err) : resolve()))
          }),
      ),
    )
  })

  it("responds 200 on GET /healthcheck and GET /health without authentication", async () => {
    for (const url of ["/healthcheck", "/health"]) {
      const res = await app.inject({ method: "GET", url })
      expect(res.statusCode).toBe(200)
      expect(res.json()).toMatchObject({
        status: "ok",
        service: "api-gateway",
      })
      expect(typeof (res.json() as { uptime: unknown }).uptime).toBe("number")
    }
  })

  it("exposes OpenAPI JSON at GET /docs/json without authentication", async () => {
    const res = await app.inject({ method: "GET", url: "/docs/json" })
    expect(res.statusCode).toBe(200)
    const spec = res.json() as { info: { title: string } }
    expect(spec.info.title).toBe("ERP Lite API Gateway")
  })

  it("forwards public auth routes without JWT and strips spoofed user headers", async () => {
    const loginRes = await app.inject({
      method: "POST",
      url: "/auth/login",
      headers: {
        "content-type": "application/json",
        "x-user-id": "spoofed",
      },
      payload: { email: "maria@comercio.local", password: "secret" },
    })

    expect(loginRes.statusCode).toBe(200)
    const loginBody = loginRes.json() as RecordedRequest
    expect(loginBody.service).toBe("identity")
    expect(loginBody.url).toBe("/auth/login")
    expect(loginBody.body).toEqual({
      email: "maria@comercio.local",
      password: "secret",
    })
    expect(loginBody.headers["x-user-id"]).toBeUndefined()

    const checkInvite = await app.inject({
      method: "GET",
      url: "/auth/invitations/convite-valido",
    })
    expect(checkInvite.statusCode).toBe(200)
    expect((checkInvite.json() as RecordedRequest).service).toBe("identity")

    const acceptInvite = await app.inject({
      method: "POST",
      url: "/auth/invitations/convite-valido",
      payload: { password: "nova-senha" },
    })
    expect(acceptInvite.statusCode).toBe(200)
    expect((acceptInvite.json() as RecordedRequest).service).toBe("identity")
  })

  it("rejects protected auth and domain routes without a valid Bearer token", async () => {
    const protectedRequests = [
      { method: "GET" as const, url: "/auth/me" },
      { method: "POST" as const, url: "/auth/logout" },
      { method: "POST" as const, url: "/auth/invitations" },
      { method: "GET" as const, url: "/customers" },
      { method: "GET" as const, url: "/products" },
      { method: "GET" as const, url: "/suppliers" },
      { method: "GET" as const, url: "/stocks" },
      { method: "POST" as const, url: "/stock-movements" },
      { method: "GET" as const, url: "/orders" },
      { method: "GET" as const, url: "/receivables" },
    ]

    for (const req of protectedRequests) {
      const res = await app.inject(req)
      expect(res.statusCode).toBe(401)
      expect(res.json()).toEqual({
        error: {
          code: "unauthorized",
          message: "Informe um token válido.",
        },
      })
    }
  })

  it("rejects requests with an invalid JWT", async () => {
    const wrongSecretToken = await createToken(
      { sub: "usr_maria" },
      "wrong-secret",
    )

    const res = await app.inject({
      method: "GET",
      url: "/customers",
      headers: { authorization: `Bearer ${wrongSecretToken}` },
    })

    expect(res.statusCode).toBe(401)
    expect(res.json()).toEqual({
      error: {
        code: "unauthorized",
        message: "Informe um token válido.",
      },
    })
  })

  it("routes every contract prefix to its upstream with verified user headers", async () => {
    const cases: Array<{
      method: "GET" | "POST" | "PATCH"
      url: string
      expectedService: string
      expectedStatus?: number
      payload?: Record<string, unknown>
    }> = [
      { method: "GET", url: "/auth/me", expectedService: "identity" },
      {
        method: "POST",
        url: "/auth/invitations",
        expectedService: "identity",
        payload: { name: "João Lima", email: "joao@comercio.local" },
      },
      {
        method: "GET",
        url: "/customers?status=active",
        expectedService: "registry",
      },
      {
        method: "PATCH",
        url: "/products/prd_pao",
        expectedService: "registry",
        payload: { status: "inactive" },
      },
      { method: "GET", url: "/suppliers", expectedService: "registry" },
      { method: "GET", url: "/stocks", expectedService: "inventory" },
      {
        method: "POST",
        url: "/stock-movements",
        expectedService: "inventory",
        payload: {
          type: "in",
          productId: "prd_leite",
          quantity: 20,
          origin: "purchase",
        },
      },
      {
        method: "POST",
        url: "/orders",
        expectedService: "sales",
        expectedStatus: 201,
        payload: {
          customerId: "cus_maria",
          items: [{ productId: "prd_pao", quantity: 12 }],
        },
      },
      {
        method: "POST",
        url: "/receivables/rcv_1041/pay",
        expectedService: "finance",
      },
    ]

    for (const testCase of cases) {
      const res = await app.inject({
        method: testCase.method,
        url: testCase.url,
        headers: {
          authorization: `Bearer ${validToken}`,
          "x-user-id": "spoofed-id",
        },
        payload: testCase.payload,
      })

      expect(res.statusCode).toBe(testCase.expectedStatus ?? 200)
      const forwarded = res.json() as RecordedRequest
      expect(forwarded.service).toBe(testCase.expectedService)
      expect(forwarded.method).toBe(testCase.method)
      expect(forwarded.url).toBe(testCase.url)
      expect(forwarded.headers["x-user-id"]).toBe("usr_maria")
      expect(forwarded.headers["x-user-email"]).toBe("maria@comercio.local")
      expect(forwarded.headers["x-user-name"]).toBe("Maria Souza")
    }
  })

  it("preserves 204 No Content from upstream", async () => {
    const res = await app.inject({
      method: "POST",
      url: "/auth/logout",
      headers: { authorization: `Bearer ${validToken}` },
    })

    expect(res.statusCode).toBe(204)
    expect(res.body).toBe("")
  })

  it("returns 404 in contract error format for unknown routes", async () => {
    const res = await app.inject({ method: "GET", url: "/nao-existe" })
    expect(res.statusCode).toBe(404)
    expect(res.json()).toEqual({
      error: {
        code: "not_found",
        message: "Recurso não encontrado.",
      },
    })
  })

  it("handles CORS preflight requests for allowed origin", async () => {
    const res = await app.inject({
      method: "OPTIONS",
      url: "/customers",
      headers: {
        origin: "http://localhost:5173",
        "access-control-request-method": "POST",
        "access-control-request-headers": "authorization,content-type",
      },
    })

    expect(res.statusCode).toBe(204)
    expect(res.headers["access-control-allow-origin"]).toBe(
      "http://localhost:5173",
    )
  })

  it("returns 502 in contract error format when an upstream service is unreachable", async () => {
    const unreachableConfig = loadConfig({
      JWT_SECRET,
      REGISTRY_SERVICE_URL: "http://127.0.0.1:1",
    })
    const unreachableApp = await buildApp(unreachableConfig, { logger: false })

    try {
      const res = await unreachableApp.inject({
        method: "GET",
        url: "/customers",
        headers: { authorization: `Bearer ${validToken}` },
      })

      expect(res.statusCode).toBe(502)
      expect(res.json()).toEqual({
        error: {
          code: "service_unavailable",
          message: "Serviço indisponível no momento.",
        },
      })
    } finally {
      await unreachableApp.close()
    }
  })
})
