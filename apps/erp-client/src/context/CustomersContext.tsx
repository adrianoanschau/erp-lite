import { createContext, useContext, useEffect, useState } from "react"
import type { ReactNode } from "react"
import { api } from "../api/client"

export type Customer = {
  id: string
  name: string
  email: string | null
  document: string | null
  phone: string | null
  status: "active" | "inactive"
}

export type CustomerInput = {
  name: string
  email?: string | null
  document?: string | null
  phone?: string | null
  status?: "active" | "inactive"
}

type LoadStatus = "loading" | "ready" | "error"

type CustomersValue = {
  items: Customer[]
  status: LoadStatus
  error: unknown
  load: () => Promise<void>
  create: (body: CustomerInput) => Promise<Customer>
  update: (id: string, body: Partial<CustomerInput>) => Promise<Customer>
}

const CustomersContext = createContext<CustomersValue | null>(null)

export function CustomersProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<Customer[]>([])
  const [status, setStatus] = useState<LoadStatus>("loading")
  const [error, setError] = useState<unknown>(null)

  async function load() {
    setStatus("loading")
    setError(null)
    try {
      const data = await api<{ items: Customer[] }>("/customers")
      setItems(data?.items ?? [])
      setStatus("ready")
    } catch (err) {
      setError(err)
      setStatus("error")
    }
  }

  async function create(body: CustomerInput) {
    const created = await api<Customer>("/customers", { method: "POST", body })
    if (!created) throw new Error("A API não devolveu o cliente.")
    setItems((current) => [...current, created])
    return created
  }

  async function update(id: string, body: Partial<CustomerInput>) {
    const saved = await api<Customer>(`/customers/${id}`, {
      method: "PATCH",
      body,
    })
    if (!saved) throw new Error("A API não devolveu o cliente.")
    setItems((current) =>
      current.map((item) => (item.id === id ? saved : item)),
    )
    return saved
  }

  useEffect(() => {
    void load()
  }, [])

  return (
    <CustomersContext.Provider
      value={{ items, status, error, load, create, update }}
    >
      {children}
    </CustomersContext.Provider>
  )
}

export function useCustomers() {
  const context = useContext(CustomersContext)
  if (!context) {
    throw new Error("useCustomers só funciona dentro de CustomersProvider.")
  }
  return context
}
