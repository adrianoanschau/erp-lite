# sales-service

Pedidos, itens e confirmação. Rota `/orders`. Ao confirmar, pede a baixa no estoque e o lançamento da conta a receber.

A linguagem fecha na alocação. O serviço nasce aqui e passa a responder o contrato com dados falsos.

Esta pasta entra no workspace do pnpm (`services/*`) por um `package.json` mínimo. Se a linguagem escolhida não for Node, o pacote sai do workspace e o motivo fica registrado no README.
