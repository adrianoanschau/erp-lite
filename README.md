# ERP Lite

Monorepo do projeto integrador. O cliente React, em TypeScript, já sobe e já chama a API estática. As telas ainda estão por fazer.

## Planejamento

Os documentos da fase 2 estão em [`docs/`](docs/README.md). O briefing do cliente está em [`docs/00-cliente-rede-pedrini.md`](docs/00-cliente-rede-pedrini.md) e os guias de cada frente em [`docs/frentes/`](docs/frentes/13-frentes-do-time.md). O contexto para o Cursor está em [`AGENTS.md`](AGENTS.md).

## Commits

A mensagem inteira fica em inglês, no padrão Conventional Commits.

```text
feat: add the customer list
fix: reject a sale without stock
```

Uma mensagem fora desse padrão é recusada. O hook também recusa palavra ou acento de português. O nome da tela pode aparecer na frase: Clientes, Produtos, Fornecedores, Estoque, Vendas, Financeiro, Início, Cadastros, Conta. O código é formatado pelo Prettier, com a indentação do EditorConfig.

## Subir

```bash
pnpm install
pnpm dev
```

O cliente abre em `http://localhost:5173`. As rotas do contrato respondem na mesma origem, lendo `contracts/mock`.

O contrato para ler no navegador é `contracts/api.html`.

## Onde entra o trabalho

- Telas: `apps/erp-client/src`. Troque o `Placeholder` de cada rota em `src/App.tsx`.
- Contextos: `src/context/CustomersContext.tsx` já busca, cria e atualiza clientes. Na tela, chame `useCustomers()`. Produtos, fornecedores e os demais seguem esse arquivo.
- Chamadas: `api('/customers')` em `src/api/client.ts`. Com `VITE_API_BASE_URL` vazio, a chamada fica na API estática. Quando o gateway existir, esse endereço aponta para ele.
- Serviços: cada pasta em `services/` entra no workspace do pnpm (`services/*`) com um `package.json` mínimo. A linguagem de cada um fecha na alocação. Se não for Node, o pacote sai do workspace e o motivo fica no README da pasta. A resposta com dados falsos é trabalho da turma, alinhada ao contrato.

## Exemplos que a API estática já devolve

Maria Souza (`maria@comercio.local`), João Lima e Padaria do Bairro. Pão francês, Café 500 g e Leite 1 L. Saldos 120, 40 e 15. Pedidos 1042 (rascunho, R$ 18,00) e 1041 (confirmado, R$ 36,00). A conta do 1041 vence em 20/01/2027.

No login da API estática, `maria@comercio.local` com qualquer senha não vazia devolve um token. Isso não vale para o `identity-service`.
