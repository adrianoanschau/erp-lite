export type ServiceName =
  "identity" | "registry" | "inventory" | "sales" | "finance"

export type ServiceTarget = { mode: "proxy"; url: string } | { mode: "mock" }

export interface JwtConfig {
  secret: string
  issuer?: string
  audience?: string
}

export interface GatewayConfig {
  host: string
  port: number
  logLevel: string
  corsOrigin: boolean | string[]
  jwt: JwtConfig
  usingDefaultJwtSecret: boolean
  mockFallback: boolean
  upstreamTimeoutMs: number
  services: Record<ServiceName, ServiceTarget>
}

export const DEV_DEFAULT_JWT_SECRET =
  "dev-only-jwt-secret-change-me-at-least-32-bytes"

function parsePort(raw: string | undefined, fallback: number): number {
  if (!raw) return fallback
  const port = Number(raw)
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error(
      `Invalid PORT value: "${raw}". Expected an integer 1-65535.`,
    )
  }
  return port
}

function parsePositiveInt(
  name: string,
  raw: string | undefined,
  fallback: number,
): number {
  if (!raw) return fallback
  const value = Number(raw)
  if (!Number.isInteger(value) || value <= 0) {
    throw new Error(
      `Invalid ${name} value: "${raw}". Expected a positive integer.`,
    )
  }
  return value
}

function parseBoolean(
  name: string,
  raw: string | undefined,
  fallback: boolean,
): boolean {
  const value = raw?.trim().toLowerCase()
  if (!value) return fallback
  if (value === "true" || value === "1") return true
  if (value === "false" || value === "0") return false
  throw new Error(`Invalid ${name} value: "${raw}". Expected true or false.`)
}

function parseServiceTarget(
  name: string,
  raw: string | undefined,
  fallbackUrl: string,
  mockFallback: boolean,
): ServiceTarget {
  const trimmed = raw?.trim()
  if (!trimmed) {
    return mockFallback ? { mode: "mock" } : { mode: "proxy", url: fallbackUrl }
  }
  if (trimmed.toLowerCase() === "mock") {
    return { mode: "mock" }
  }

  const value = trimmed.replace(/\/+$/, "")
  let parsed: URL
  try {
    parsed = new URL(value)
  } catch {
    throw new Error(`Invalid ${name} URL: "${value}".`)
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error(`Invalid ${name} protocol: "${parsed.protocol}".`)
  }
  return { mode: "proxy", url: value }
}

function parseCorsOrigin(raw: string | undefined): boolean | string[] {
  const value = raw?.trim()
  if (!value) return ["http://localhost:5173"]
  if (value === "*") return true
  const origins = value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
  return origins.length > 0 ? origins : ["http://localhost:5173"]
}

export function loadConfig(
  env: Record<string, string | undefined> = process.env,
): GatewayConfig {
  const isProduction = env.NODE_ENV === "production"
  const rawSecret = env.JWT_SECRET?.trim()

  if (isProduction && !rawSecret) {
    throw new Error("JWT_SECRET is required when NODE_ENV=production.")
  }

  const secret = rawSecret || DEV_DEFAULT_JWT_SECRET
  const usingDefaultJwtSecret = !rawSecret
  const mockFallback = parseBoolean("MOCK_FALLBACK", env.MOCK_FALLBACK, false)

  const issuer = env.JWT_ISSUER?.trim() || undefined
  const audience = env.JWT_AUDIENCE?.trim() || undefined

  return {
    host: env.HOST?.trim() || "0.0.0.0",
    port: parsePort(env.PORT, 3000),
    logLevel: env.LOG_LEVEL?.trim() || "info",
    corsOrigin: parseCorsOrigin(env.CORS_ORIGIN),
    jwt: {
      secret,
      ...(issuer ? { issuer } : {}),
      ...(audience ? { audience } : {}),
    },
    usingDefaultJwtSecret,
    mockFallback,
    upstreamTimeoutMs: parsePositiveInt(
      "UPSTREAM_TIMEOUT_MS",
      env.UPSTREAM_TIMEOUT_MS,
      10_000,
    ),
    services: {
      identity: parseServiceTarget(
        "IDENTITY_SERVICE_URL",
        env.IDENTITY_SERVICE_URL,
        "http://localhost:8081",
        mockFallback,
      ),
      registry: parseServiceTarget(
        "REGISTRY_SERVICE_URL",
        env.REGISTRY_SERVICE_URL,
        "http://localhost:8082",
        mockFallback,
      ),
      inventory: parseServiceTarget(
        "INVENTORY_SERVICE_URL",
        env.INVENTORY_SERVICE_URL,
        "http://localhost:8083",
        mockFallback,
      ),
      sales: parseServiceTarget(
        "SALES_SERVICE_URL",
        env.SALES_SERVICE_URL,
        "http://localhost:8084",
        mockFallback,
      ),
      finance: parseServiceTarget(
        "FINANCE_SERVICE_URL",
        env.FINANCE_SERVICE_URL,
        "http://localhost:8085",
        mockFallback,
      ),
    },
  }
}
