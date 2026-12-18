# api-gateway

Entrada única do ERP Lite quando os microsserviços estiverem no ar. Valida o JWT nas rotas protegidas, trata CORS e encaminha as chamadas pelos prefixos do contrato v1 (`contracts/api.html`).

**Stack:** Node >= 20 · Fastify · TypeScript (CommonJS) · `jose` · Vitest.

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

### Upstreams indisponíveis e erros do gateway

Todas as falhas geradas pelo próprio gateway seguem o envelope de erro do contrato (`{ "error": { "code", "message" } }`):

| Status | Código                | Quando ocorre                                                                  |
| ------ | --------------------- | ------------------------------------------------------------------------------ |
| `400`  | `invalid_json`        | Corpo da requisição não é JSON válido.                                         |
| `401`  | `unauthorized`        | Rota protegida chamada sem `Authorization: Bearer` válido.                     |
| `404`  | `not_found`           | Caminho fora de `/healthcheck`, `/health`, `/docs` e dos prefixos do contrato. |
| `502`  | `service_unavailable` | Microsserviço de destino fora do ar ou inacessível na rede.                    |
| `504`  | `service_unavailable` | Microsserviço excedeu o limite configurado em `UPSTREAM_TIMEOUT_MS`.           |

### Modo stub / fallback por serviço (`contracts/mock`)

Enquanto apenas parte dos microsserviços está no ar, o gateway pode responder com as fixtures de `contracts/mock/handler.mjs` nos serviços que ainda não existem, mantendo o proxy ativo para os serviços já disponíveis:

- **Por serviço:** defina `mock` na URL daquele serviço (por exemplo, `FINANCE_SERVICE_URL=mock`).
- **Automático para serviços sem URL:** defina `MOCK_FALLBACK=true` e informe apenas as URLs dos serviços que já estão no ar:

```env
MOCK_FALLBACK=true
INVENTORY_SERVICE_URL=http://localhost:8083
```

Nesse exemplo, `/stocks` e `/stock-movements` seguem para o `inventory-service` real, enquanto os demais prefixos respondem pelo stub do contrato.

Mesmo quando `identity` está em modo `mock`, a validação JWT do gateway continua ativa: `POST /auth/login` assina um JWT HS256 real com `JWT_SECRET` (aceitando as credenciais do mock) para que as chamadas seguintes funcionem tanto nos serviços em stub quanto nos microsserviços reais.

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
pnpm gateway:dev                        # atalho na raiz para subir o gateway em modo dev
pnpm gateway:stub                       # C2: todos os prefixos via contracts/mock
pnpm --filter api-gateway dev           # desenvolvimento com recarga automática (porta 3000)
pnpm --filter api-gateway dev:stub      # stub completo (fixtures do contrato)
pnpm --filter api-gateway typecheck     # checagem TypeScript
pnpm --filter api-gateway build         # compila para dist/
pnpm --filter api-gateway start         # sobe o build compilado
pnpm --filter api-gateway start:stub    # build + stub completo
pnpm --filter api-gateway test          # executa a suíte de testes
pnpm --filter api-gateway test:coverage # testes com cobertura
```

### Modo C2 · stub completo

Enquanto os microsserviços sobem, o gateway pode atender sozinho o contrato com as fixtures de `contracts/mock/`:

```bash
pnpm gateway:stub
```

Abra `http://localhost:3000/docs` (Swagger) e `http://localhost:3000/healthcheck`.

Fluxo mínimo:

1. `POST /auth/login` com `maria@comercio.local` e qualquer senha → JWT HS256 real.
2. `GET /customers`, `/products`, `/suppliers`, `/stocks`, `/orders`, `/receivables` com `Authorization: Bearer <token>` → fixtures do contrato.
3. `GET /auth/invitations/convite-valido` (público) → link de primeiro acesso.

As fixtures estão em `contracts/mock/data/` e o roteamento em `contracts/mock/handler.mjs`. Trocar um prefixo de `mock` para a URL do serviço real não muda o caminho nem o esquema do contrato.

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
