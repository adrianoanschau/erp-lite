import { useId } from "react"
import type { InputHTMLAttributes } from "react"

type FieldProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  error?: string
}

export default function Field({ label, error, id, required, className, ...props }: FieldProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const errorId = `${inputId}-erro`

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={inputId} className="flex items-center gap-1 text-sm font-medium">
        {required && (
          <span aria-hidden="true" className="text-alert">
            *
          </span>
        )}
        {label}
        {required && <span className="sr-only"> (obrigatório)</span>}
      </label>
      <input
        id={inputId}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : undefined}
        className={`h-11 rounded-md border bg-surface px-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action ${
          error ? "border-alert" : "border-line-strong"
        } ${className ?? ""}`}
        {...props}
      />
      {error && (
        <p id={errorId} className="text-sm text-alert">
          {error}
        </p>
      )}
    </div>
  )
}
