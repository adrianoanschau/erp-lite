import { useState } from "react"
import type { SubmitEvent } from "react"
import { useNavigate, useLocation } from "react-router-dom"
import { api } from "../api/client"
import Button from "../components/ui/Button"
import Field from "../components/ui/Field"
import Logo from "../components/Logo"
import { setToken } from "../auth/session"

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  type LocationState = { from?: { pathname: string } } | null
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
    <main className="min-h-screen bg-canvas font-sans md:h-screen">
      <div className="flex min-h-screen w-full flex-col overflow-hidden bg-surface md:h-full md:min-h-0 md:flex-row">
        <section
          className="relative flex min-h-70 flex-col overflow-hidden px-6 pb-12 pt-8 text-on-action md:w-1/2 md:justify-center md:px-12 md:py-12"
          style={{
            background:
              "linear-gradient(135deg, var(--sidebar-from), var(--sidebar-to))",
          }}
        >
          <div className="flex items-center gap-3">
            <Logo inverted />
            <span className="font-mark text-lg font-black">ERP Lite</span>
          </div>
          <p className="mt-8 text-2xl font-semibold leading-9 md:mt-10 md:max-w-none md:whitespace-nowrap md:text-[clamp(1rem,2vw,1.875rem)]">
            Vendas, estoque e recebimentos.
          </p>
        </section>

        <section className="-mt-6 flex flex-1 items-center justify-center rounded-t-xl bg-surface px-6 py-8 md:mt-0 md:w-1/2 md:rounded-none md:px-10">
          <div className="w-full max-w-100 border border-line-strong bg-surface p-6 rounded-lg md:bg-surface">
            <h1 className="text-title font-semibold">Entrar</h1>
            <p className="mt-1 text-sm text-ink-muted">
              Acesse sua conta para continuar.
            </p>

            <form className="mt-8 flex flex-col gap-5" onSubmit={handleSubmit}>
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
          </div>
        </section>
      </div>
    </main>
  )
}
