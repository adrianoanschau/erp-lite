# api-gateway

Entrada única do ERP Lite quando os microsserviços estiverem no ar. Valida o JWT nas rotas protegidas, trata CORS e encaminha as chamadas pelos prefixos do contrato v1 (`contracts/api.html`).

**Stack:** Node >= 20 · Fastify · TypeScript · `jose` · Vitest.

## Rotas e serviços

| Prefixo            | Serviço de destino  | Variável de ambiente    | Padrão local            |
| ------------------ | ------------------- | ----------------------- | ----------------------- |
| `/auth`            | `identity-service`  | `IDENTITY_SERVICE_URL`  | `http://localhost:8081` |
| `/customers`       | `registry-service`  | `REGISTRY_SERVICE_URL`  | `http://localhost:8082` |
| `/products`        | `registry-service`  | `REGISTRY_SERVICE_URL`  | `http://localhost:8082` |
| `/suppliers`       | `registry-service`  | `REGISTRY_SERVICE_URL`  | `http://localhost:8082` |
| `/stocks`          | `inventory-service` | `INVENTORY_SERVICE_URL` | `http://localhost:8083` |
| `/stock-movements` | `inventory-service` | `INVENTORY_SERVICE_URL` | `http://localhost:8083` |
| `/orders`          | `sales-service`     | `SALES_SERVICE_URL`     | `http://localhost:8084` |
| `/receivables`     | `finance-service`   | `FINANCE_SERVICE_URL`   | `http://localhost:8085` |

### Rotas do próprio gateway

- `GET /healthcheck` (alias `GET /health`): verificação de disponibilidade (`200`).
- `GET /docs` e `GET /docs/json`: documentação OpenAPI gerada pelo gateway.

### Autenticação JWT

Rotas públicas (sem cabeçalho `Authorization`):

- `GET /healthcheck`, `GET /health`, `GET /docs`, `GET /docs/*`
- `POST /auth/login`
- `GET /auth/invitations/{token}`
- `POST /auth/invitations/{token}`

Todas as demais rotas dos prefixos do contrato exigem `Authorization: Bearer <accessToken>` assinado em `HS256` com `JWT_SECRET` e claim `sub` preenchida. Sem token válido, o gateway responde `401` no esquema de erro do contrato (`unauthorized`).

Nas chamadas autenticadas, o gateway descarta cabeçalhos `x-user-*` enviados pelo cliente e repassa ao microsserviço os dados verificados do token (`x-user-id`, `x-user-email` e `x-user-name`, quando presentes).

## Como rodar

Na raiz do monorepo:

```bash
pnpm install
```

Copie o arquivo de exemplo se quiser ajustar variáveis localmente:

```bash
cp services/api-gateway/.env.example services/api-gateway/.env
```

Scripts disponíveis:

```bash
pnpm --filter api-gateway dev           # desenvolvimento com recarga automática (porta 3000)
pnpm --filter api-gateway typecheck     # checagem TypeScript
pnpm --filter api-gateway build         # compila para dist/
pnpm --filter api-gateway start         # sobe o build compilado
pnpm --filter api-gateway test          # executa a suíte de testes
pnpm --filter api-gateway test:coverage # testes com cobertura
```

Para apontar o `erp-client` para o gateway local, defina em `apps/erp-client/.env.development`:

```env
VITE_API_BASE_URL=http://localhost:3000
```

## Variáveis de ambiente

Veja a lista completa em [`.env.example`](.env.example).

- Em produção (`NODE_ENV=production`), `JWT_SECRET` é obrigatório e deve ser a mesma chave usada pelo `identity-service`.
- Configure `CORS_ORIGIN` com a origem publicada da PWA (ou lista separada por vírgula).

## Deploy no Render

- Root Directory: raiz do monorepo (ou configure os comandos com `--filter api-gateway`).
- Build Command: `pnpm install --frozen-lockfile && pnpm --filter api-gateway build`
- Start Command: `pnpm --filter api-gateway start`
- Health Check Path: `/healthcheck`
