import { useEffect, useState } from "react"
import { api } from "../api/client"

type Stock = {
  productId: string
  quantity: number
}

type Product = {
  id: string
  name: string
}

type StockRow = {
  productId: string
  quantity: number
  name: string
}

type Status = "loading" | "ready" | "error"

export default function StockPage() {
  const [items, setItems] = useState<StockRow[]>([])
  const [status, setStatus] = useState<Status>("loading")

  useEffect(() => {
    let active = true

    async function loadStock() {
      setStatus("loading")

      try {
        const [stocksData, productsData] = await Promise.all([
          api<{ items: Stock[] }>("/stocks"),
          api<{ items: Product[] }>("/products"),
        ])

        if (!active) return

        const stocks = stocksData?.items ?? []
        const products = productsData?.items ?? []

        setItems(
          stocks.map((stock) => ({
            productId: stock.productId,
            quantity: stock.quantity,
            name:
              products.find((product) => product.id === stock.productId)
                ?.name ?? "Produto não encontrado",
          })),
        )
        setStatus("ready")
      } catch (error) {
        if (!active) return

        console.error("Erro ao carregar estoque:", error)
        setItems([])
        setStatus("error")
      }
    }

    void loadStock()

    return () => {
      active = false
    }
  }, [])

  return (
    <section>
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-title font-semibold">Estoque</h1>
          <p className="text-sm text-ink-muted">Saldo de cada produto.</p>
        </div>
      </div>

      {status === "loading" && (
        <p role="status" className="mt-6 text-ink-muted">
          Carregando estoque...
        </p>
      )}

      {status === "error" && (
        <p role="alert" className="mt-6 text-alert">
          Não foi possível carregar o estoque. Confira se você está logado.
        </p>
      )}

      {status === "ready" && items.length === 0 && (
        <p role="status" className="mt-6 text-ink-muted">
          Nenhum saldo cadastrado.
        </p>
      )}

      {status === "ready" && items.length > 0 && (
        <ul className="mt-6 rounded-lg bg-surface shadow-card">
          {items.map((item) => (
            <li
              key={item.productId}
              className="flex items-center justify-between border-b border-line px-4 py-3 last:border-b-0"
            >
              <p className="font-medium">{item.name}</p>
              <p className="tabular-nums text-ink-muted">
                <span className="sr-only">Saldo </span>
                {item.quantity}
              </p>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
