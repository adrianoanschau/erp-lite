# Frente · Back · `inventory-service` (estoque)

> Guia da frente para quem vai escolher a cadeira. ERP Lite · Senac Software · turma 6570. Índice de todas as frentes: `13-frentes-do-time.md`.

**Resumo.** Saldo por produto, entrada, saída e a regra que impede saldo negativo. Poucos endpoints, mas a regra de consistência pesa na confirmação da venda. Carga média, com pico em 17/12 e entre 13 e 22/01.

## 1. O que esta frente entrega para a Rede Pedrini

A Rede Pedrini controla o estoque em **uma planilha diferente por loja**. Aqui o estoque do atacado passa a viver num só lugar.

- O **Tiago** (estoquista) dá entrada da mercadoria e confere o saldo por produto.
- Quando a **Jéssica** confirma um pedido, o saldo é baixado. Se um item não tem saldo, o serviço **recusa** e não baixa nada.
- Critério de sucesso do cliente: "O estoque do atacado fica num só lugar, e o pedido sem saldo suficiente é recusado".

## 2. O que é seu: telas, rotas e chamadas

**Chamadas do contrato (prefixos `/stocks` e `/stock-movements`):**

| Chamada | O que faz | Respostas |
|---|---|---|
| `GET /stocks` | Lista `productId` e `quantity`. Fixtures: 120, 40 e 15 | 401 sem token |
| `POST /stock-movements` | Recebe `type` (`in` ou `out`), `productId`, `quantity` e `origin` (`manual`, `sale` ou `purchase`) | 400 sem quantidade ou com valor inválido. Saída acima do saldo é recusada com erro previsível e sem alterar o saldo |

**Regras dos cartões:** movimento `in` atualiza o saldo de imediato. Quantidade deve ser positiva. Saída sem saldo responde erro previsível. A confirmação de venda usa a **mesma regra**. Saldo inicial das fixtures documentado, inclusive zero.

**Tabelas (schema `inventory`):** `stocks` (saldo por produto) e `stock_movements` (movimento com tipo, origem e quantidade). A relação é: um estoque registra vários movimentos.

**Cuidado de projeto:** saldo nunca fica negativo, mesmo com duas saídas ao mesmo tempo.

## 3. Cartões do backlog que esta frente cobre

| Cartão | O que é |
|---|---|
| I1 | Consultar saldo (parte do serviço) |
| I2 | Registrar entrada (parte do serviço) |
| I3 | Recusar saída sem saldo (parte do serviço) |
| S3 | Baixar estoque e lançar o financeiro na confirmação (a baixa é sua, a chamada é do `sales-service`) |
| C2 | Subir cada serviço com dados falsos (parte do `inventory-service`) |

## 4. De quem você depende e quem depende de você

**Você depende de:**
- **Adriano:** contrato v1 e gateway.
- **`identity-service`:** token validado pelo gateway.
- **`registry-service`:** o `productId` aponta para o produto. Combinem se o serviço valida a existência do produto.
- **Supabase:** schema `inventory`.

**Dependem de você:**
- **`sales-service`:** a confirmação chama a sua baixa, uma saída por item. A regra de "nenhum item baixa se algum faltar" precisa ser combinada entre vocês dois.
- **Estoque e financeiro (front):** lista de saldos e entrada.
- **QA:** estoque entra em teste em 16 e 17/12, e a recusa de saída é caso central.

## 5. Tecnologias e o que você pratica

**Usa:** a linguagem combinada para o serviço (Java, Python, Node ou PHP), um ORM, PostgreSQL (Supabase, um schema por serviço, tabelas criadas pelo ORM do próprio serviço), a ferramenta de teste unitário da linguagem, uma ferramenta de teste de API (Bruno, Insomnia ou Postman), GitHub (PR para `develop`, Conventional Commits em inglês), Render (deploy do serviço) e variáveis de ambiente em `.env.example`, sem segredo.

A linguagem do serviço (Java, Python, Node ou PHP) fecha na alocação. Este guia vale para qualquer uma delas. O que muda é a ferramenta de teste e o ORM, não o contrato.

**Você pratica e aprende:**
- **Consistência de dados:** transação, bloqueio ou atualização condicional para o saldo nunca ficar negativo.
- **Idempotência e ordem** de movimentos.
- **Regra de negócio simples e rigorosa**, com teste unitário forte (saldo exato, saldo insuficiente, quantidade inválida).
- Integração: ser chamado por outro serviço pelo contrato, sem acesso ao banco dele.

