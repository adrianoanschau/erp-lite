import { api } from "./client"

export type OrderStatus = "draft" | "confirmed"

export type OrderItem = {
  productId: string
  quantity: number
  unitPrice: number
  total: number
}

export type Order = {
  id: string
  customerId: string
  status: OrderStatus
  total: number
  items: OrderItem[]
}

export type Customer = {
  id: string
  name: string
  status: string
}

type ListResponse<T> = {
  items: T[]
}

export async function getOrders(): Promise<Order[]> {
  const response = await api<ListResponse<Order>>("/orders")

  return response?.items ?? []
}

export async function getCustomers(): Promise<Customer[]> {
  const response = await api<ListResponse<Customer>>("/customers")

  return response?.items ?? []
}

export async function getOrder(id: string): Promise<Order | null> {
  return api<Order>(`/orders/${encodeURIComponent(id)}`)
}

export async function confirmOrder(id: string): Promise<Order | null> {
  return api<Order>(
    `/orders/${encodeURIComponent(id)}/confirm`,
    {
      method: "POST",
    }
  )
}
