import { existsSync } from "node:fs"
import { resolve } from "node:path"
import { buildApp } from "./app.js"
import { loadConfig } from "./config.js"

function loadLocalEnv(): void {
  const envPath = resolve(process.cwd(), ".env")
  if (existsSync(envPath) && typeof process.loadEnvFile === "function") {
    process.loadEnvFile(envPath)
  }
}

async function start(): Promise<void> {
  loadLocalEnv()
  const config = loadConfig(process.env)
  const app = await buildApp(config)

  if (config.usingDefaultJwtSecret) {
    app.log.warn(
      "JWT_SECRET não definido; usando chave padrão apenas para desenvolvimento.",
    )
  }

  const mockedServices = Object.entries(config.services)
    .filter(([, target]) => target.mode === "mock")
    .map(([name]) => name)

  if (mockedServices.length > 0) {
    app.log.info(
      { mockedServices },
      "Serviços em modo stub (contracts/mock) ativos no gateway.",
    )
  }

  const shutdown = async (signal: NodeJS.Signals) => {
    app.log.info({ signal }, "Encerrando api-gateway")
    await app.close()
    process.exit(0)
  }

  process.on("SIGINT", shutdown)
  process.on("SIGTERM", shutdown)

  await app.listen({ host: config.host, port: config.port })
}

start().catch((error: unknown) => {
  console.error("Failed to start api-gateway:", error)
  process.exit(1)
})
