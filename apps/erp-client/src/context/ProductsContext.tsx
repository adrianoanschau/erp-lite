import { createContext, useContext, useEffect, useState } from "react"
import type { ReactNode } from "react"
import { api } from "../api/client"

export type Product = {
  id: string
  name: string
  sku: string
  price: number
  status: "active" | "inactive"
}

type LoadStatus = "loading" | "ready" | "error"

type ProductsValue = {
  items: Product[]
  status: LoadStatus
  error: unknown
  load: () => Promise<void>
}

const ProductsContext = createContext<ProductsValue | null>(null)

export function ProductsProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Product[]>([])
  const [status, setStatus] = useState<LoadStatus>("loading")
  const [error, setError] = useState<unknown>(null)

  async function load() {
    setStatus("loading")
    setError(null)
    try {
      const data = await api<{ items: Product[] }>("/products")
      setItems(data?.items ?? [])
      setStatus("ready")
    } catch (err) {
      setError(err)
      setStatus("error")
    }
  }

  useEffect(() => {
    void load()
  }, [])

  return (
    <ProductsContext.Provider value={{ items, status, error, load }}>
      {children}
    </ProductsContext.Provider>
  )
}

export function useProducts() {
  const context = useContext(ProductsContext)
  if (!context) {
    throw new Error("useProducts só funciona dentro de ProductsProvider.")
  }
  return context
}
