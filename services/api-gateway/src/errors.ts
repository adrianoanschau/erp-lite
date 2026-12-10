export type ApiErrorCode =
  | "validation"
  | "invalid_credentials"
  | "unauthorized"
  | "invalid_token"
  | "invalid_json"
  | "not_found"
  | "insufficient_stock"
  | "payment_failed"
  | "service_unavailable"
  | "internal_error"

export interface ApiErrorBody {
  error: {
    code: ApiErrorCode
    message: string
    field?: string
  }
}

export function errorBody(
  code: ApiErrorCode,
  message: string,
  field?: string,
): ApiErrorBody {
  if (field) {
    return { error: { code, message, field } }
  }
  return { error: { code, message } }
}
