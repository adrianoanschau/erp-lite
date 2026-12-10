export type ServiceName =
  "identity" | "registry" | "inventory" | "sales" | "finance"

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
  upstreamTimeoutMs: number
  services: Record<ServiceName, string>
}

export const DEV_DEFAULT_JWT_SECRET = "dev-only-jwt-secret-change-me"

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

function parseServiceUrl(
  name: string,
  raw: string | undefined,
  fallback: string,
): string {
  const value = (raw?.trim() || fallback).replace(/\/+$/, "")
  let parsed: URL
  try {
    parsed = new URL(value)
  } catch {
    throw new Error(`Invalid ${name} URL: "${value}".`)
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error(`Invalid ${name} protocol: "${parsed.protocol}".`)
  }
  return value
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
    upstreamTimeoutMs: parsePositiveInt(
      "UPSTREAM_TIMEOUT_MS",
      env.UPSTREAM_TIMEOUT_MS,
      10_000,
    ),
    services: {
      identity: parseServiceUrl(
        "IDENTITY_SERVICE_URL",
        env.IDENTITY_SERVICE_URL,
        "http://localhost:8081",
      ),
      registry: parseServiceUrl(
        "REGISTRY_SERVICE_URL",
        env.REGISTRY_SERVICE_URL,
        "http://localhost:8082",
      ),
      inventory: parseServiceUrl(
        "INVENTORY_SERVICE_URL",
        env.INVENTORY_SERVICE_URL,
        "http://localhost:8083",
      ),
      sales: parseServiceUrl(
        "SALES_SERVICE_URL",
        env.SALES_SERVICE_URL,
        "http://localhost:8084",
      ),
      finance: parseServiceUrl(
        "FINANCE_SERVICE_URL",
        env.FINANCE_SERVICE_URL,
        "http://localhost:8085",
      ),
    },
  }
}
