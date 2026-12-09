import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { handleMock } from "../../contracts/mock/handler.mjs"

const apiPrefixes = [
  "/auth",
  "/customers",
  "/products",
  "/suppliers",
  "/stocks",
  "/stock-movements",
  "/orders",
  "/receivables",
]

function isApi(url = "") {
  const path = url.split("?")[0]
  return apiPrefixes.some(
    (prefix) => path === prefix || path.startsWith(`${prefix}/`),
  )
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = []
    req.on("data", (chunk) => chunks.push(chunk))
    req.on("end", () => resolve(Buffer.concat(chunks).toString("utf8")))
    req.on("error", reject)
  })
}

function mockApi() {
  return {
    name: "erp-static-api",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!isApi(req.url)) {
          next()
          return
        }
        const rawBody = await readBody(req)
        const result = handleMock(req.method, req.url, rawBody, req.headers)
        res.statusCode = result.status
        if (result.body == null) {
          res.end()
          return
        }
        res.setHeader("content-type", "application/json; charset=utf-8")
        res.end(JSON.stringify(result.body))
      })
    },
  }
}

export default defineConfig({
  plugins: [tailwindcss(), react(), mockApi()],
  server: { port: 5173 },
})
