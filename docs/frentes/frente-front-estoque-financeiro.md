# Frente · Front · Estoque e financeiro

> Guia da frente para quem vai escolher a cadeira. ERP Lite · Senac Software · turma 6570. Índice de todas as frentes: `13-frentes-do-time.md`.

**Resumo.** Duas telas de operação: saldo e entrada de mercadoria, e contas a receber com baixa de pagamento. Carga média e irregular, com picos nas noites em que estoque e financeiro entram no fluxo da venda.

## 1. O que esta frente entrega para a Rede Pedrini

O **Tiago** (estoquista) hoje controla o estoque em planilha. A **Sandra** (financeiro) descobre que um cliente atrasou quando o prazo já passou. Esta frente entrega as duas telas.

- **Estoque:** saldo por produto, entrada de mercadoria e a recusa de saída sem saldo. Critério de sucesso do cliente: "O estoque do atacado fica num só lugar, e o pedido sem saldo suficiente é recusado".
- **Financeiro:** contas a receber com vencimento, por situação (em aberto ou paga), e a marcação de pagamento. Critério de sucesso: "O financeiro consulta as contas a receber por situação e por vencimento, e marca como pagas".
- A dor "vencimentos que passam" é resolvida aqui: a lista deve deixar o vencimento bem visível.

## 2. O que é seu: telas, rotas e chamadas

**Rotas e telas:**

| Rota | Tela | Chamadas do contrato |
|---|---|---|
| `/estoque` | Lista de saldos e formulário de entrada | `GET /stocks`, `POST /stock-movements` (`type` `in`, `origin` `manual` ou `purchase`) |
| `/financeiro` | Lista de contas a receber e ação de pagar | `GET /receivables`, `POST /receivables/{id}/pay` |

**Campos do contrato:** saldo (`productId`, `quantity`), movimento (`type`, `productId`, `quantity`, `origin`), conta (`id`, `orderId`, `amount`, `dueDate`, `status`, com `open` ou `paid`).

**Erros que a tela mostra:** quantidade vazia (400, `validation`), saída sem saldo (`insufficient_stock`) e pagamento recusado (422, `payment_failed`, a conta continua `open`).

**Exemplos na API estática:** saldos 120, 40 e 15. A conta do pedido 1041 vence em 2027-01-20. `/receivables/rcv_falha/pay` devolve a falha de pagamento.

**Tabelas atrás de você:** `inventory.stocks`, `inventory.stock_movements`, `finance.receivables`.

## 3. Cartões do backlog que esta frente cobre

| Cartão | O que é | Parte do front |
|---|---|---|
| I1 | Consultar saldo | Lista com saldo visível |
| I2 | Registrar entrada | Formulário e saldo resultante |
| I3 | Recusar saída sem saldo | Exibir a recusa de forma compreensível |
| F1 | Listar contas a receber | Lista e filtro por situação |
| F2 | Registrar pagamento | Ação de pagar e atualização da lista |

## 4. De quem você depende e quem depende de você

**Você depende de:**
- **Casca:** layout, rotas e componentes base.
- **Cadastros (front):** o nome do produto na lista de saldos vem de `/products`.
- **`inventory-service` e `finance-service`:** quando existirem. Até lá, a API estática.
- **Pedido e `sales-service`:** a conta a receber nasce da confirmação da venda. Para ver o fluxo real no financeiro, a venda precisa estar confirmando.

**Dependem de você:**
- **Casca (Início):** os indicadores "menor saldo" e "a receber" usam os dados de estoque e de financeiro. Exponha os contextos de forma reaproveitável.
- **QA:** estoque entra em teste em 16 e 17/12. Financeiro, entre 12 e 14/01.
- **Demonstração:** "venda confirmada baixa o estoque e gera conta a receber" só aparece na tela se as duas listas estiverem corretas.

## 5. Tecnologias e o que você pratica

**Usa:** React 18, TypeScript, Vite, Tailwind 4, `react-router-dom`, Context API, `fetch` via `api()`.

**Ferramenta de design:** FigCraft, onde está o protótipo navegável `erp-design-system.figcraft` (referência das telas, não substituição da tela implementada). Baixar o FigCraft em https://getartcraft.com/apps/figcraft. O arquivo do protótipo está na pasta de documentos do projeto, no Drive.

**Você pratica e aprende:**
- Duas telas de **lista com ação** (entrada de estoque e pagamento) e atualização da lista depois da ação.
- Tratamento de erros de regra de negócio vindos do serviço (409 e 422), com mensagem clara ao usuário.
- Formatação de números, moeda em reais e datas no fuso America/Sao_Paulo.
- Filtro por situação e destaque de vencimento.
- Reuso de dados entre telas (Início usa suas listas).

**Perfil que combina:** quem gosta de regra de negócio com número, lista e estado. Ritmo médio, com picos pontuais.

## 6. Demanda ao longo das 19 noites

O calendário tem 19 noites, das 19:00 às 22:00, na sala 206, com o Adriano. Em dezembro as noites são 08, 09, 10, 16 e 17. De 21/12 a 08/01 há recesso, sem aula. Em janeiro as noites vão de 12 a 29, de segunda a sexta. Os marcos são M1 em 08/12, M2 em 17/12, M3 em 13/01, M4 em 18/01, M5 em 20/01 e M6 em 29/01.

