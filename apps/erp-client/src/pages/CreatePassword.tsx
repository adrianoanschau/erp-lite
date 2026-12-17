import { useEffect, useState } from "react"
import type { SubmitEvent } from "react"
import { Link, useNavigate, useParams } from "react-router-dom"
import { Loader2 } from "lucide-react"
import { api, ApiError } from "../api/client"
import AuthPage from "../components/AuthPage"
import Button from "../components/ui/Button"
import Field from "../components/ui/Field"

// Contrato v1: GET e POST /auth/invitations/{token}
type Invitation = { valid: boolean; name: string; email: string }

// loading: conferindo o link · valid: mostra o formulário
// invalid: link usado ou vencido · error: falha de rede ao conferir
type Status = "loading" | "valid" | "invalid" | "error"

type FieldErrors = { password?: string; confirm?: string }

const MIN_PASSWORD_LENGTH = 8

export default function CreatePassword() {
  const { token = "" } = useParams()
  const navigate = useNavigate()

  const [status, setStatus] = useState<Status>("loading")
  const [attempt, setAttempt] = useState(0)
  const [invitation, setInvitation] = useState<Invitation | null>(null)

  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [submitting, setSubmitting] = useState(false)
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [submitError, setSubmitError] = useState<string | null>(null)

  const path = `/auth/invitations/${encodeURIComponent(token)}`

  // Confere se o link ainda serve assim que a tela abre.
  useEffect(() => {
    let cancelled = false
    setStatus("loading")

    api<Invitation>(path)
      .then((data) => {
        if (cancelled) return
        if (data?.valid) {
          setInvitation(data)
          setStatus("valid")
        } else {
          setStatus("invalid")
        }
      })
      .catch((error) => {
        if (cancelled) return
        setStatus(error instanceof ApiError && error.status === 404 ? "invalid" : "error")
      })

    return () => {
      cancelled = true
    }
  }, [path, attempt])

  function missingInPassword(password: string): string[] {
    const missing: string[] = []
    if (password.length < MIN_PASSWORD_LENGTH)
      missing.push(`pelo menos ${MIN_PASSWORD_LENGTH} caracteres`)
    if (!/\p{Ll}/u.test(password)) missing.push("uma letra minúscula")
    if (!/\p{Lu}/u.test(password)) missing.push("uma letra maiúscula")
    if (!/[^\p{L}\p{N}\s]/u.test(password)) missing.push("um símbolo")
    return missing
  }

  function joinWithAnd(items: string[]): string {
    if (items.length <= 1) return items.join("")
    return `${items.slice(0, -1).join(", ")} e ${items[items.length - 1]}`
  }

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    if (submitting) return

    const errors: FieldErrors = {}
    const missing = missingInPassword(password)
    if (!password) errors.password = "Informe a senha."
    else if (missing.length > 0)
    errors.password = `A senha precisa ter ${joinWithAnd(missing)}.`
    if (!confirm) errors.confirm = "Confirme a senha."
    else if (confirm !== password) errors.confirm = "As senhas não são iguais."

    setFieldErrors(errors)
    setSubmitError(null)
    if (Object.keys(errors).length > 0) return

    setSubmitting(true)
    try {
      await api(path, { method: "POST", body: { password } })
      // Senha gravada (204). O login mostra o aviso de que deu certo.
      navigate("/login", { replace: true, state: { passwordCreated: true } })
    } catch (error) {
      // Texto da interface, sem código técnico nem resposta bruta da API.
      if (error instanceof ApiError && error.body?.error?.code === "invalid_token") {
        setStatus("invalid")
      } else if (error instanceof ApiError && error.body?.error?.field === "password") {
        setFieldErrors({ password: error.body.error.message })
      } else if (error instanceof ApiError) {
        setSubmitError("Não foi possível criar a senha. Confira os dados e tente de novo.")
      } else {
        setSubmitError("Não foi possível criar a senha. Verifique a conexão e tente de novo.")
      }
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <AuthPage>
      {status === "loading" && (
        <div role="status" className="flex items-center gap-3 text-ink-muted">
          <Loader2 size={20} aria-hidden="true" className="animate-spin motion-reduce:animate-none" />
          Verificando o convite...
        </div>
      )}

      {status === "invalid" && (
        <div className="flex flex-col gap-6">
          <div>
            <h1 className="text-title font-semibold">Este link não serve mais</h1>
            <p className="mt-1 text-sm text-ink-muted">
              O link já foi usado ou venceu. Peça um novo convite a quem convidou você.
            </p>
          </div>
          <Link
            to="/login"
            className="inline-flex h-11 items-center justify-center rounded-md border border-line-strong bg-surface px-4 text-base font-medium text-ink hover:bg-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-action"
          >
            Ir para o login
          </Link>
        </div>
      )}

      {status === "error" && (
        <div className="flex flex-col gap-6">
          <div>
            <h1 className="text-title font-semibold">Não foi possível abrir o convite</h1>
            <p className="mt-1 text-sm text-ink-muted">Verifique a conexão e tente de novo.</p>
          </div>
          <Button className="w-full" onClick={() => setAttempt((n) => n + 1)}>
            Tentar de novo
          </Button>
        </div>
      )}

      {status === "valid" && invitation && (
        <>
          <h1 className="text-title font-semibold">Criar senha</h1>
          <p className="mt-1 text-sm text-ink-muted">
            Olá, {invitation.name}. Escolha uma senha para entrar com {invitation.email}.
            Use pelo menos 8 caracteres, com letra minúscula, letra maiúscula e símbolo.
          </p>

          <form className="mt-8 flex flex-col gap-5" onSubmit={handleSubmit} noValidate>
            <Field
              label="Senha"
              type="password"
              name="password"
              autoComplete="new-password"
              placeholder="Digite uma senha"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              error={fieldErrors.password}
              required
              disabled={submitting}
            />
            <Field
              label="Confirmar senha"
              type="password"
              name="confirm"
              autoComplete="new-password"
              placeholder="Digite a senha de novo"
              value={confirm}
              onChange={(event) => setConfirm(event.target.value)}
              error={fieldErrors.confirm}
              required
              disabled={submitting}
            />

            {submitError && (
              <p
                role="alert"
                className="rounded-md border border-alert bg-alert-subtle px-3 py-2 text-sm text-alert"
              >
                {submitError}
              </p>
            )}

            <Button type="submit" loading={submitting} className="w-full">
              Criar senha
            </Button>
          </form>
        </>
      )}
    </AuthPage>
  )
}
