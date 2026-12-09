# Frente · Front · Cadastros (clientes, produtos e fornecedores)

> Guia da frente para quem vai escolher a cadeira. ERP Lite · Senac Software · turma 6570. Índice de todas as frentes: `13-frentes-do-time.md`.

**Resumo.** Cadastros são as telas de base do ERP: clientes do atacado, produtos com SKU e fornecedores. Carga concentrada em dezembro e depois leve. Quase tudo que as outras cadeiras usam passa por aqui.

## 1. O que esta frente entrega para a Rede Pedrini

A Rede Pedrini tem hoje uma planilha por loja e **nenhum cadastro único de produto**: o mesmo item aparece com nomes diferentes. Esta frente entrega a tela que resolve isso.

- **Produtos com SKU:** um cadastro único, usado pelo atacado. Critério de sucesso do cliente: "Existe um único cadastro de produtos, com SKU".
- **Clientes do atacado:** restaurantes, lancherias e mercadinhos que compram a prazo. Eles não usam o sistema: a equipe do atacado os cadastra.
- **Fornecedores:** origem das entradas de estoque.
- **Quem usa:** a **Jéssica** (vendedora) escolhe o cliente e os produtos na hora do pedido. O **Tiago** (estoquista) confere produtos e fornecedores. O **Marcio** (gerente) mantém o cadastro limpo, inativando o que saiu de linha.

## 2. O que é seu: telas, rotas e chamadas

**Rotas e telas:**

| Rota | Tela | Chamadas do contrato |
|---|---|---|
| `/clientes` | Lista e formulário de clientes | `GET /customers`, `POST /customers`, `GET` e `PATCH /customers/{id}` |
| `/produtos` | Lista e formulário de produtos | `GET /products`, `POST /products`, `GET` e `PATCH /products/{id}` |
| `/fornecedores` | Lista e formulário de fornecedores | `GET /suppliers`, `POST /suppliers`, `GET` e `PATCH /suppliers/{id}` |
| `/cadastros` | No celular, escolha entre Clientes, Produtos e Fornecedores | Sem chamada própria |

**Campos do contrato:** cliente (`id`, `name`, `email`, `document`, `phone`, `status`), produto (`id`, `name`, `sku`, `price`, `status`), fornecedor (`id`, `name`, `email`, `phone`, `status`). `status` é `active` ou `inactive`. Inativar é `PATCH` com `{ "status": "inactive" }`.

**Erros que a tela mostra:** `validation` com `field` (por exemplo, `name` vazio, 400). O documento duplicado vem como erro de campo. O código exato desse erro ainda não está no contrato v1 (ver seção 8).

**Ponto de partida no repositório:** `src/context/CustomersContext.tsx` já busca, cria e atualiza clientes. Produtos e fornecedores seguem o mesmo padrão.

**Tabelas atrás de você** (do `registry-service`, schema `registry`): `customers`, `products`, `suppliers`.

## 3. Cartões do backlog que esta frente cobre

| Cartão | O que é | Parte do front de cadastros |
|---|---|---|
| R1 | Gerenciar clientes | Tela de lista e formulário, estados vazio, carregando e erro, cliente inativo fora de venda nova |
| R2 | Gerenciar produtos | Tela de catálogo com SKU, preço e situação |
| R3 | Gerenciar fornecedores | Tela e formulário |

## 4. De quem você depende e quem depende de você

**Você depende de:**
- **Casca:** layout, rotas e componentes base (`ui/`). Por isso a casca abre o PR cedo, ainda em 09/12.
- **`registry-service`:** quando existir. Até lá, a API estática responde `/customers`, `/products` e `/suppliers`.
- **T1 e T2 (Adriano):** a API estática passa a exigir token (T1).

**Dependem de você:**
- **Pedido (front):** precisa de **clientes ativos** e **produtos ativos** para montar o pedido. Reaproveite os contextos que você cria.
- **Estoque e financeiro (front):** a lista de saldos precisa do nome do produto, que vem de `/products`.
- **QA:** a primeira rodada de teste de tela é a de cadastros (16 e 17/12).

## 5. Tecnologias e o que você pratica

**Usa:** React 18, TypeScript, Vite, Tailwind 4, `react-router-dom`, Context API, `fetch` via `api()` em `src/api/client.ts`.

**Ferramenta de design:** FigCraft, onde está o protótipo navegável `erp-design-system.figcraft` (referência das telas, não substituição da tela implementada). Baixar o FigCraft em https://getartcraft.com/apps/figcraft. O arquivo do protótipo está na pasta de documentos do projeto, no Drive.

**Você pratica e aprende:**
- Formulários com validação e erros por campo vindos da API.
- Padrão de **contexto de dados** (carregar, criar, atualizar) repetido em três recursos.
- Estados de interface (vazio, carregando, erro) ligados à resposta da chamada, não a dado inventado.
- Tradução de valor de contrato para rótulo (`active` para "Ativo").
- Tipos TypeScript derivados do contrato.

**Perfil que combina:** quem gosta de formulário, validação e de entregar telas completas e polidas. Ritmo forte no começo, depois constante.

## 6. Demanda ao longo das 19 noites

O calendário tem 19 noites, das 19:00 às 22:00, na sala 206, com o Adriano. Em dezembro as noites são 08, 09, 10, 16 e 17. De 21/12 a 08/01 há recesso, sem aula. Em janeiro as noites vão de 12 a 29, de segunda a sexta. Os marcos são M1 em 08/12, M2 em 17/12, M3 em 13/01, M4 em 18/01, M5 em 20/01 e M6 em 29/01.

