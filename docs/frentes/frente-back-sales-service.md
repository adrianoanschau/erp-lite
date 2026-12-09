# Frente · Back · `sales-service` (vendas)

> Guia da frente para quem vai escolher a cadeira. ERP Lite · Senac Software · turma 6570. Índice de todas as frentes: `13-frentes-do-time.md`.

**Resumo.** Pedido com itens, total calculado no serviço e confirmação que baixa o estoque e lança a conta a receber. É o serviço que conversa com todos os outros. Carga baixa em dezembro e a mais alta do backend em janeiro.

## 1. O que esta frente entrega para a Rede Pedrini

Os pedidos do atacado chegam pelo **WhatsApp** e alguém redigita. Este serviço é onde o pedido passa a viver dentro do sistema.

- A **Jéssica** monta o pedido de um cliente do atacado com itens e quantidades. O **total é calculado pelo serviço**.
- Ao **confirmar**, o serviço pede a baixa no estoque e o lançamento da conta a receber. Se faltar saldo, o pedido continua rascunho.
- Critério de sucesso do cliente: "A confirmação do pedido baixa o estoque e gera a conta a receber com vencimento".
- É o serviço central do fluxo principal que será mostrado na demonstração.

## 2. O que é seu: telas, rotas e chamadas

**Chamadas do contrato (prefixo `/orders`):**

| Chamada | O que faz | Respostas |
|---|---|---|
| `GET /orders`, `GET /orders/{id}` | Lista e detalhe. Pedido: `id`, `customerId`, `status`, `total`, `items`. Item: `productId`, `quantity`, `unitPrice`, `total` | 404 `not_found` |
| `POST /orders` | Cria um rascunho com `customerId` e itens | 400 `validation` (campo do pedido), recusa cliente ou produto inativo |
| `POST /orders/{id}/confirm` | Confirma. Vira `confirmed` e deixa de ser editável | 409 `insufficient_stock` e o pedido continua `draft` |

**Regras dos cartões:** confirmação só com pelo menos um item e cliente válido. Total calculado no serviço. **Se qualquer item não tem saldo, a venda não confirma e nenhum item é baixado.** A confirmação cria uma conta a receber com o valor total, situação `open` e referência ao pedido.

**Chamadas que você faz a outros serviços** (pelo contrato, nunca pelo banco deles): saída de estoque no `inventory-service` (origem `sale`), lançamento de conta no `finance-service`, e consulta de cliente e produto no `registry-service`.

**Tabelas (schema `sales`):** `orders` e `order_items`. Um pedido tem vários itens.

## 3. Cartões do backlog que esta frente cobre

| Cartão | O que é |
|---|---|
| S1 | Montar um pedido (parte do serviço) |
| S2 | Confirmar o pedido (parte do serviço) |
| S3 | Baixar estoque e lançar o financeiro na confirmação (a orquestração é sua) |
| C2 | Subir cada serviço com dados falsos (parte do `sales-service`) |

## 4. De quem você depende e quem depende de você

**Você depende de:**
- **Adriano:** contrato v1, gateway e a **versão do contrato que descreve as chamadas internas** (ver seção 8).
- **`registry-service`:** cliente e produto, ativos e inativos.
- **`inventory-service`:** a baixa de cada item.
- **`finance-service`:** o lançamento da conta.
- **`identity-service`:** token.
- **Supabase:** schema `sales`.

**Dependem de você:**
- **Pedido (front):** a tela monta e confirma pelo seu serviço.
- **`finance-service`:** a conta a receber só nasce da sua confirmação.
- **QA:** venda com saldo e sem saldo, a partir de 12/01.
- **M3 e M4:** os dois marcos de fluxo passam por aqui.

## 5. Tecnologias e o que você pratica

**Usa:** a linguagem combinada para o serviço (Java, Python, Node ou PHP), um ORM, PostgreSQL (Supabase, um schema por serviço, tabelas criadas pelo ORM do próprio serviço), a ferramenta de teste unitário da linguagem, uma ferramenta de teste de API (Bruno, Insomnia ou Postman), GitHub (PR para `develop`, Conventional Commits em inglês), Render (deploy do serviço) e variáveis de ambiente em `.env.example`, sem segredo.

A linguagem do serviço (Java, Python, Node ou PHP) fecha na alocação. Este guia vale para qualquer uma delas. O que muda é a ferramenta de teste e o ORM, não o contrato.

**Você pratica e aprende:**
- **Orquestração entre serviços** pelo contrato: chamar, tratar falha e decidir o que fazer quando uma chamada dá certo e a outra não.
- **Consistência distribuída** na prática: se o estoque baixou e o financeiro falhou, o que acontece?
- **Cálculo no servidor** (total) e validação de entrada.
- **Ciclo de vida** de um objeto (`draft` para `confirmed`).
- Teste unitário com **dublês** (os outros serviços simulados).

**Perfil que combina:** quem gosta de lógica de negócio, de ver sistemas conversando e de resolver o caso difícil.

**Ciclo de trabalho do serviço (valem para todos os serviços):**
1. O serviço sobe com **dados falsos** e responde o contrato (até o M2, em 17/12).
2. A **persistência real** troca o adaptador interno sem mudar rota nem esquema (entre o M2 e o M4).
3. A **integração** entre serviços entra no fluxo de confirmação da venda.
4. **Testes unitários** das regras do próprio serviço acompanham tudo isso, escritos por quem desenvolve o serviço. O QA não os substitui.
5. **Documentação das rotas** no estilo OpenAPI, gerada pelo serviço. Se divergir do HTML do contrato, vale o HTML até o Adriano publicar versão nova.

## 6. Demanda ao longo das 19 noites

