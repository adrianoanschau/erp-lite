import { createContext, useContext, useEffect, useState } from "react"
import { api } from "../api/client"

const CustomersContext = createContext(null)

export function CustomersProvider({ children }) {
  const [items, setItems] = useState([])
  const [status, setStatus] = useState("loading")
  const [error, setError] = useState(null)

  async function load() {
    setStatus("loading")
    setError(null)
    try {
      const data = await api("/customers")
      setItems(data.items)
      setStatus("ready")
    } catch (err) {
      setError(err)
      setStatus("error")
    }
  }

  async function create(body) {
    const created = await api("/customers", { method: "POST", body })
    setItems((current) => [...current, created])
    return created
  }

  async function update(id, body) {
    const saved = await api(`/customers/${id}`, { method: "PATCH", body })
    setItems((current) =>
      current.map((item) => (item.id === id ? saved : item)),
    )
    return saved
  }

  useEffect(() => {
    load()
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
