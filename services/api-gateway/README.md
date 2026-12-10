# api-gateway

Entrada única do cliente quando os serviços estiverem no ar. Valida o JWT e encaminha pelos prefixos do contrato: `/auth`, `/customers`, `/products`, `/suppliers`, `/stocks`, `/stock-movements`, `/orders` e `/receivables`.

**Stack (09/12/2026):** Node · Fastify · TypeScript (Adriano). Os cinco serviços de domínio são Java/Spring Boot. Enquanto o gateway não encaminha, o cliente usa a API estática.

Esta pasta entra no workspace do pnpm (`services/*`) por um `package.json` mínimo. Implementação: issue [#101](https://github.com/adrianoanschau/erp-lite/issues/101).
