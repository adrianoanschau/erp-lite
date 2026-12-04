const base = import.meta.env.VITE_API_BASE_URL ?? ""

export class ApiError extends Error {
  constructor(status, body) {
    super(body?.error?.message ?? "A chamada falhou.")
    this.status = status
    this.body = body
  }
}

export async function api(path, { method = "GET", body } = {}) {
  const token = localStorage.getItem("erp-token")
  const headers = {}
  if (body !== undefined) headers["Content-Type"] = "application/json"
  if (token) headers.Authorization = `Bearer ${token}`

  const response = await fetch(`${base}${path}`, {
    method,
    headers,
    body: body === undefined ? undefined : JSON.stringify(body),
  })

  if (response.status === 204) return null

  const payload = await response.json().catch(() => null)
  if (!response.ok) throw new ApiError(response.status, payload)
  return payload
}
