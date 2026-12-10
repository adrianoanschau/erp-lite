# Contrato v1

Referência publicada do ERP Lite para cliente e serviços. Versionamento: [`CHANGELOG.md`](CHANGELOG.md).

| Arquivo | Uso |
|---|---|
| [`api.html`](api.html) | Contrato em HTML: operações, autenticação, esquemas de pedido, resposta e erro, com exemplos. |
| [`mock/`](mock/) | API estática com os mesmos caminhos em JSON (`handler.mjs` + `data/`). |
| [`CHANGELOG.md`](CHANGELOG.md) | Histórico das versões publicadas e regra de proposta de mudança. |

Abrir o HTML no navegador. No desenvolvimento do cliente, o Vite serve a API estática na mesma origem.

## Quem altera o quê

- **Gerente de projetos (Adriano):** publica versão nova em `api.html` e `mock/`, com entrada no `CHANGELOG.md`.
- **Aluno / PR:** propõe mudança no cartão ou no PR, citando impacto no cliente e nos serviços. Não mescla alteração do contrato sem a publicação do gerente de projetos.
- **Depois do M5 (20/01/2027):** escopo do contrato congelado.
