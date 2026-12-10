import { useMemo, useState } from "react"
import { AlertCircle, Folder } from "lucide-react"

import orders from "../../../../contracts/mock/data/orders.json"
import customers from "../../../../contracts/mock/data/customers.json"

type ViewMode =
  "normal" | "confirmed" | "insufficientStock" | "fieldError" | "submitError"

export default function Pedidos() {
  const [view, setView] = useState<ViewMode>("normal")

  const pedido = useMemo(() => {
    const order =
      view === "confirmed"
        ? orders.find((o) => o.id === "1041")
        : orders.find((o) => o.id === "1042")

    const customer = customers.find((c) => c.id === order?.customerId)

    return {
      cliente: customer?.name ?? "",
      quantidade: order?.items?.[0]?.quantity ?? 0,
      total: order?.total ?? 0,
      status: view === "confirmed" ? "confirmed" : "draft",
    }
  }, [view])

  return (
    <section className="max-w-5xl">
      <p className="text-sm text-ink-muted">D · pedido</p>

      <h1 className="mt-3 text-[28px] font-semibold">Pedido</h1>

      <p className="text-sm text-ink-muted">Preencha os dados e salve.</p>

      <div className="mt-6 rounded-xl bg-surface p-6 shadow-card">
        {view === "insufficientStock" && (
          <ErrorBanner message="Não há saldo suficiente para confirmar." />
        )}

        {view === "submitError" && (
          <ErrorBanner message="Não foi possível salvar a quantidade. Tente novamente." />
        )}

        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-md bg-action text-white">
            <Folder size={16} />
          </div>

          <h2 className="text-lg font-semibold">Pedido</h2>
        </div>

        <div className="mt-3">
          {pedido.status === "confirmed" ? (
            <span className="rounded-full bg-action-subtle px-2 py-1 text-xs text-action-text">
              Confirmada
            </span>
          ) : (
            <span className="rounded-full bg-neutral-subtle px-2 py-1 text-xs text-ink-muted">
              Rascunho
            </span>
          )}
        </div>

        <div className="mt-5 space-y-4">
          <div>
            <label className="mb-1 block text-sm">
              <span className="text-alert">*</span> Cliente
            </label>

            <input
              value={pedido.cliente}
              readOnly
              className="
                h-10
                w-full
                rounded-md
                border
                border-line-strong
                px-3
              "
            />
          </div>

          <div>
            <label className="mb-1 block text-sm">
              <span className="text-alert">*</span> Quantidade
            </label>

            <input
              value={view === "fieldError" ? "" : pedido.quantidade}
              readOnly={pedido.status === "confirmed"}
              className={`
                h-10
                w-full
                rounded-md
                border
                px-3
                ${
                  view === "fieldError"
                    ? "border-red-500"
                    : "border-line-strong"
                }
              `}
            />

            {view === "fieldError" && (
              <div className="mt-2 flex items-center gap-2 text-sm text-alert">
                <AlertCircle size={14} />
                Informe a quantidade.
              </div>
            )}
          </div>

          <div>
            <span className="text-sm">Total</span>

            <span className="ml-2">R$ {pedido.total.toFixed(2)}</span>
          </div>

          <div className="flex gap-3">
            <button
              className="
                rounded-md
                border
                border-line-strong
                px-4
                py-2
              "
            >
              Cancelar
            </button>

            {pedido.status !== "confirmed" && (
              <button
                onClick={() => setView("confirmed")}
                className="
                  rounded-md
                  bg-action
                  px-4
                  py-2
                  text-white
                "
              >
                Confirmar
              </button>
            )}
          </div>

          <div className="space-y-1 text-sm">
            <button
              onClick={() => setView("insufficientStock")}
              className="block text-action"
            >
              Ver desvio - sem saldo
            </button>

            <button
              onClick={() => setView("fieldError")}
              className="block text-action"
            >
              Ver desvio - erro de campo
            </button>

            <button
              onClick={() => setView("submitError")}
              className="block text-action"
            >
              Ver desvio - erro de envio
            </button>

            <button
              onClick={() => setView("normal")}
              className="block text-action"
            >
              Voltar ao normal
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

function ErrorBanner({ message }: { message: string }) {
  return (
    <div
      className="
        mb-5
        flex
        items-center
        gap-2
        rounded-md
        border
        border-red-200
        bg-alert-subtle
        px-4
        py-3
      "
    >
      <AlertCircle size={16} className="text-alert" />

      <span className="text-sm text-alert">{message}</span>
    </div>
  )
}
