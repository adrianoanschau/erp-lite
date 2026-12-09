# Frente · Back · `finance-service` (financeiro)

> Guia da frente para quem vai escolher a cadeira. ERP Lite · Senac Software · turma 6570. Índice de todas as frentes: `13-frentes-do-time.md`.

**Resumo.** Contas a receber que nascem da venda, consulta por situação e baixa de pagamento. Poucos endpoints e regras claras. É o serviço de menor volume do backend.

## 1. O que esta frente entrega para a Rede Pedrini

Na Rede Pedrini, as contas a receber dos clientes do atacado **vencem sem ninguém perceber**. Este serviço dá a visibilidade.

- A **Sandra** (financeiro do atacado) consulta as contas por situação e por vencimento e marca como paga.
- As contas **nascem da confirmação do pedido**: valor total, vencimento, situação `open`.
- Critério de sucesso do cliente: "O financeiro consulta as contas a receber por situação e por vencimento, e marca como pagas".

## 2. O que é seu: telas, rotas e chamadas

**Chamadas do contrato (prefixo `/receivables`):**

| Chamada | O que faz | Respostas |
|---|---|---|
| `GET /receivables` | Lista contas com `id`, `orderId`, `amount`, `dueDate`, `status` (`open` ou `paid`). Filtro por situação (F1) | 401 sem token |
| `POST /receivables/{id}/pay` | Marca como paga e devolve a conta com `paid`. Recusa pagar de novo o que já está `paid` | 422 `payment_failed` e a conta continua `open` |

**Exemplo:** a conta do pedido 1041 vence em 2027-01-20 e está `open`. Na API estática, `/receivables/rcv_falha/pay` devolve a falha.

**Regras dos cartões:** valor pago corresponde ao valor da conta (sem pagamento parcial no recorte). A conta é criada com valor total, situação `open` e referência ao pedido.

**Tabela (schema `finance`):** `receivables` (`id`, `order_id`, `amount`, `due_date`, `status`). `order_id` aponta para o pedido pelo contrato, sem chave estrangeira entre schemas.

## 3. Cartões do backlog que esta frente cobre

| Cartão | O que é |
|---|---|
| F1 | Listar contas a receber (parte do serviço) |
| F2 | Registrar pagamento (parte do serviço) |
| S3 | Baixar estoque e lançar o financeiro na confirmação (a criação da conta é sua) |
| C2 | Subir cada serviço com dados falsos (parte do `finance-service`) |

## 4. De quem você depende e quem depende de você

**Você depende de:**
- **Adriano:** contrato v1, gateway e a versão do contrato que descreve o **lançamento da conta pelo `sales-service`**.
- **`sales-service`:** é quem chama o lançamento.
- **`identity-service`:** token.
- **Supabase:** schema `finance`.

**Dependem de você:**
- **Estoque e financeiro (front):** a tela de contas.
- **`sales-service`:** a confirmação só termina se o lançamento funciona.
- **QA:** financeiro entra em teste entre 12 e 14/01.

## 5. Tecnologias e o que você pratica

**Usa:** a linguagem combinada para o serviço (Java, Python, Node ou PHP), um ORM, PostgreSQL (Supabase, um schema por serviço, tabelas criadas pelo ORM do próprio serviço), a ferramenta de teste unitário da linguagem, uma ferramenta de teste de API (Bruno, Insomnia ou Postman), GitHub (PR para `develop`, Conventional Commits em inglês), Render (deploy do serviço) e variáveis de ambiente em `.env.example`, sem segredo.

A linguagem do serviço (Java, Python, Node ou PHP) fecha na alocação. Este guia vale para qualquer uma delas. O que muda é a ferramenta de teste e o ORM, não o contrato.

**Você pratica e aprende:**
- Regra de negócio com **datas e valores** (vencimento, valor da conta, não pagar duas vezes).
- **Filtro por situação** e ordenação por vencimento.
- Integração: ser chamado pelo serviço de vendas pelo contrato.
- Teste unitário de regras de pagamento (sucesso, recusa, repetição).

