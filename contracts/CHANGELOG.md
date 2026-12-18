# Changelog · Contrato ERP Lite

Versões publicadas de `api.html` e da API estática em `mock/`. Só o gerente de projetos altera estes arquivos na publicação.

Formato: data (America/Sao_Paulo) · o que mudou · impacto.

## Como propor mudança

1. Abra ou comente no cartão / PR descrevendo a lacuna.
2. Cite o impacto no **cliente** e nos **serviços** afetados.
3. Espere a versão publicada. Não edite `api.html` nem `mock/` sem o gerente de projetos.

Mudança incompatível (quebra cliente ou serviço que já segue a versão atual) só entra em **versão nova**, com entrada neste arquivo. Depois do **M5 (20/01/2027)** o escopo do contrato permanece congelado.

## v1 · 08/12/2026

Publicação inicial do contrato.

- HTML em `api.html`: operações de `auth`, `customers`, `products`, `suppliers`, `stocks`, `stock-movements`, `orders` e `receivables`, com exemplos de pedido e resposta.
- API estática em `mock/`, mesmos caminhos em JSON.
- Autenticação: JWT em `Authorization: Bearer`. Rotas públicas e protegidas documentadas.
- Esquema único de erro (`validation`, `invalid_credentials`, `unauthorized`, `invalid_token`, `invalid_json`, `not_found`, `insufficient_stock`, `payment_failed`).

Impacto: cliente e todos os serviços passam a programar contra esta referência.

## Atualização compatível · 17/12/2026

- A0: inclusão de `POST /auth/setup`, protegido por `X-Setup-Key`, com configuração do administrador por ambiente, resposta 201 com link de primeiro acesso e erros 400, 401, 409 e 500 documentados.
- O envio do e-mail pelo Resend fica adiado nesta etapa; o serviço devolve o link no JSON. O mock usa a chave `mock-setup-key` e a fixture de token `setup-valido`.
