import type { ReactNode } from "react"
import Logo from "./Logo"

// Painel azul + cartão do formulário. Usado por Login e CreatePassword.
export default function AuthPage({ children }: { children: ReactNode }) {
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
            {children}
          </div>
        </section>
      </div>
    </main>
  )
}
