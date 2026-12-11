import { useProducts } from "../context/ProductsContext"

export default function ProductsPage() {
  const { items, status } = useProducts()

  return (
    <section>
      <h1 className="text-title font-semibold">Produtos</h1>
      <p className="text-sm text-ink-muted">
        Catálogo de produtos com SKU e preço.
      </p>

      {status === "loading" && (
        <p className="mt-6 text-ink-muted">Carregando produtos...</p>
      )}

      {status === "error" && (
        <p className="mt-6 text-alert">
          Não foi possível carregar os produtos. Confira se você está logado.
        </p>
      )}

      {status === "ready" && items.length === 0 && (
        <p className="mt-6 text-ink-muted">Nenhum produto cadastrado.</p>
      )}
      {status === "ready" && items.length > 0 && (
        <ul className="mt-6 rounded-lg bg-surface shadow-card">
          {items.map((product) => (
            <li
              key={product.id}
              className="flex items-center justify-between border-b border-line px-4 py-3 last:border-b-0"
            >
              <div>
                <p>{product.name}</p>
                <p className="text-sm text-ink-muted">
                  {product.sku} ·{" "}
                  {product.price.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </p>
              </div>

              {product.status === "active" ? (
                <span className="rounded-full bg-success-subtle px-2 py-0.5 text-xs text-success">
                  Ativo
                </span>
              ) : (
                <span className="rounded-full bg-neutral-subtle px-2 py-0.5 text-xs text-ink-muted">
                  Inativo
                </span>
              )}
            </li>
          ))}
        </ul>
      )}
    </section>
  )
}
