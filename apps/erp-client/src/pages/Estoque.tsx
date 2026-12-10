import "./d-estoque-app.css"
import { useEffect, useState } from "react"
import { api } from "../api/client"

function LogoERPLite() {
  return (
    <div className="text-white font-bold text-center">
      ERP
      <span className="block text-xs font-normal">Lite</span>
    </div>
  )
}

type Stock = {
  productId: string
  quantity: number
}

type Product = {
  id: string
  name: string
  sku: string
}

type StockRow = Stock & {
  product?: Product
}

export function Estoque() {
  const [items, setItems] = useState<StockRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(false)

  useEffect(() => {
    async function loadStock() {
      try {
        const [stocksData, productsData] = await Promise.all([
          api<{ items: Stock[] }>("/stocks"),
          api<{ items: Product[] }>("/products"),
        ])

        const stocks = stocksData?.items ?? []
        const products = productsData?.items ?? []

        const rows = stocks.map((stock) => ({
          ...stock,
          product: products.find(
            (product) => product.id === stock.productId,
          ),
        }))

        setItems(rows)
        setError(false)
      } catch (err) {
        console.error("Erro ao carregar estoque:", err)
        setError(true)
      } finally {
        setLoading(false)
      }
    }

    void loadStock()
  }, [])

  return (
    <div className="d-estoque-app">
      <div className="d-estoque-div"></div>
      <div className="d-estoque-main">
        <div className="d-estoque-header">
          <div className="d-estoque-titles">
            <p className="d-estoque-title">Estoque</p>
            <p className="d-estoque-support">Saldo de cada produto.</p>
          </div>
          <div className="d-estoque-primary">
            <p className="d-estoque-primary-l">Nova entrada</p>
          </div>
        </div>
        <div className="d-estoque-lista">
          {loading ? (
            <p>Carregando estoque...</p>
          ) : error ? (
            <p>Erro ao carregar o estoque. Verifique sua autenticação.</p>
          ) : items.length === 0 ? (
            <p>Nenhum produto encontrado no estoque.</p>
          ) : (
            items.map((item, index) => (
            <div key={item.productId}>
              <div className={`d-estoque-r${index % 3}-static`}>
                <div className={`d-estoque-r${index % 3}-txt`}>
                  <p className={`d-estoque-r${index % 3}-t`}>
                    {item.product?.name ?? "Produto não encontrado"}
                  </p>
                  <p className={`d-estoque-r${index % 3}-m`}>Saldo</p>
                </div>

                <div className={`d-estoque-right${index % 3}`}>
                  <p className={`d-estoque-val${index % 3}`}>
                    {item.quantity}
                  </p>
                </div>
              </div>

              {index < items.length - 1 && (
                <div className={`d-estoque-lista-line${(index % 2) + 1}`}></div>
              )}
            </div>
          ))
          )}
        </div>
        <div className="d-estoque-desvios">
          <p className="d-estoque-d0">Ver desvio · vazio</p>
          <p className="d-estoque-d1">Ver desvio · carregando</p>
          <p className="d-estoque-d2">Ver desvio · erro ao carregar</p>
        </div>
      </div>

    </div>
  );
}
