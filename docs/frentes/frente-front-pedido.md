# Frente · Front · Pedido

> Guia da frente para quem vai escolher a cadeira. ERP Lite · Senac Software · turma 6570. Índice de todas as frentes: `13-frentes-do-time.md`.

**Resumo.** A tela de pedidos é o coração do fluxo: monta o pedido, calcula o total, confirma e mostra o resultado da baixa de estoque. Carga leve em dezembro e a mais alta do front em janeiro.

## 1. O que esta frente entrega para a Rede Pedrini

Hoje os pedidos do atacado chegam pelo **WhatsApp** e alguém redigita. Esta frente entrega o pedido dentro do sistema.

- A **Jéssica** (vendedora interna) recebe o pedido do cliente do atacado, monta o pedido com cliente e itens, vê o total e confirma a venda.
- Ao confirmar, o estoque é baixado e a conta a receber nasce. Se faltar saldo, o pedido é recusado e a Jéssica entende por quê.
- Critério de sucesso do cliente: "O pedido do cliente do atacado é registrado no sistema, sem depender do WhatsApp" e "A confirmação do pedido baixa o estoque e gera a conta a receber com vencimento".
- É o trecho que a Rede Pedrini mais vai ver na demonstração de 29/01.

## 2. O que é seu: telas, rotas e chamadas

**Rota e telas:**

| Rota | Tela | Chamadas do contrato |
|---|---|---|
| `/vendas` | Lista de pedidos, bloco escuro com o total do dia, montagem do pedido e confirmação | `GET /orders`, `GET /orders/{id}`, `POST /orders` (rascunho), `POST /orders/{id}/confirm` |

**Campos do contrato:** pedido (`id`, `customerId`, `status`, `total`, `items`) e item (`productId`, `quantity`, `unitPrice`, `total`). `status` é `draft` ou `confirmed`.

**O que a tela faz:** escolhe cliente ativo, adiciona, altera e remove itens do rascunho, mostra o total calculado **no serviço** (não só no cliente), confirma e exibe sucesso ou recusa. Pedido confirmado deixa de ser editável.

**Erros que a tela mostra:** cliente ou produto inativo, confirmação sem item, `insufficient_stock` (409, o pedido continua `draft`).

**Exemplos na API estática:** pedido 1042 (rascunho, R$ 18,00, 12 pães da Maria Souza) e 1041 (confirmado, R$ 36,00). `/orders/sem-saldo/confirm` devolve o 409.

**Componente específico:** `SalesSummary` (bloco escuro de Vendas, com os quatro estados).

**Tabelas atrás de você:** `sales.orders` e `sales.order_items`.

## 3. Cartões do backlog que esta frente cobre

| Cartão | O que é | Parte do front |
|---|---|---|
| S1 | Montar um pedido | Formulário de itens, total, cliente e produto ativos |
| S2 | Confirmar o pedido | Ação de confirmar e bloqueio de edição |
| S3 | Baixar estoque e lançar o financeiro na confirmação | Exibir sucesso ou recusa depois da confirmação |

## 4. De quem você depende e quem depende de você

**Você depende de:**
- **Casca:** layout, rotas e componentes base.
- **Cadastros (front):** clientes ativos e produtos ativos para o seletor.
- **`sales-service`**, que por sua vez chama `inventory-service` e `finance-service`. Até lá, a API estática.
- **T2 (Adriano):** hoje `POST /orders` na API estática responde 400 "Informe o nome". Até a correção, criar rascunho contra a API estática falha.

**Dependem de você:**
- **Estoque e financeiro (front):** só mostram o fluxo real quando o pedido confirma.
- **QA:** teste de venda com saldo e sem saldo, a partir de 12/01.
- **Casca (Início):** reaproveita o bloco escuro e a lista de pedidos.
- **Demonstração:** o fluxo principal passa por esta tela.

## 5. Tecnologias e o que você pratica

**Usa:** React 18, TypeScript, Vite, Tailwind 4, `react-router-dom`, Context API, `fetch` via `api()`.

**Ferramenta de design:** FigCraft, onde está o protótipo navegável `erp-design-system.figcraft` (referência das telas, não substituição da tela implementada). Baixar o FigCraft em https://getartcraft.com/apps/figcraft. O arquivo do protótipo está na pasta de documentos do projeto, no Drive.

**Você pratica e aprende:**
- Formulário **dinâmico** com lista de itens (incluir, alterar, remover) e total.
- Estado que cruza telas: cliente e produtos vêm de outras cadeiras.
- Tratamento de **erro de regra de negócio** (409) como parte normal do fluxo, não como falha.
- Ciclo de vida de um objeto (`draft` para `confirmed`) e o que muda na interface em cada estado.
- Integração de ponta a ponta: o que você vê na tela depende de três serviços.

**Perfil que combina:** quem gosta de lógica de estado, formulários mais complexos e de ver o fluxo principal funcionando. Pede paciência na integração.

## 6. Demanda ao longo das 19 noites

O calendário tem 19 noites, das 19:00 às 22:00, na sala 206, com o Adriano. Em dezembro as noites são 08, 09, 10, 16 e 17. De 21/12 a 08/01 há recesso, sem aula. Em janeiro as noites vão de 12 a 29, de segunda a sexta. Os marcos são M1 em 08/12, M2 em 17/12, M3 em 13/01, M4 em 18/01, M5 em 20/01 e M6 em 29/01.