**Perfil que combina:** quem gosta de regra limpa, de testes rigorosos e de ter mais tempo para apoiar colegas.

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
| Fase 1 · até o M2 | noites 1 a 5 (08, 09, 10, 16 e 17/12) | Baixa | Noite 5 (17/12, M2): serviço responde o contrato com dados falsos. Dois endpoints. |
| Fase 2 · rumo ao M3 | noites 6 a 8 (12, 13 e 14/01) | Média | Noite 7: persistência. Noite 8 (14/01): contas geradas pela venda e consulta por situação. |
| Fase 3 · fluxo e distribuição | noites 9 a 12 (15, 18, 19 e 20/01), com M4 e M5 | Média | Noites 10 a 12: integração do fluxo, regra de pagamento e deploy. |
| Fase 4 · correções e ensaio | noites 13 a 16 (21, 22, 25 e 26/01), escopo congelado | Baixa a média | Baixa, com o ensaio de 22/01. |
| Fase 5 · síntese | noites 17 a 19 (27, 28 e 29/01), com o M6 | Baixa a sem demanda | Sem demanda prevista nas noites 17 e 18, salvo defeito. Apoio na demonstração. |

Recesso de 21/12 a 08/01: sem aula e sem demanda prevista. O Trello, o contrato e o repositório continuam como referência para quem quiser adiantar algo.

### Noite a noite (estimativa)

| Noite | Data | Marco | Carga | O que pesa nessa noite (estimativa) |
|---|---|---|---|---|
| 1 | 08/12 (terça) | M1 | Baixa | Escolha do serviço e leitura do contrato. |
| 2 | 09/12 (quarta) |  | Baixa |  |
| 3 | 10/12 (quinta) |  | Baixa |  |
| 4 | 16/12 (quarta) |  | Baixa |  |
| 5 | 17/12 (quinta) | M2 | Média | M2. Serviço responde o contrato com fixtures. |
| 6 | 12/01 (terça) |  | Baixa | Persistência: `receivables`. |
| 7 | 13/01 (quarta) | M3 | Média | M3. Combinar a chamada de lançamento com o `sales-service`. |
| 8 | 14/01 (quinta) |  | Alta | Contas geradas pela venda e consulta por situação. |
| 9 | 15/01 (sexta) |  | Baixa |  |
| 10 | 18/01 (segunda) | M4 | Média | M4. Fluxo principal. |
| 11 | 19/01 (terça) |  | Média | Correções do QA. |
| 12 | 20/01 (quarta) | M5 | Média | M5. Serviço no ambiente de demonstração. |
| 13 | 21/01 (quinta) |  | Baixa |  |
| 14 | 22/01 (sexta) |  | Média | Ensaio. |
| 15 | 25/01 (segunda) |  | Baixa |  |
| 16 | 26/01 (terça) |  | Baixa |  |
| 17 | 27/01 (quarta) |  | Sem demanda |  |
| 18 | 28/01 (quinta) |  | Sem demanda |  |
| 19 | 29/01 (sexta) | M6 | Baixa | M6. |

**Leitura honesta da curva.** É o serviço com **menor volume** do backend. O pico é a noite de **14/01** (financeiro) e o fechamento do fluxo (**18 a 20/01**). No restante, a carga é baixa. Se você prefere entregar com folga e ajudar colegas, ele combina.

## 7. Quando sobrar fôlego

O finance-service é o serviço com mais fôlego. O apoio mais natural, em acordo com o tech lead:

- **`sales-service`:** é o mais pesado em janeiro e fala diretamente com o seu. Pegar um cartão, o teste de integração da confirmação ou a consulta de cliente e produto.
- **`identity-service`:** em dezembro, um cartão de convite ou de teste.
- **Estoque e financeiro (front):** testar a tela de contas contra o serviço real.
- **QA:** casos de pagamento (sucesso, recusa, repetição) e a coleção de chamadas.
- **Documentação:** descrever o fluxo de venda ao recebimento para o roteiro da demonstração.

Apoio é prática normal de software house: a entrega é do time. Antes de assumir um cartão de outra frente, combine com o Adriano (tech lead). O apoio fica registrado no cartão, e o dono da frente continua sendo o dono dela.

## 8. Pontos a fechar com o Adriano

- Linguagem do serviço.
- **Regra do vencimento:** o contrato traz `dueDate`, e a regra de como ele nasce na venda (por exemplo, um prazo a partir da confirmação) ainda não está escrita. Combinar com o Adriano.
- **Lançamento da conta pelo `sales-service`:** o contrato v1 não descreve essa operação. Precisa entrar em versão publicada pelo Adriano.
- Formato do filtro por situação em `GET /receivables`.
