import { useEffect, useState } from "react"
import {
  AlertCircle,
  ClipboardList,
  RefreshCw,
  ShoppingBag,
} from "lucide-react"

import {
  getOrders,
  getCustomers,
  type Order,
  type Customer,
} from "../api/orders"

import { ApiError } from "../api/client"

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
})

function formatCurrency(value: number) {
  return currencyFormatter.format(value)
}

function StatusBadge({ status }: { status: Order["status"] }) {
  const confirmed = status === "confirmed"

  return (
    <span
      className={`
        inline-flex rounded-full px-3 py-1
        text-xs font-medium
        ${
          confirmed
            ? "bg-action-subtle text-action-text"
            : "bg-neutral-subtle text-ink-muted"
        }
      `}
    >
      {confirmed ? "Confirmado" : "Rascunho"}
    </span>
  )
}

export default function Pedidos() {
  const [orders, setOrders] = useState<Order[]>([])
  const [customers, setCustomers] = useState<Customer[]>([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const [reloadKey, setReloadKey] = useState(0)

  useEffect(() => {
    let active = true

    async function loadData() {
      setLoading(true)
      setError(null)

      try {
        const [ordersData, customersData] = await Promise.all([
          getOrders(),
          getCustomers(),
        ])

        if (!active) return

        setOrders(ordersData)
        setCustomers(customersData)
      } catch (err) {
        if (!active) return

        setOrders([])
        setCustomers([])

        if (err instanceof ApiError) {
          if (err.status === 401) {
            setError("Sua sessão não está autorizada. Faça login novamente.")
          } else {
            setError(err.message)
          }
        } else {
          setError("Não foi possível carregar os pedidos.")
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadData()

    return () => {
      active = false
    }
  }, [reloadKey])

  function reload() {
    setReloadKey((value) => value + 1)
  }

  function getCustomerName(customerId: string) {
    const customer = customers.find(
      (item) => item.id === customerId
    )

    return customer?.name ?? "Cliente não encontrado"
  }

  return (
    <section className="mx-auto max-w-6xl">
      {/* Cabeçalho */}
      <div className="mb-6">
        <p className="text-sm text-ink-muted">
          ERP Lite / Vendas
        </p>

        <h1 className="mt-3 text-title font-semibold">
          Pedidos
        </h1>

        <p className="mt-2 text-sm text-ink-muted">
          Acompanhe os pedidos e seus respectivos status.
        </p>
      </div>

      {/* Card principal */}
      <div className="overflow-hidden rounded-xl border border-line bg-surface shadow-card">

        {/* Cabeçalho do card */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line p-6">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-md bg-action text-on-action">
              <ShoppingBag size={18} />
            </div>

            <div>
              <h2 className="font-semibold">
                Lista de pedidos
              </h2>

              <p className="text-sm text-ink-muted">
                Pedidos registrados no sistema
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={reload}
            disabled={loading}
            className="
              flex items-center gap-2
              rounded-md border border-line-strong
              px-3 py-2 text-sm
              hover:bg-hover
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >
            <RefreshCw size={16} />
            Atualizar
          </button>
        </div>

        {/* Carregamento */}
        {loading && (
          <div
            role="status"
            className="flex flex-col items-center justify-center gap-3 p-12"
          >
            <RefreshCw
              size={28}
              className="animate-spin text-action"
            />

            <p className="text-sm text-ink-muted">
              Carregando pedidos...
            </p>
          </div>
        )}

        {/* Erro da API */}
        {!loading && error && (
          <div className="p-6">
            <div
              role="alert"
              className="
                flex items-start gap-3
                rounded-md border border-alert
                bg-alert-subtle p-4
              "
            >
              <AlertCircle
                size={20}
                className="shrink-0 text-alert"
              />

              <div>
                <p className="font-medium text-alert">
                  Erro ao carregar pedidos
                </p>

                <p className="mt-1 text-sm text-alert">
                  {error}
                </p>

                <button
                  type="button"
                  onClick={reload}
                  className="mt-3 text-sm font-medium text-action-text hover:underline"
                >
                  Tentar novamente
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Lista vazia */}
        {!loading && !error && orders.length === 0 && (
          <div className="flex flex-col items-center justify-center gap-3 p-12 text-center">
            <ClipboardList
              size={36}
              className="text-ink-muted"
            />

            <h3 className="font-semibold">
              Nenhum pedido encontrado
            </h3>

            <p className="text-sm text-ink-muted">
              Ainda não existem pedidos cadastrados.
            </p>
          </div>
        )}

        {/* Lista de pedidos */}
        {!loading && !error && orders.length > 0 && (
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-150 text-left">
              <thead className="bg-neutral-subtle">
                <tr className="text-sm text-ink-muted">
                  <th className="px-6 py-4 font-medium">
                    Número
                  </th>

                  <th className="px-6 py-4 font-medium">
                    Cliente
                  </th>

                  <th className="px-6 py-4 font-medium">
                    Status
                  </th>

                  <th className="px-6 py-4 text-right font-medium">
                    Total
                  </th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-t border-line hover:bg-hover"
                  >
                    <td className="px-6 py-4 font-medium">
                      #{order.id}
                    </td>

                    <td className="px-6 py-4 text-sm">
                      {getCustomerName(order.customerId)}
                    </td>

                    <td className="px-6 py-4">
                      <StatusBadge status={order.status} />
                    </td>

                    <td className="px-6 py-4 text-right font-medium">
                      {formatCurrency(order.total)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Rodapé */}
        {!loading && !error && orders.length > 0 && (
          <div className="border-t border-line px-6 py-4">
            <p className="text-sm text-ink-muted">
              {orders.length} pedido(s) encontrado(s)
            </p>
          </div>
        )}
      </div>
    </section>
  )
}