A escala **Alta**, **Média**, **Baixa** e **Sem demanda** é uma **estimativa** feita a partir do backlog (`10-backlog-inicial.md`), do contrato (`contracts/api.html`) e do cronograma. Não é medição. O ritmo real aparece nas primeiras noites, e o Adriano ajusta o recorte no Trello. Uma noite com carga Baixa não é noite livre: é a hora de preparar a próxima etapa, revisar PR de colega e apoiar outra frente (seção final deste guia).

### Resumo por fase

| Fase | Quando | Carga | O que acontece |
|---|---|---|---|
| Fase 1 · até o M2 | noites 1 a 5 (08, 09, 10, 16 e 17/12) | Média | Noite 2: primeiras telas, o saldo de estoque e a lista de contas a receber, contra a API estática. Noite 5 (17/12): entrada de estoque e regra de saldo insuficiente. O pagamento de contas vem depois. |
| Fase 2 · rumo ao M3 | noites 6 a 8 (12, 13 e 14/01) | Média | Média, com pico em 14/01. Noite 7: venda confirmada baixa o estoque, e o saldo da tela precisa refletir. Noite 8 (14/01): financeiro, contas geradas pela venda e consulta por situação. |
| Fase 3 · fluxo e distribuição | noites 9 a 12 (15, 18, 19 e 20/01), com M4 e M5 | Média a alta | Média a alta, com pico em 18/01. Noite 10: fluxo principal completo, com a recusa de saída visível. Noites 11 e 12: correções. |
| Fase 4 · correções e ensaio | noites 13 a 16 (21, 22, 25 e 26/01), escopo congelado | Baixa a média | Correções de QA e de distribuição. |
| Fase 5 · síntese | noites 17 a 19 (27, 28 e 29/01), com o M6 | Baixa | Apoio à demonstração. |

Recesso de 21/12 a 08/01: sem aula e sem demanda prevista. O Trello, o contrato e o repositório continuam como referência para quem quiser adiantar algo.

### Noite a noite (estimativa)

| Noite | Data | Marco | Carga | O que pesa nessa noite (estimativa) |
|---|---|---|---|---|
| 1 | 08/12 (terça) | M1 | Baixa | Escolha da cadeira e leitura do contrato. |
| 2 | 09/12 (quarta) |  | Média | Primeiras telas: saldo de estoque e lista de contas a receber contra a API estática. |
| 3 | 10/12 (quinta) |  | Baixa |  |
| 4 | 16/12 (quarta) |  | Média | Preparar entrada de estoque e estados de interface. |
| 5 | 17/12 (quinta) | M2 | Alta | M2. Entrada de estoque e saldo insuficiente. |
| 6 | 12/01 (terça) |  | Baixa |  |
| 7 | 13/01 (quarta) | M3 | Média | M3. Saldo reflete a venda confirmada. |
| 8 | 14/01 (quinta) |  | Alta | Financeiro: lista por situação e pagamento. |
| 9 | 15/01 (sexta) |  | Média | Integração com o gateway. |
| 10 | 18/01 (segunda) | M4 | Alta | M4. Fluxo inteiro e recusa de saída sem saldo visível. |
| 11 | 19/01 (terça) |  | Média | Correções do QA. |
| 12 | 20/01 (quarta) | M5 | Média | M5. |
| 13 | 21/01 (quinta) |  | Média |  |
| 14 | 22/01 (sexta) |  | Baixa |  |
| 15 | 25/01 (segunda) |  | Baixa |  |
| 16 | 26/01 (terça) |  | Baixa |  |
| 17 | 27/01 (quarta) |  | Baixa |  |
| 18 | 28/01 (quinta) |  | Baixa |  |
| 19 | 29/01 (sexta) | M6 | Baixa | M6. |

**Leitura honesta da curva.** Duas ondas: **16 e 17/12** (estoque) e **13 a 19/01** (estoque refletindo a venda e financeiro). Entre elas, o recesso. É uma carga **média**, com mais risco de integração do que de volume de tela.

## 7. Quando sobrar fôlego

Entre as ondas, e depois do M4, esta cadeira tem fôlego. O apoio mais natural:

- **Pedido (front):** o fluxo de recusa por falta de saldo (S3) conversa direto com sua tela de estoque. Dá para dividir a exibição de erros de regra.
- **Casca:** Início, que usa seus indicadores.
- **QA:** montar os casos de saldo (entrada, saída com e sem saldo) e de pagamento (sucesso e recusa).
- **Backend `inventory-service` e `finance-service`:** conferir se as respostas batem com a tela.

Apoio é prática normal de software house: a entrega é do time. Antes de assumir um cartão de outra frente, combine com o Adriano (tech lead). O apoio fica registrado no cartão, e o dono da frente continua sendo o dono dela.

## 8. Pontos a fechar com o Adriano

- Formato do filtro de `GET /receivables` por situação (F1). O contrato v1 lista a rota, e o filtro é critério de aceite do cartão.
- Regra do vencimento: o contrato traz `dueDate`, e a regra de como ele nasce na venda ainda não está escrita.
- Se a entrada de estoque referencia fornecedor (R3, "se essa ligação tiver entrado no contrato").
