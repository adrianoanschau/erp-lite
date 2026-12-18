import { useCustomers } from "../context/CustomersContext"

export default function CustomersPage() {
  const { items, status } = useCustomers()

  return (
    <section>
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-title font-semibold">Clientes</h1>
          <p className="text-sm text-ink-muted">
            Pessoas que compram no comércio.
          </p>
        </div>
      </div>

      {status === "loading" && (
        <p role="status" className="mt-6 text-ink-muted">
          Carregando clientes...
        </p>
      )}

      {status === "error" && (
        <p role="alert" className="mt-6 text-alert">
          Não foi possível carregar os clientes. Confira se você está logado.
        </p>
      )}

      {status === "ready" && items.length === 0 && (
        <p role="status" className="mt-6 text-ink-muted">
          Nenhum cliente cadastrado.
        </p>
      )}

      {status === "ready" && items.length > 0 && (
        <ul className="mt-6 rounded-lg bg-surface shadow-card">
          {items.map((customer) => (
            <li
              key={customer.id}
              className="flex items-center justify-between border-b border-line px-4 py-3 last:border-b-0"
            >
              <div>
                <p className="font-medium">{customer.name}</p>
                <p className="text-sm text-ink-muted">
                  {customer.email ?? "Sem e-mail"}
                </p>
                <p className="text-sm text-ink-muted">
                  {customer.document ?? "Sem documento"} ·{" "}
                  {customer.phone ?? "Sem telefone"}
                </p>
              </div>

              {customer.status === "active" ? (
                <span className="rounded-full bg-success-subtle px-2 py-0.5 text-xs font-medium text-success">
                  Ativo
                </span>
              ) : (
                <span className="rounded-full bg-neutral-subtle px-2 py-0.5 text-xs font-medium text-ink-muted">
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
