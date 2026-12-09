# api-gateway

Entrada única do cliente quando os serviços estiverem no ar. Valida o JWT e encaminha pelos prefixos do contrato: `/auth`, `/customers`, `/products`, `/suppliers`, `/stocks`, `/orders` e `/receivables`.

A linguagem fecha na alocação. Até lá, o cliente usa a API estática.

Esta pasta entra no workspace do pnpm (`services/*`) por um `package.json` mínimo. Se a linguagem escolhida não for Node, o pacote sai do workspace e o motivo fica registrado no README.