**Perfil que combina:** quem gosta de regra de negócio exata, de transação e de testar casos de borda.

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
| Fase 1 · até o M2 | noites 1 a 5 (08, 09, 10, 16 e 17/12) | Média | Noite 3: modelagem dos saldos e movimentos. Noite 5 (17/12): estoque, saldo e regra de saldo insuficiente. Serviço respondendo o contrato com fixtures. |
| Fase 2 · rumo ao M3 | noites 6 a 8 (12, 13 e 14/01) | Média a alta | Noite 6: persistência. Noite 7 (13/01): baixa na confirmação da venda, primeiro fluxo de ponta a ponta (M3). |
| Fase 3 · fluxo e distribuição | noites 9 a 12 (15, 18, 19 e 20/01), com M4 e M5 | Média a alta | Noites 10 a 12: integração do fluxo, regra de saldo em todo o caminho da venda e deploy. |
| Fase 4 · correções e ensaio | noites 13 a 16 (21, 22, 25 e 26/01), escopo congelado | Baixa a média | Correções e a regra de saldo ainda em ensaio (22/01). |
| Fase 5 · síntese | noites 17 a 19 (27, 28 e 29/01), com o M6 | Baixa | Apoio à demonstração. |

Recesso de 21/12 a 08/01: sem aula e sem demanda prevista. O Trello, o contrato e o repositório continuam como referência para quem quiser adiantar algo.

### Noite a noite (estimativa)

| Noite | Data | Marco | Carga | O que pesa nessa noite (estimativa) |
|---|---|---|---|---|
| 1 | 08/12 (terça) | M1 | Baixa | Escolha do serviço e leitura do contrato. |
| 2 | 09/12 (quarta) |  | Baixa |  |
| 3 | 10/12 (quinta) |  | Média | Modelagem de saldos e movimentos. |
| 4 | 16/12 (quarta) |  | Média | Entrada de estoque e testes unitários. |
| 5 | 17/12 (quinta) | M2 | Alta | M2. Saldo, entrada e saída sem saldo com fixtures. |
| 6 | 12/01 (terça) |  | Média | Persistência: `stocks`, `stock_movements`. |
| 7 | 13/01 (quarta) | M3 | Alta | M3. Baixa na confirmação da venda. |
| 8 | 14/01 (quinta) |  | Média | Ajustes com o `sales-service`. |
| 9 | 15/01 (sexta) |  | Baixa |  |
| 10 | 18/01 (segunda) | M4 | Média | M4. Fluxo principal. |
| 11 | 19/01 (terça) |  | Alta | Regra de saldo: correções do QA. |
| 12 | 20/01 (quarta) | M5 | Alta | M5. Serviço no ambiente de demonstração. |
| 13 | 21/01 (quinta) |  | Média | Correções. |
| 14 | 22/01 (sexta) |  | Média | Ensaio da regra de saldo. |
| 15 | 25/01 (segunda) |  | Baixa |  |
| 16 | 26/01 (terça) |  | Baixa |  |
| 17 | 27/01 (quarta) |  | Baixa |  |
| 18 | 28/01 (quinta) |  | Baixa |  |
| 19 | 29/01 (sexta) | M6 | Baixa | M6. |

**Leitura honesta da curva.** Dois momentos: **17/12** (o serviço responde) e **13 a 22/01** (a confirmação da venda depende da sua regra). É um serviço pequeno, de **carga média**, com risco maior de integração do que de volume.

## 7. Quando sobrar fôlego

Nas noites de carga baixa o inventory-service tem fôlego. O apoio mais natural:

- **`sales-service`:** é o serviço mais pesado em janeiro, e você conhece a ponta de baixa. Pegar um cartão ou o teste de integração da confirmação, em acordo com o tech lead.
- **`finance-service`:** testes unitários e a parte de lançamento.
- **Estoque e financeiro (front):** testar a tela contra o serviço real.
- **QA:** casos de saldo (entrada, saída com e sem saldo, concorrência).

Apoio é prática normal de software house: a entrega é do time. Antes de assumir um cartão de outra frente, combine com o Adriano (tech lead). O apoio fica registrado no cartão, e o dono da frente continua sendo o dono dela.

## 8. Pontos a fechar com o Adriano

- Linguagem do serviço.
- Se `/stock-movements` passa pelo gateway: o README do `api-gateway` lista só `/stocks` entre os prefixos de estoque. Confirmar com o Adriano.
- Código de erro de saída sem saldo em `/stock-movements`. O contrato usa `insufficient_stock` na confirmação do pedido (409). Propor o mesmo aqui.
- Se o serviço valida a existência do `productId`.
