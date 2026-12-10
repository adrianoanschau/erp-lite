import type { ServiceName } from "./config.js"

export interface ServiceRoute {
  prefix: string
  service: ServiceName
}

export const SERVICE_ROUTES: readonly ServiceRoute[] = [
  { prefix: "/auth", service: "identity" },
  { prefix: "/customers", service: "registry" },
  { prefix: "/products", service: "registry" },
  { prefix: "/suppliers", service: "registry" },
  { prefix: "/stocks", service: "inventory" },
  { prefix: "/stock-movements", service: "inventory" },
  { prefix: "/orders", service: "sales" },
  { prefix: "/receivables", service: "finance" },
] as const

const INVITATION_TOKEN_PATH = /^\/auth\/invitations\/[^/]+$/

export function normalizePath(rawUrl: string): string {
  const withoutQuery = rawUrl.split("?")[0] ?? "/"
  if (withoutQuery.length > 1 && withoutQuery.endsWith("/")) {
    return withoutQuery.slice(0, -1)
  }
  return withoutQuery || "/"
}

export function matchServicePrefix(pathname: string): ServiceRoute | null {
  for (const route of SERVICE_ROUTES) {
    if (pathname === route.prefix || pathname.startsWith(`${route.prefix}/`)) {
      return route
    }
  }
  return null
}

export function isPublicRoute(method: string, pathname: string): boolean {
  const verb = method.toUpperCase()
  if (verb === "OPTIONS") return true
  if (
    verb === "GET" &&
    (pathname === "/health" || pathname === "/healthcheck")
  ) {
    return true
  }
  if (
    verb === "GET" &&
    (pathname === "/docs" || pathname.startsWith("/docs/"))
  ) {
    return true
  }
  if (verb === "POST" && pathname === "/auth/login") return true
  if (
    (verb === "GET" || verb === "POST") &&
    INVITATION_TOKEN_PATH.test(pathname)
  ) {
    return true
  }
  return false
}

export function extractBearerToken(
  authorizationHeader: string | string[] | undefined,
): string | null {
  if (typeof authorizationHeader !== "string") return null
  const match = authorizationHeader.match(/^Bearer\s+(\S+)$/i)
  return match?.[1] ?? null
}