A escala **Alta**, **Média**, **Baixa** e **Sem demanda** é uma **estimativa** feita a partir do backlog (`10-backlog-inicial.md`), do contrato (`contracts/api.html`) e do cronograma. Não é medição. O ritmo real aparece nas primeiras noites, e o Adriano ajusta o recorte no Trello. Uma noite com carga Baixa não é noite livre: é a hora de preparar a próxima etapa, revisar PR de colega e apoiar outra frente (seção final deste guia).

### Resumo por fase

| Fase | Quando | Carga | O que acontece |
|---|---|---|---|
| Fase 1 · até o M2 | noites 1 a 5 (08, 09, 10, 16 e 17/12) | Baixa | Noite 2: primeira tela, a lista de pedidos contra a API estática (1041 e 1042). O restante espera clientes e produtos. Use a folga para estudar o contrato e preparar o formulário. |
| Fase 2 · rumo ao M3 | noites 6 a 8 (12, 13 e 14/01) | Alta | Noite 6 (12/01): pedido, itens e totalização. Noite 7 (13/01): confirmar com baixa de estoque, primeira entrega de ponta a ponta (M3). Noite 8: refinar. |
| Fase 3 · fluxo e distribuição | noites 9 a 12 (15, 18, 19 e 20/01), com M4 e M5 | Média a alta | Noites altas em 18 e 19/01. Noite 10 (18/01): integração do fluxo principal (M4). Noite 11: correções do QA. Noite 12: M5. |
| Fase 4 · correções e ensaio | noites 13 a 16 (21, 22, 25 e 26/01), escopo congelado | Baixa a média | Correções e ensaio do fluxo da demonstração. |
| Fase 5 · síntese | noites 17 a 19 (27, 28 e 29/01), com o M6 | Média | Ensaio e demonstração: o fluxo principal passa por aqui. |

Recesso de 21/12 a 08/01: sem aula e sem demanda prevista. O Trello, o contrato e o repositório continuam como referência para quem quiser adiantar algo.

### Noite a noite (estimativa)

| Noite | Data | Marco | Carga | O que pesa nessa noite (estimativa) |
|---|---|---|---|---|
| 1 | 08/12 (terça) | M1 | Baixa | Escolha da cadeira e leitura do contrato. |
| 2 | 09/12 (quarta) |  | Média | Primeira tela: lista de pedidos contra a API estática. |
| 3 | 10/12 (quinta) |  | Baixa |  |
| 4 | 16/12 (quarta) |  | Baixa |  |
| 5 | 17/12 (quinta) | M2 | Baixa | M2. Rascunho funcionando, se o T2 já tiver corrigido a API estática. |
| 6 | 12/01 (terça) |  | Alta | Pedido, itens e totalização. |
| 7 | 13/01 (quarta) | M3 | Alta | M3. Confirmar com baixa de estoque. Primeira entrega ponta a ponta. |
| 8 | 14/01 (quinta) |  | Média | Refino e estados de erro. |
| 9 | 15/01 (sexta) |  | Média | Integração com o gateway. |
| 10 | 18/01 (segunda) | M4 | Alta | M4. Fluxo principal integrado. |
| 11 | 19/01 (terça) |  | Alta | Correções do QA. |
| 12 | 20/01 (quarta) | M5 | Média | M5. |
| 13 | 21/01 (quinta) |  | Média |  |
| 14 | 22/01 (sexta) |  | Média | Ensaio. |
| 15 | 25/01 (segunda) |  | Baixa |  |
| 16 | 26/01 (terça) |  | Baixa |  |
| 17 | 27/01 (quarta) |  | Média | Roteiro da demonstração. |
| 18 | 28/01 (quinta) |  | Média | Ensaio da apresentação. |
| 19 | 29/01 (sexta) | M6 | Média | M6. |

**Leitura honesta da curva.** Dezembro é leve e janeiro é o mês mais pesado do front: **12 a 19/01**. Não trate o começo leve como folga total. Esse é o tempo de preparar o formulário, ler o contrato de vendas e combinar o seletor com cadastros. É a cadeira com **mais risco de integração**, porque depende de clientes, produtos, estoque e financeiro funcionando.

## 7. Quando sobrar fôlego

Em dezembro, esta cadeira tem fôlego e pode apoiar quem está no pico:

- **Cadastros (front):** pegar a tela de Fornecedores ou de Produtos, com a Cadastros distribuindo o que é mais urgente.
- **Casca:** componentes base e Início.
- **QA:** casos de pedido (rascunho, confirmação, recusa por saldo) já a partir do contrato.
- **Backend `sales-service`:** conferir o contrato do pedido junto do dev do serviço antes de 12/01.

Em janeiro, o fôlego é menor. É a hora de receber apoio, e não de dá-lo. Apoio é prática normal de software house: a entrega é do time. Antes de assumir um cartão de outra frente, combine com o Adriano (tech lead). O apoio fica registrado no cartão, e o dono da frente continua sendo o dono dela.

## 8. Pontos a fechar com o Adriano

- Correção de `POST /orders` na API estática (T2).
- Se o total do dia do bloco escuro vem pronto do serviço ou se o cliente soma a lista de pedidos (decisão de contrato, ver design system).
- Se confirmar duas vezes o mesmo pedido é idempotente ou recusado (S2).