A escala **Alta**, **Média**, **Baixa** e **Sem demanda** é uma **estimativa** feita a partir do backlog (`10-backlog-inicial.md`), do contrato (`contracts/api.html`) e do cronograma. Não é medição. O ritmo real aparece nas primeiras noites, e o Adriano ajusta o recorte no Trello. Uma noite com carga Baixa não é noite livre: é a hora de preparar a próxima etapa, revisar PR de colega e apoiar outra frente (seção final deste guia).

### Resumo por fase

| Fase | Quando | Carga | O que acontece |
|---|---|---|---|
| Fase 1 · até o M2 | noites 1 a 5 (08, 09, 10, 16 e 17/12) | Média a alta | Maior carga de tela em dezembro. Noite 2: primeiras telas, a lista de clientes e a lista de produtos, contra a API estática (Clientes é a mais rápida porque o contexto já existe). Noite 3: modelagem dos cadastros. Noites 4 e 5: Produtos e Fornecedores e os estados de interface. |
| Fase 2 · rumo ao M3 | noites 6 a 8 (12, 13 e 14/01) | Baixa | Troca da API estática pelo serviço real e ajustes de campo. Pedido começa a consumir seus contextos. |
| Fase 3 · fluxo e distribuição | noites 9 a 12 (15, 18, 19 e 20/01), com M4 e M5 | Baixa a média | Integração pelo gateway (18/01) e correções do QA. |
| Fase 4 · correções e ensaio | noites 13 a 16 (21, 22, 25 e 26/01), escopo congelado | Baixa | Correções pontuais. |
| Fase 5 · síntese | noites 17 a 19 (27, 28 e 29/01), com o M6 | Baixa | Apoio à demonstração. |

Recesso de 21/12 a 08/01: sem aula e sem demanda prevista. O Trello, o contrato e o repositório continuam como referência para quem quiser adiantar algo.

### Noite a noite (estimativa)

| Noite | Data | Marco | Carga | O que pesa nessa noite (estimativa) |
|---|---|---|---|---|
| 1 | 08/12 (terça) | M1 | Baixa | Escolha da cadeira e leitura do contrato. |
| 2 | 09/12 (quarta) |  | Média | Primeiras telas: lista de clientes e lista de produtos contra a API estática. |
| 3 | 10/12 (quinta) |  | Média | Modelagem dos cadastros. Formulário de Clientes com erro de campo. |
| 4 | 16/12 (quarta) |  | Alta | Produtos e Fornecedores. Estados vazio, carregando e erro. |
| 5 | 17/12 (quinta) | M2 | Alta | M2. Cadastros utilizáveis contra a API estática ou o serviço. |
| 6 | 12/01 (terça) |  | Baixa | Troca para o serviço real, se já estiver no ar. |
| 7 | 13/01 (quarta) | M3 | Baixa |  |
| 8 | 14/01 (quinta) |  | Baixa |  |
| 9 | 15/01 (sexta) |  | Baixa |  |
| 10 | 18/01 (segunda) | M4 | Média | M4. Fluxo inteiro: cadastrar, vender, baixar estoque, lançar financeiro. |
| 11 | 19/01 (terça) |  | Média | Correções do QA. |
| 12 | 20/01 (quarta) | M5 | Baixa |  |
| 13 | 21/01 (quinta) |  | Baixa |  |
| 14 | 22/01 (sexta) |  | Baixa |  |
| 15 | 25/01 (segunda) |  | Baixa |  |
| 16 | 26/01 (terça) |  | Baixa |  |
| 17 | 27/01 (quarta) |  | Baixa |  |
| 18 | 28/01 (quinta) |  | Baixa |  |
| 19 | 29/01 (sexta) | M6 | Baixa | M6. |

**Leitura honesta da curva.** O trabalho pesado é **de 09 a 17/12**. Depois do M2 a carga cai e fica baixa até o fim, com um pico pequeno em 18 e 19/01. É a cadeira com **mais folga em janeiro**. Se você prefere um ritmo de entrega antecipada e depois apoiar colegas, ela combina.

## 7. Quando sobrar fôlego

Depois de 17/12 a cadeira de cadastros tem fôlego. O apoio mais natural:

- **Pedido (front):** montar o seletor de cliente e de produto do pedido, que reaproveita seus contextos. É a cadeira mais carregada em janeiro.
- **Estoque e financeiro (front):** a lista de saldos e a tela de entrada, que dependem de produtos.
- **QA:** revisar o plano de teste dos cadastros e escrever casos de borda (documento duplicado, cliente inativo).
- **Backend `registry-service`:** testar as respostas do serviço contra a tela e apontar divergências do contrato.

Apoio é prática normal de software house: a entrega é do time. Antes de assumir um cartão de outra frente, combine com o Adriano (tech lead). O apoio fica registrado no cartão, e o dono da frente continua sendo o dono dela.

## 8. Pontos a fechar com o Adriano

- Código do erro de documento duplicado (R1 e R3): o contrato v1 só tem `validation` com `field`. Propor ao Adriano, que publica a versão nova.
- Unicidade do SKU: o cliente pediu um cadastro único com SKU. O cartão R2 não fixa a regra. Confirmar com o Adriano.
- Se `/cadastros` no celular é só um menu ou já mostra a lista do primeiro recurso (ver protótipo no FigCraft).
