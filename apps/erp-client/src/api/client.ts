import { clearToken } from "../auth/session"

const base = import.meta.env.VITE_API_BASE_URL ?? ""

export type ApiErrorBody = {
  error?: {
    code?: string
    message?: string
    field?: string
  }
}

export class ApiError extends Error {
  status: number
  body: ApiErrorBody | null

  constructor(status: number, body: ApiErrorBody | null) {
    super(body?.error?.message ?? "A chamada falhou.")
    this.name = "ApiError"
    this.status = status
    this.body = body
  }
}

type RequestOptions = {
  method?: string
  body?: unknown
}

export async function api<T>(
  path: string,
  { method = "GET", body }: RequestOptions = {},
): Promise<T | null> {
  const token = localStorage.getItem("erp-token")
  const headers: Record<string, string> = {}
  if (body !== undefined) headers["Content-Type"] = "application/json"
  if (token) headers.Authorization = `Bearer ${token}`

  const response = await fetch(`${base}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  })

  if (response.status === 204) return null

  if (response.status === 401 && token && path !== "/auth/login") {
    clearToken()
    window.location.assign("/login")
    return null
  }

  const payload: unknown = await response.json().catch(() => null)
  if (!response.ok) {
    const errorBody =
      payload && typeof payload === "object" ? (payload as ApiErrorBody) : null
    throw new ApiError(response.status, errorBody)
  }
  return payload as T
}
