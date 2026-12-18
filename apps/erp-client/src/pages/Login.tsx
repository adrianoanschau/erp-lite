import { useState } from "react"
import type { SubmitEvent } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { Info } from "lucide-react"
import { api } from "../api/client"
import AuthPage from "../components/AuthPage"
import Button from "../components/ui/Button"
import Field from "../components/ui/Field"
import { setToken } from "../auth/session"

type LocationState = {
  from?: { pathname: string }
  passwordCreated?: boolean
} | null

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const location = useLocation()
  const state = location.state as LocationState
  const from = state?.from?.pathname ?? "/"

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const session = await api<{ accessToken: string; tokenType: string }>(
        "/auth/login",
        {
          method: "POST",
          body: { email, password },
        },
      )

      if (!session?.accessToken) {
        throw new Error("Não foi possível iniciar sua sessão. Tente novamente.")
      }

      setToken(session.accessToken)
      navigate(from, { replace: true })
    } catch (loginError) {
      setError(
        loginError instanceof Error
          ? loginError.message
          : "Não foi possível entrar. Tente novamente.",
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <AuthPage>
      <h1 className="text-title font-semibold">Entrar</h1>
      <p className="mt-1 text-sm text-ink-muted">
        Acesse sua conta para continuar.
      </p>

      <form className="mt-8 flex flex-col gap-5" onSubmit={handleSubmit}>
        {state?.passwordCreated && (
          <div
            role="status"
            className="flex items-start gap-2 rounded-md border border-action/30 bg-action-subtle px-4 py-3 text-sm font-medium text-ink"
          >
            <Info size={16} aria-hidden="true" className="mt-0.5 shrink-0 text-action-text" />
            Senha criada. Entre com seu e-mail e a senha nova.
          </div>
        )}

        <Field
          label="E-mail"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="Digite seu e-mail"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          required
          disabled={loading}
        />
        <Field
          label="Senha"
          type="password"
          name="password"
          autoComplete="current-password"
          placeholder="Digite sua senha"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          required
          disabled={loading}
        />

        {error && (
          <p
            role="alert"
            className="rounded-md border border-alert bg-alert-subtle px-3 py-2 text-sm text-alert"
          >
            {error}
          </p>
        )}

        <Button
          type="submit"
          loading={loading}
          className="w-full hover:bg-action-hover cursor-pointer"
        >
          {loading ? "Entrando..." : "Entrar"}
        </Button>
      </form>
    </AuthPage>
  )
}
