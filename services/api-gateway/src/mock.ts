import { existsSync } from "node:fs"
import { dirname, resolve } from "node:path"
import { pathToFileURL } from "node:url"
import type { FastifyReply, FastifyRequest } from "fastify"
import { signAccessToken, type AuthenticatedUser } from "./auth"
import type { GatewayConfig, ServiceName } from "./config"
import { normalizePath } from "./routes"

export interface MockResponse {
  status: number
  body: unknown
}

export type MockHandler = (
  method: string,
  urlString: string,
  rawBody: string,
  headers?: Record<string, string | undefined>,
) => MockResponse

const MOCK_INTERNAL_AUTH_HEADER = {
  authorization: "Bearer mock-access-token",
}

let cachedMockHandler: MockHandler | null = null

export async function loadMockHandler(): Promise<MockHandler> {
  if (cachedMockHandler) return cachedMockHandler

  const currentDir = dirname(__filename)
  const mockPath = resolve(currentDir, "../../../contracts/mock/handler.mjs")
  if (!existsSync(mockPath)) {
    throw new Error(
      `Contract mock handler not found at "${mockPath}". Disable mock mode or ensure contracts/mock is available.`,
    )
  }

  // handler.mjs is ESM; load it via dynamic import from CommonJS.
  const mod = (await import(pathToFileURL(mockPath).href)) as {
    handleMock?: MockHandler
  }
  if (typeof mod.handleMock !== "function") {
    throw new Error(`Invalid contract mock module at "${mockPath}".`)
  }

  cachedMockHandler = mod.handleMock
  return cachedMockHandler
}

function serializeBody(body: unknown): string {
  if (body == null) return ""
  if (typeof body === "string") return body
  return JSON.stringify(body)
}

function readMockUser(handleMock: MockHandler): AuthenticatedUser {
  const meResult = handleMock("GET", "/auth/me", "", MOCK_INTERNAL_AUTH_HEADER)
  const record =
    meResult.body && typeof meResult.body === "object"
      ? (meResult.body as { id?: unknown; email?: unknown; name?: unknown })
      : null

  const id =
    typeof record?.id === "string" && record.id.trim().length > 0
      ? record.id.trim()
      : "usr_mock"
  const user: AuthenticatedUser = { id }
  if (typeof record?.email === "string" && record.email.trim().length > 0) {
    user.email = record.email.trim()
  }
  if (typeof record?.name === "string" && record.name.trim().length > 0) {
    user.name = record.name.trim()
  }
  return user
}

export function createMockRouteHandler(
  service: ServiceName,
  config: GatewayConfig,
  handleMock: MockHandler,
) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    const rawBody = serializeBody(request.body)
    const headers = request.authenticatedUser ? MOCK_INTERNAL_AUTH_HEADER : {}
    const result = handleMock(request.method, request.url, rawBody, headers)

    if (
      service === "identity" &&
      request.method.toUpperCase() === "POST" &&
      normalizePath(request.url) === "/auth/login" &&
      result.status === 200
    ) {
      const mockUser = readMockUser(handleMock)
      const accessToken = await signAccessToken(mockUser, config.jwt)
      return reply.code(200).send({
        accessToken,
        tokenType: "Bearer",
      })
    }

    if (result.status === 204 || result.body == null) {
      return reply.code(result.status).send()
    }

    return reply.code(result.status).send(result.body)
  }
}
