import cors from "@fastify/cors"
import httpProxy from "@fastify/http-proxy"
import swagger from "@fastify/swagger"
import swaggerUi from "@fastify/swagger-ui"
import Fastify, { type FastifyInstance } from "fastify"
import { verifyAccessToken, type AuthenticatedUser } from "./auth.js"
import type { GatewayConfig } from "./config.js"
import { errorBody } from "./errors.js"
import { createMockRouteHandler, loadMockHandler } from "./mock.js"
import { contractOpenApiPaths } from "./openapi.js"
import {
  extractBearerToken,
  isPublicRoute,
  matchServicePrefix,
  normalizePath,
  SERVICE_ROUTES,
} from "./routes.js"

declare module "fastify" {
  interface FastifyRequest {
    authenticatedUser?: AuthenticatedUser
  }
}

export interface BuildAppOptions {
  logger?: boolean
}

const TIMEOUT_ERROR_CODES = new Set([
  "ETIMEDOUT",
  "UND_ERR_HEADERS_TIMEOUT",
  "UND_ERR_CONNECT_TIMEOUT",
  "UND_ERR_BODY_TIMEOUT",
])

function isTimeoutError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false
  const err = error as { code?: unknown; cause?: { code?: unknown } }
  if (typeof err.code === "string" && TIMEOUT_ERROR_CODES.has(err.code)) {
    return true
  }
  if (
    typeof err.cause?.code === "string" &&
    TIMEOUT_ERROR_CODES.has(err.cause.code)
  ) {
    return true
  }
  return false
}

export async function buildApp(
  config: GatewayConfig,
  options: BuildAppOptions = {},
): Promise<FastifyInstance> {
  const app = Fastify({
    logger:
      options.logger === false
        ? false
        : {
            level: config.logLevel,
          },
  })

  await app.register(cors, {
    origin: config.corsOrigin,
    methods: ["GET", "POST", "PATCH", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Authorization", "Content-Type"],
  })

  await app.register(swagger, {
    openapi: {
      openapi: "3.1.0",
      info: {
        title: "ERP Lite API Gateway",
        description:
          "Entrada única do ERP Lite. Valida o JWT nas rotas protegidas e encaminha pelos prefixos do contrato v1 (/auth, /customers, /products, /suppliers, /stocks, /stock-movements, /orders, /receivables). Com MOCK_FALLBACK=true ou URL=mock, o prefixo responde pelas fixtures de contracts/mock.",
        version: "1.0.0",
      },
      components: {
        securitySchemes: {
          bearerAuth: {
            type: "http",
            scheme: "bearer",
            bearerFormat: "JWT",
          },
        },
      },
      paths: contractOpenApiPaths as Record<string, object>,
    },
    transform({ schema, url }) {
      // Proxy/stub handlers are registered without schemas; contract paths
      // come from contractOpenApiPaths above. Hide empty duplicates.
      if (matchServicePrefix(normalizePath(url))) {
        return {
          schema: {
            ...schema,
            hide: true,
          },
          url,
        }
      }
      return { schema, url }
    },
  })

  await app.register(swaggerUi, {
    routePrefix: "/docs",
  })

  app.setNotFoundHandler((_request, reply) => {
    return reply
      .code(404)
      .send(errorBody("not_found", "Recurso não encontrado."))
  })

  app.setErrorHandler((error, _request, reply) => {
    const fastifyError = error as { code?: string; statusCode?: number }

    if (fastifyError.code === "FST_ERR_CTP_INVALID_JSON_BODY") {
      return reply
        .code(400)
        .send(errorBody("invalid_json", "O corpo não é JSON."))
    }

    app.log.error({ err: error }, "Unhandled gateway error")
    const statusCode =
      fastifyError.statusCode && fastifyError.statusCode >= 400
        ? fastifyError.statusCode
        : 500

    return reply
      .code(statusCode)
      .send(errorBody("internal_error", "Erro interno no gateway."))
  })

  const healthSchema = {
    summary: "Verifica a disponibilidade do gateway",
    tags: ["Gateway"],
    response: {
      200: {
        type: "object",
        properties: {
          status: { type: "string" },
          service: { type: "string" },
          uptime: { type: "number" },
          timestamp: { type: "string" },
        },
        required: ["status", "service", "uptime", "timestamp"],
      },
    },
  }

  const healthHandler = async () => ({
    status: "ok",
    service: "api-gateway",
    uptime: Math.floor(process.uptime()),
    timestamp: new Date().toISOString(),
  })

  app.get("/healthcheck", { schema: healthSchema }, healthHandler)
  app.get("/health", { schema: healthSchema }, healthHandler)

  app.addHook("onRequest", async (request, reply) => {
    delete request.headers["x-user-id"]
    delete request.headers["x-user-email"]
    delete request.headers["x-user-name"]

    const pathname = normalizePath(request.url)
    if (!matchServicePrefix(pathname)) return
    if (isPublicRoute(request.method, pathname)) return

    const token = extractBearerToken(request.headers.authorization)
    if (!token) {
      return reply
        .code(401)
        .send(errorBody("unauthorized", "Informe um token válido."))
    }

    const user = await verifyAccessToken(token, config.jwt)
    if (!user) {
      return reply
        .code(401)
        .send(errorBody("unauthorized", "Informe um token válido."))
    }

    request.authenticatedUser = user
  })

  const usesMock = Object.values(config.services).some(
    (target) => target.mode === "mock",
  )
  const mockHandler = usesMock ? await loadMockHandler() : null
  const mockMethods = ["GET", "POST", "PATCH", "PUT", "DELETE"]

  for (const route of SERVICE_ROUTES) {
    const target = config.services[route.service]

    if (target.mode === "mock" && mockHandler) {
      const handler = createMockRouteHandler(route.service, config, mockHandler)
      app.route({ method: mockMethods, url: route.prefix, handler })
      app.route({ method: mockMethods, url: `${route.prefix}/*`, handler })
      continue
    }

    if (target.mode !== "proxy") continue

    await app.register(httpProxy, {
      upstream: target.url,
      prefix: route.prefix,
      rewritePrefix: route.prefix,
      http2: false,
      undici: {
        headersTimeout: config.upstreamTimeoutMs,
        bodyTimeout: config.upstreamTimeoutMs,
        connectTimeout: config.upstreamTimeoutMs,
      },
      replyOptions: {
        rewriteRequestHeaders(request, headers) {
          const forwarded = { ...headers }
          delete forwarded["x-user-id"]
          delete forwarded["x-user-email"]
          delete forwarded["x-user-name"]

          if (request.authenticatedUser) {
            forwarded["x-user-id"] = request.authenticatedUser.id
            if (request.authenticatedUser.email) {
              forwarded["x-user-email"] = request.authenticatedUser.email
            }
            if (request.authenticatedUser.name) {
              forwarded["x-user-name"] = request.authenticatedUser.name
            }
          }
          return forwarded
        },
        onError(reply, { error }) {
          reply.log.error(
            { err: error, service: route.service, prefix: route.prefix },
            "Upstream service request failed",
          )
          if (isTimeoutError(error)) {
            return reply
              .code(504)
              .send(
                errorBody(
                  "service_unavailable",
                  "O serviço demorou para responder.",
                ),
              )
          }
          return reply
            .code(502)
            .send(
              errorBody(
                "service_unavailable",
                "Serviço indisponível no momento.",
              ),
            )
        },
      },
    })
  }

  return app
}
