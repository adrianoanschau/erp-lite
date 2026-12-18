import { useProducts } from "../context/ProductsContext"

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
})

function formatPrice(value: number) {
  return currencyFormatter.format(value)
}

export default function ProductsPage() {
  const { items, status } = useProducts()

  return (
    <section>
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-title font-semibold">Produtos</h1>
          <p className="text-sm text-ink-muted">
            Itens do catálogo, com SKU e preço.
          </p>
        </div>
      </div>

      {status === "loading" && (
        <p role="status" className="mt-6 text-ink-muted">
          Carregando produtos...
        </p>
      )}

      {status === "error" && (
        <p role="alert" className="mt-6 text-alert">
          Não foi possível carregar os produtos. Confira se você está logado.
        </p>
      )}

      {status === "ready" && items.length === 0 && (
        <p role="status" className="mt-6 text-ink-muted">
          Nenhum produto cadastrado.
        </p>
      )}

      {status === "ready" && items.length > 0 && (
        <ul className="mt-6 rounded-lg bg-surface shadow-card">
          {items.map((product) => (
            <li
              key={product.id}
              className="flex items-center justify-between gap-4 border-b border-line px-4 py-3 last:border-b-0"
            >
              <div>
                <p className="font-medium">{product.name}</p>
                <p className="text-sm text-ink-muted">{product.sku}</p>
              </div>

              <div className="flex items-center gap-3">
                <p className="tabular-nums text-ink-muted">
                  {formatPrice(product.price)}
                </p>

                {product.status === "active" ? (
                  <span className="rounded-full bg-success-subtle px-2 py-0.5 text-xs font-medium text-success">
                    Ativo
                  </span>
                ) : (
                  <span className="rounded-full bg-neutral-subtle px-2 py-0.5 text-xs font-medium text-ink-muted">
                    Inativo
                  </span>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
