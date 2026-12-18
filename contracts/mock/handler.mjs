import { readFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const dataDir = join(dirname(fileURLToPath(import.meta.url)), "data")

function load(name) {
  return JSON.parse(readFileSync(join(dataDir, name), "utf8"))
}

const customers = load("customers.json")
const products = load("products.json")
const suppliers = load("suppliers.json")
const stocks = load("stocks.json")
const orders = load("orders.json")
const receivables = load("receivables.json")
const me = load("me.json")

const lists = {
  "/customers": customers,
  "/products": products,
  "/suppliers": suppliers,
  "/stocks": stocks,
  "/orders": orders,
  "/receivables": receivables,
}

const TOKEN = "mock-access-token"
const SETUP_KEY = "mock-setup-key"

function isPublicRoute(verb, path) {
  if (verb === "OPTIONS") return true
  if (verb === "POST" && path === "/auth/login") return true
  if (verb === "POST" && path === "/auth/setup") return true
  // Consulta e uso do link de primeiro acesso (não confundir com POST /auth/invitations)
  if (
    (verb === "GET" || verb === "POST") &&
    path.startsWith("/auth/invitations/") &&
    path.length > "/auth/invitations/".length
  ) {
    return true
  }
  return false
}

function readBearer(headers = {}) {
  const raw = headers.authorization ?? headers.Authorization
  if (typeof raw !== "string") return null
  const match = raw.match(/^Bearer\s+(.+)$/i)
  return match ? match[1].trim() : null
}

function requireSession(headers) {
  const token = readBearer(headers)
  if (token === TOKEN) return null
  return fail(401, "unauthorized", "Informe um token válido.")
}

export function handleMock(method, urlString, rawBody, headers = {}) {
  const url = new URL(urlString, "http://localhost")
  const path = url.pathname.replace(/\/$/, "") || "/"
  const verb = method.toUpperCase()

  if (verb === "OPTIONS") {
    return { status: 204, body: null }
  }

  let body = null
  if (rawBody) {
    try {
      body = JSON.parse(rawBody)
    } catch {
      return fail(400, "invalid_json", "O corpo não é JSON.")
    }
  }

  if (verb === "POST" && path === "/auth/login") {
    return login(body)
  }
  if (verb === "POST" && path === "/auth/setup") {
    const setupKey = headers["x-setup-key"] ?? headers["X-Setup-Key"]
    if (setupKey !== SETUP_KEY) {
      return fail(401, "unauthorized", "Informe uma chave de setup válida.")
    }
    return {
      status: 201,
      body: {
        name: "Marcio Pedrini",
        email: "marcio@comercio.local",
        link: "http://localhost:5173/acesso/setup-valido",
      },
    }
  }
  if (verb === "GET" && path.startsWith("/auth/invitations/")) {
    const token = decodeURIComponent(path.slice("/auth/invitations/".length))
    if (token === "setup-valido") {
      return {
        status: 200,
        body: { valid: true, name: "Marcio Pedrini", email: "marcio@comercio.local" },
      }
    }
    if (token === "convite-valido") {
      return {
        status: 200,
        body: { valid: true, name: "João Lima", email: "joao@comercio.local" },
      }
    }
    return fail(404, "invalid_token", "Este link não serve mais.")
  }
  if (verb === "POST" && path.startsWith("/auth/invitations/")) {
    const token = decodeURIComponent(path.slice("/auth/invitations/".length))
    if (token !== "convite-valido" && token !== "setup-valido") {
      return fail(404, "invalid_token", "Este link não serve mais.")
    }
    if (!body?.password) {
      return fail(400, "validation", "Informe a senha.", { field: "password" })
    }
    return { status: 204, body: null }
  }

  if (!isPublicRoute(verb, path)) {
    const denied = requireSession(headers)
    if (denied) return denied
  }

  if (verb === "POST" && path === "/auth/logout") {
    return { status: 204, body: null }
  }
  if (verb === "GET" && path === "/auth/me") {
    return { status: 200, body: me }
  }
  if (verb === "POST" && path === "/auth/invitations") {
    return {
      status: 201,
      body: {
        name: body?.name ?? "Pessoa convidada",
        email: body?.email ?? "pessoa@comercio.local",
        link: "http://localhost:5173/acesso/convite-valido",
      },
    }
  }

  if (verb === "POST" && path === "/orders") {
    return createOrder(body)
  }

  if (verb === "POST" && /^\/orders\/[^/]+\/confirm$/.test(path)) {
    const id = path.split("/")[2]
    if (id === "sem-saldo") {
      return fail(
        409,
        "insufficient_stock",
        "Não há saldo para confirmar este pedido.",
      )
    }
    const order = orders.find((item) => item.id === id)
    if (!order) return fail(404, "not_found", "Pedido não encontrado.")
    return { status: 200, body: { ...order, status: "confirmed" } }
  }

  if (verb === "POST" && /^\/receivables\/[^/]+\/pay$/.test(path)) {
    const id = path.split("/")[2]
    if (id === "rcv_falha") {
      return fail(422, "payment_failed", "Não foi possível quitar esta conta.")
    }
    const receivable = receivables.find((item) => item.id === id)
    if (!receivable) return fail(404, "not_found", "Conta não encontrada.")
    return { status: 200, body: { ...receivable, status: "paid" } }
  }

  if (verb === "POST" && path === "/stock-movements") {
    if (!body?.quantity) {
      return fail(400, "validation", "Informe a quantidade.", {
        field: "quantity",
      })
    }
    return {
      status: 201,
      body: {
        id: "mov_new",
        type: body.type ?? "in",
        productId: body.productId,
        quantity: body.quantity,
        origin: body.origin ?? "manual",
      },
    }
  }

  const collection = lists[path]
  if (collection && verb === "GET") {
    return { status: 200, body: { items: collection } }
  }
  if (collection && verb === "POST") {
    if (!body?.name) {
      return fail(400, "validation", "Informe o nome.", { field: "name" })
    }
    return {
      status: 201,
      body: { id: "new", status: "active", ...body },
    }
  }

  const item = findItem(path)
  if (item && verb === "GET") return { status: 200, body: item.record }
  if (item && verb === "PATCH") {
    return { status: 200, body: { ...item.record, ...body } }
  }

  return fail(404, "not_found", "Recurso não encontrado.")
}

function login(body) {
  if (body?.email === "maria@comercio.local" && body.password) {
    return {
      status: 200,
      body: { accessToken: TOKEN, tokenType: "Bearer" },
    }
  }
  return fail(401, "invalid_credentials", "E-mail ou senha não confere.")
}

function createOrder(body) {
  if (!body?.customerId) {
    return fail(400, "validation", "Informe o cliente.", {
      field: "customerId",
    })
  }
  if (!Array.isArray(body.items) || body.items.length === 0) {
    return fail(400, "validation", "Informe os itens.", { field: "items" })
  }

  const items = []
  for (const raw of body.items) {
    if (!raw?.productId) {
      return fail(400, "validation", "Informe o produto.", {
        field: "productId",
      })
    }
    if (raw.quantity == null || raw.quantity === "") {
      return fail(400, "validation", "Informe a quantidade.", {
        field: "quantity",
      })
    }
    const quantity = Number(raw.quantity)
    if (!Number.isFinite(quantity) || quantity <= 0) {
      return fail(400, "validation", "Informe a quantidade.", {
        field: "quantity",
      })
    }
    const product = products.find((item) => item.id === raw.productId)
    const unitPrice =
      raw.unitPrice != null ? Number(raw.unitPrice) : (product?.price ?? 0)
    const total = Number((unitPrice * quantity).toFixed(2))
    items.push({
      productId: raw.productId,
      quantity,
      unitPrice,
      total,
    })
  }

  const total = Number(
    items.reduce((sum, item) => sum + item.total, 0).toFixed(2),
  )
  return {
    status: 201,
    body: {
      id: "ord_new",
      customerId: body.customerId,
      status: "draft",
      total,
      items,
    },
  }
}

function findItem(path) {
  const match = path.match(
    /^\/(customers|products|suppliers|orders|receivables)\/([^/]+)$/,
  )
  if (!match) return null
  const [, name, id] = match
  const collection = lists[`/${name}`]
  const record = collection.find((item) => item.id === decodeURIComponent(id))
  if (!record) return null
  return { record }
}

function fail(status, code, message, extra = {}) {
  return { status, body: { error: { code, message, ...extra } } }
}
