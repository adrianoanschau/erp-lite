import { useEffect, useMemo, useState } from "react"
import customers from "../../../../contracts/mock/data/customers.json"
import products from "../../../../contracts/mock/data/products.json"

type ItemPedido = {
  productId: string
  quantity: number
}

const formatarMoeda = (valor: number) =>
  valor.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  })

export default function Pedidos() {
  const [clienteId, setClienteId] = useState("")
  const [produtoId, setProdutoId] = useState(products[0]?.id ?? "")
  const [quantidade, setQuantidade] = useState(1)
  const [itens, setItens] = useState<ItemPedido[]>([])
  const [erro, setErro] = useState("")
  const [finalizado, setFinalizado] = useState(false)

  // Quando o pedido for concluído, retorna ao início para exibir a confirmação.
  useEffect(() => {
    if (finalizado) {
      window.scrollTo({ top: 0, behavior: "smooth" })
    }
  }, [finalizado])

  const clienteSelecionado = customers.find(
    (cliente) => cliente.id === clienteId,
  )

  const itensCalculados = useMemo(() => {
    return itens.map((item) => {
      const produto = products.find((produto) => produto.id === item.productId)

      const unitPrice = produto?.price ?? 0

      return {
        ...item,
        produto,
        unitPrice,
        total: unitPrice * item.quantity,
      }
    })
  }, [itens])

  const totalPedido = itensCalculados.reduce(
    (total, item) => total + item.total,
    0,
  )

  const totalUnidades = itens.reduce((total, item) => total + item.quantity, 0)

  function adicionarProduto() {
    if (!produtoId || quantidade < 1 || !Number.isInteger(quantidade)) {
      setErro("Informe uma quantidade válida.")
      return
    }

    setErro("")

    setItens((itensAtuais) => {
      const existente = itensAtuais.find((item) => item.productId === produtoId)

      if (existente) {
        return itensAtuais.map((item) =>
          item.productId === produtoId
            ? { ...item, quantity: item.quantity + quantidade }
            : item,
        )
      }

      return [
        ...itensAtuais,
        {
          productId: produtoId,
          quantity: quantidade,
        },
      ]
    })

    setQuantidade(1)
  }

  function alterarQuantidade(productId: string, novaQuantidade: number) {
    if (!Number.isInteger(novaQuantidade) || novaQuantidade < 1) {
      return
    }

    setItens((itensAtuais) =>
      itensAtuais.map((item) =>
        item.productId === productId
          ? { ...item, quantity: novaQuantidade }
          : item,
      ),
    )
  }

  function removerProduto(productId: string) {
    setItens((itensAtuais) =>
      itensAtuais.filter((item) => item.productId !== productId),
    )
  }

  function cancelarPedido() {
    setClienteId("")
    setProdutoId(products[0]?.id ?? "")
    setQuantidade(1)
    setItens([])
    setErro("")
    setFinalizado(false)
  }

  function finalizarPedido() {
    if (!clienteId) {
      setErro("Selecione um cliente antes de finalizar o pedido.")
      return
    }

    if (itens.length === 0) {
      setErro("Adicione pelo menos um produto ao pedido.")
      return
    }

    setErro("")
    setFinalizado(true)
  }

  return (
    <main className="min-h-screen bg-canvas px-5 py-8 md:px-8">
      <div className="mx-auto w-full max-w-6xl">
        {/* Cabeçalho da página */}
        <header className="mb-6">
          <h1 className="text-[28px] font-bold tracking-tight text-ink">
            Pedido
          </h1>
          <p className="mt-1 text-sm text-ink-muted">
            Preencha os dados e salve.
          </p>
        </header>

        {/* Formulário */}
        <section className="rounded-xl border border-line bg-surface px-5 py-6 shadow-card md:px-6">
          {erro && (
            <div
              role="alert"
              className="mb-5 flex items-center gap-3 rounded-md border border-alert/25 bg-alert-subtle px-4 py-3 text-sm text-alert"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 border-alert text-xs font-bold">
                !
              </span>
              {erro}
            </div>
          )}

          {finalizado && (
            <div
              role="status"
              className="mb-5 flex items-center gap-3 rounded-md border border-success/25 bg-success-subtle px-4 py-3 text-sm text-success"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-success/15 font-bold">
                ✓
              </span>
              Pedido finalizado com sucesso! A montagem do pedido foi concluída.
            </div>
          )}

          <div className="mb-5 flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-md bg-action text-on-action shadow-sm">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path
                  d="M3.75 6.75A1.75 1.75 0 0 1 5.5 5h4l1.8 2h7.2A1.75 1.75 0 0 1 20.25 8.75v9.5A1.75 1.75 0 0 1 18.5 20h-13a1.75 1.75 0 0 1-1.75-1.75v-11.5Z"
                  stroke="currentColor"
                  strokeWidth="1.7"
                  strokeLinejoin="round"
                />
                <path d="M4 9h16" stroke="currentColor" strokeWidth="1.7" />
              </svg>
            </div>
            <h2 className="text-base font-semibold text-ink">Pedido</h2>
          </div>

          <div className="mb-5">
            <span className="inline-flex rounded-full bg-neutral-subtle px-2.5 py-1 text-[11px] font-medium text-ink-muted">
              {finalizado ? "Concluído" : "Rascunho"}
            </span>
          </div>

          <div className="space-y-4">
            <div>
              <label
                htmlFor="cliente"
                className="mb-1.5 block text-xs font-medium text-ink"
              >
                <span className="mr-1 text-alert">*</span>Cliente
              </label>
              <select
                id="cliente"
                value={clienteId}
                disabled={finalizado}
                onChange={(event) => {
                  setClienteId(event.target.value)
                  setErro("")
                }}
                className="h-10 w-full rounded-md border border-line-strong bg-surface px-3 text-sm text-ink outline-none transition focus:border-action focus:ring-2 focus:ring-action/10 disabled:bg-neutral-subtle"
              >
                <option value="">Selecione um cliente</option>
                {customers
                  .filter((cliente) => cliente.status === "active")
                  .map((cliente) => (
                    <option key={cliente.id} value={cliente.id}>
                      {cliente.name}
                    </option>
                  ))}
              </select>
              {clienteSelecionado && (
                <p className="mt-1.5 text-xs text-ink-muted">
                  {clienteSelecionado.email ?? "E-mail não informado"}
                </p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-[minmax(0,2fr)_minmax(150px,1fr)_auto] sm:items-end">
              <div>
                <label
                  htmlFor="produto"
                  className="mb-1.5 block text-xs font-medium text-ink"
                >
                  <span className="mr-1 text-alert">*</span>Produto
                </label>
                <select
                  id="produto"
                  value={produtoId}
                  disabled={finalizado}
                  onChange={(event) => setProdutoId(event.target.value)}
                  className="h-10 w-full rounded-md border border-line-strong bg-surface px-3 text-sm text-ink outline-none transition focus:border-action focus:ring-2 focus:ring-action/10 disabled:bg-neutral-subtle"
                >
                  {products
                    .filter((produto) => produto.status === "active")
                    .map((produto) => (
                      <option key={produto.id} value={produto.id}>
                        {produto.name} — {formatarMoeda(produto.price)}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="quantidade"
                  className="mb-1.5 block text-xs font-medium text-ink"
                >
                  <span className="mr-1 text-alert">*</span>Quantidade
                </label>
                <input
                  id="quantidade"
                  type="number"
                  min="1"
                  step="1"
                  value={quantidade}
                  disabled={finalizado}
                  onChange={(event) =>
                    setQuantidade(Number(event.target.value))
                  }
                  className="h-10 w-full rounded-md border border-line-strong bg-surface px-3 text-sm text-ink outline-none transition focus:border-action focus:ring-2 focus:ring-action/10 disabled:bg-neutral-subtle"
                />
              </div>

              <button
                type="button"
                disabled={finalizado}
                onClick={adicionarProduto}
                className="h-10 rounded-md bg-action px-4 text-sm font-semibold text-on-action! transition hover:bg-action-hover disabled:cursor-not-allowed disabled:opacity-50"
              >
                + Adicionar
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
              <div>
                <p className="text-xs text-ink-muted">Total do pedido</p>
                <p className="mt-0.5 text-base font-semibold text-ink">
                  {formatarMoeda(totalPedido)}
                </p>
              </div>
              <span className="text-xs text-ink-muted">
                {totalUnidades} {totalUnidades === 1 ? "unidade" : "unidades"} ·{" "}
                {itens.length} {itens.length === 1 ? "produto" : "produtos"}
              </span>
            </div>

            {itensCalculados.length > 0 && (
              <div className="overflow-x-auto rounded-md border border-line">
                <table className="w-full min-w-140 text-left text-sm">
                  <thead className="bg-hover text-xs text-ink-muted">
                    <tr>
                      <th className="px-3 py-3 font-medium">Produto</th>
                      <th className="px-3 py-3 font-medium">Preço unitário</th>
                      <th className="px-3 py-3 font-medium">Quantidade</th>
                      <th className="px-3 py-3 font-medium">Subtotal</th>
                      <th className="px-3 py-3 text-right font-medium">
                        Ações
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {itensCalculados.map((item) => (
                      <tr key={item.productId} className="border-t border-line">
                        <td className="px-3 py-3">
                          <p className="font-medium text-ink">
                            {item.produto?.name}
                          </p>
                          <p className="mt-0.5 text-xs text-ink-muted">
                            {item.produto?.sku}
                          </p>
                        </td>
                        <td className="px-3 py-3 text-ink-muted">
                          {formatarMoeda(item.unitPrice)}
                        </td>
                        <td className="px-3 py-3">
                          <input
                            type="number"
                            min="1"
                            step="1"
                            value={item.quantity}
                            disabled={finalizado}
                            onChange={(event) =>
                              alterarQuantidade(
                                item.productId,
                                Number(event.target.value),
                              )
                            }
                            className="h-9 w-20 rounded-md border border-line-strong bg-surface px-2 text-sm text-ink outline-none focus:border-action disabled:bg-neutral-subtle"
                          />
                        </td>
                        <td className="px-3 py-3 font-medium text-ink">
                          {formatarMoeda(item.total)}
                        </td>
                        <td className="px-3 py-3 text-right">
                          <button
                            type="button"
                            disabled={finalizado}
                            onClick={() => removerProduto(item.productId)}
                            className="text-xs font-medium text-alert hover:text-alert disabled:opacity-40"
                          >
                            Remover
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {itensCalculados.length === 0 && (
              <p className="rounded-md border border-dashed border-line px-4 py-5 text-center text-xs text-ink-muted">
                Nenhum produto adicionado ao pedido.
              </p>
            )}
          </div>

          <div className="mt-6 flex flex-col-reverse items-start gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
              <button
                type="button"
                onClick={cancelarPedido}
                className="rounded-md border border-line-strong bg-surface px-4 py-2 text-sm font-medium text-ink transition hover:bg-hover"
              >
                {finalizado ? "Novo pedido" : "Cancelar"}
              </button>
              <button
                type="button"
                onClick={() => window.history.back()}
                className="text-sm font-medium text-action-text transition hover:text-action-hover"
              >
                Voltar ao caminho
              </button>
            </div>

            {!finalizado && (
              <button
                type="button"
                onClick={finalizarPedido}
                className="rounded-md bg-action px-5 py-2.5 text-sm font-semibold text-on-action! transition hover:bg-action-hover"
              >
                Finalizar pedido
              </button>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}