O calendário tem 19 noites, das 19:00 às 22:00, na sala 206, com o Adriano. Em dezembro as noites são 08, 09, 10, 16 e 17. De 21/12 a 08/01 há recesso, sem aula. Em janeiro as noites vão de 12 a 29, de segunda a sexta. Os marcos são M1 em 08/12, M2 em 17/12, M3 em 13/01, M4 em 18/01, M5 em 20/01 e M6 em 29/01.

A escala **Alta**, **Média**, **Baixa** e **Sem demanda** é uma **estimativa** feita a partir do backlog (`10-backlog-inicial.md`), do contrato (`contracts/api.html`) e do cronograma. Não é medição. O ritmo real aparece nas primeiras noites, e o Adriano ajusta o recorte no Trello. Uma noite com carga Baixa não é noite livre: é a hora de preparar a próxima etapa, revisar PR de colega e apoiar outra frente (seção final deste guia).

### Resumo por fase

| Fase | Quando | Carga | O que acontece |
|---|---|---|---|
| Fase 1 · até o M2 | noites 1 a 5 (08, 09, 10, 16 e 17/12) | Baixa | Em dezembro o serviço só precisa responder o contrato com dados falsos (M2). É o momento de ler os outros contratos e desenhar a confirmação. |
| Fase 2 · rumo ao M3 | noites 6 a 8 (12, 13 e 14/01) | Alta | Noite 6 (12/01): pedido, itens e totalização. Noite 7 (13/01): confirmar com baixa de estoque e primeira entrega ponta a ponta (M3). Noite 8: refino. |
| Fase 3 · fluxo e distribuição | noites 9 a 12 (15, 18, 19 e 20/01), com M4 e M5 | Média a alta | Noites altas em 18 e 19/01. Noite 10 (18/01): fluxo principal completo (M4). Noite 11: correções do QA. Noite 12: M5. |
| Fase 4 · correções e ensaio | noites 13 a 16 (21, 22, 25 e 26/01), escopo congelado | Baixa a média | Ensaio e correções. |
| Fase 5 · síntese | noites 17 a 19 (27, 28 e 29/01), com o M6 | Baixa | Apoio à demonstração. |

Recesso de 21/12 a 08/01: sem aula e sem demanda prevista. O Trello, o contrato e o repositório continuam como referência para quem quiser adiantar algo.

### Noite a noite (estimativa)

| Noite | Data | Marco | Carga | O que pesa nessa noite (estimativa) |
|---|---|---|---|---|
| 1 | 08/12 (terça) | M1 | Baixa | Escolha do serviço e leitura do contrato. |
| 2 | 09/12 (quarta) |  | Baixa |  |
| 3 | 10/12 (quinta) |  | Baixa |  |
| 4 | 16/12 (quarta) |  | Baixa |  |
| 5 | 17/12 (quinta) | M2 | Média | M2. Serviço responde o contrato com fixtures (pedidos 1041 e 1042). |
| 6 | 12/01 (terça) |  | Alta | Pedido, itens e totalização. Persistência. |
| 7 | 13/01 (quarta) | M3 | Alta | M3. Confirmar com baixa de estoque. Primeira entrega ponta a ponta. |
| 8 | 14/01 (quinta) |  | Alta | Lançamento da conta a receber com o `finance-service`. |
| 9 | 15/01 (sexta) |  | Média | Integração com o gateway. |
| 10 | 18/01 (segunda) | M4 | Alta | M4. Fluxo principal integrado. |
| 11 | 19/01 (terça) |  | Alta | Correções do QA e consistência. |
| 12 | 20/01 (quarta) | M5 | Média | M5. |
| 13 | 21/01 (quinta) |  | Média |  |
| 14 | 22/01 (sexta) |  | Média | Ensaio do fluxo. |
| 15 | 25/01 (segunda) |  | Baixa |  |
| 16 | 26/01 (terça) |  | Baixa |  |
| 17 | 27/01 (quarta) |  | Baixa |  |
| 18 | 28/01 (quinta) |  | Baixa |  |
| 19 | 29/01 (sexta) | M6 | Baixa | M6. |

**Leitura honesta da curva.** Dezembro é leve e janeiro, de **12 a 20/01**, é o período mais pesado do backend. A dificuldade não é o volume, é a **integração**: o serviço só fica pronto quando o estoque e o financeiro também estão. Quem escolhe vendas aceita um mês de dezembro mais leve em troca de uma etapa de janeiro intensa.

## 7. Quando sobrar fôlego

Em dezembro, o sales-service tem fôlego. O apoio mais natural:

- **`identity-service`:** é o serviço mais urgente em dezembro. Pegar um cartão (por exemplo, convite ou primeiro acesso), em acordo com o tech lead.
- **`registry-service` e `inventory-service`:** revisar PR e escrever testes de contrato.
- **QA:** montar os casos de venda e a coleção de chamadas do fluxo.
- **Pedido (front):** combinar o formato de erro `insufficient_stock` e testar a tela.

Em janeiro, o fôlego é menor. É a hora de receber apoio de quem terminou antes. Apoio é prática normal de software house: a entrega é do time. Antes de assumir um cartão de outra frente, combine com o Adriano (tech lead). O apoio fica registrado no cartão, e o dono da frente continua sendo o dono dela.

## 8. Pontos a fechar com o Adriano

- Linguagem do serviço.
- **Chamadas internas entre serviços:** o contrato v1 descreve as rotas que o cliente usa e não descreve o lançamento da conta a receber pelo `sales-service`. A operação precisa entrar em uma versão do contrato, publicada pelo Adriano.
- O que fazer se a baixa de estoque der certo e o lançamento falhar (compensação).
- Confirmar duas vezes o mesmo pedido: idempotente ou recusado (S2)?
