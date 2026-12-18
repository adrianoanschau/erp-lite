# API estática

Estes JSON são os exemplos da versão 1. O cliente de desenvolvimento lê os mesmos caminhos pelo Vite, na mesma origem.

Nada aqui é gravado. Um POST devolve um exemplo e a lista seguinte continua igual. A exceção é o login: `maria@comercio.local` com qualquer senha não vazia devolve `mock-access-token`. Isso existe só para as telas. O `identity-service` não nasce com senha pronta.

Rotas protegidas pedem `Authorization: Bearer mock-access-token`. Sem token válido a resposta é 401 `unauthorized`. Continuam públicas: `POST /auth/login`, `GET /auth/invitations/{token}` e `POST /auth/invitations/{token}`. `POST /auth/invitations` exige sessão. `POST /auth/setup` exige `X-Setup-Key: mock-setup-key`.

O mock de `POST /auth/setup` devolve um exemplo fixo com o token `setup-valido`; não mantém estado. O serviço real aceita a chave configurada por ambiente e devolve 409 após criar o primeiro usuário.

O contrato que vale é o `contracts/api.html`.
