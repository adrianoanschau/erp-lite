# 13 · Frentes do time

Guias de cada frente do ERP Lite. Projeto Integrador (UC17), turma TDS-6570, fase 2.

## O que é este documento

A Senac Software está construindo o **ERP Lite** para a **Rede Pedrini Supermercados & Atacado**, cliente fictício criado para a simulação. A primeira entrega atende o **atacarejo de Sapucaia do Sul**. A diretora de operações, **Camila Pedrini**, contratou o projeto. Os usuários que vamos imaginar no dia a dia são o **Marcio** (gerente), a **Jéssica** (vendas), o **Tiago** (estoque) e a **Sandra** (financeiro).

Neste projeto, cada pessoa tem uma **frente**: Frontend, Backend ou QA. Dentro de Frontend há quatro cadeiras, e dentro de Backend há um serviço para cada pessoa. Este documento é o índice dos guias. Cada guia explica uma cadeira ou um serviço em detalhe, para ajudar a decidir.

A frente de cada pessoa já está fechada:

| Frente | Pessoas |
|---|---|
| Frontend | Guilherme, Ana Júlia, Carol, Bruno |
| Backend | Rodrigo, Levi, Ana Carolina, Arthur, Luisa |
| QA | Giovana |

O **Adriano** é o tech lead, o gerente de projetos e o DBA, e é dono do `api-gateway` e do contrato. Ele é o único professor presente em sala.

O que falta definir: **qual cadeira de cliente fica com cada pessoa do Frontend**, **qual serviço fica com cada pessoa do Backend** e **a linguagem de cada serviço** (Java, Python, Node ou PHP).

## Os guias

- [Front · Casca](frente-front-casca.md) · `frente-front-casca.md`
- [Front · Cadastros](frente-front-cadastros.md) · `frente-front-cadastros.md`
- [Front · Estoque e financeiro](frente-front-estoque-financeiro.md) · `frente-front-estoque-financeiro.md`
- [Front · Pedido](frente-front-pedido.md) · `frente-front-pedido.md`
- [Back · `identity-service`](frente-back-identity-service.md) · `frente-back-identity-service.md`
- [Back · `registry-service`](frente-back-registry-service.md) · `frente-back-registry-service.md`
- [Back · `inventory-service`](frente-back-inventory-service.md) · `frente-back-inventory-service.md`
- [Back · `sales-service`](frente-back-sales-service.md) · `frente-back-sales-service.md`
- [Back · `finance-service`](frente-back-finance-service.md) · `frente-back-finance-service.md`
- [QA](frente-qa.md) · `frente-qa.md`
- Pasta no repositório: [`docs/frentes/`](.)

Cada guia traz as mesmas oito seções: o que a frente entrega para a Rede Pedrini, o que é seu (telas, rotas, chamadas e tabelas), os cartões do backlog, dependências, tecnologias e aprendizado, a demanda nas 19 noites, o apoio a colegas e os pontos a fechar com o Adriano.

## Comparação das frentes

F1 a F5 são as fases do calendário:

- **F1** · até o M2: noites 1 a 5 (08, 09, 10, 16 e 17/12).
- **F2** · rumo ao M3: noites 6 a 8 (12, 13 e 14/01).
- **F3** · fluxo e distribuição: noites 9 a 12 (15, 18, 19 e 20/01), com o M4 e o M5.
- **F4** · correções e ensaio: noites 13 a 16 (21, 22, 25 e 26/01), com escopo congelado.
- **F5** · síntese: noites 17 a 19 (27, 28 e 29/01), com o M6.

Entre 21/12 e 08/01 há recesso, sem aula e sem demanda prevista.

| Frente | O que entrega | F1 | F2 | F3 | F4 | F5 | Perfil que combina |
|---|---|---|---|---|---|---|---|
| [Front · Casca](frente-front-casca.md) | Navegação, acesso, sessão, Conta, PWA instalável e instalador Electron | Média a alta | Baixa a média | Média a alta | Baixa a média | Baixa a média | Gosta de ver o app inteiro, de CSS e de ferramenta de build (PWA e Electron) |
| [Front · Cadastros](frente-front-cadastros.md) | Telas de clientes, produtos (com SKU) e fornecedores | Média a alta | Baixa | Baixa a média | Baixa | Baixa | Gosta de formulário e validação. Ritmo forte no começo, depois leve |
| [Front · Estoque e financeiro](frente-front-estoque-financeiro.md) | Telas de saldo, entrada de estoque, contas a receber e pagamento | Média | Média | Média a alta | Baixa a média | Baixa | Gosta de regra com número, lista e estado. Ritmo médio, com picos |
| [Front · Pedido](frente-front-pedido.md) | Tela de venda: montar, totalizar e confirmar o pedido | Baixa | Alta | Média a alta | Baixa a média | Média | Gosta de lógica de estado e de integração. Dezembro leve, janeiro intenso |
| [Back · `identity-service`](frente-back-identity-service.md) | Setup zero, convite, primeiro acesso, login e sessão (JWT) | Média a alta | Média | Média | Baixa | Baixa | Gosta de segurança e de fluxo bem definido. Urgente no começo |
| [Back · `registry-service`](frente-back-registry-service.md) | Cadastros de clientes, produtos e fornecedores | Média | Baixa a média | Baixa | Baixa | Baixa a sem demanda | Gosta de modelagem e CRUD limpo. Entrega cedo e ajuda depois |
| [Back · `inventory-service`](frente-back-inventory-service.md) | Saldo, entrada e saída, sem saldo negativo | Média | Média a alta | Média a alta | Baixa a média | Baixa | Gosta de regra exata, transação e caso de borda |
| [Back · `sales-service`](frente-back-sales-service.md) | Pedido, total e confirmação que baixa estoque e lança a conta | Baixa | Alta | Média a alta | Baixa a média | Baixa | Gosta de orquestrar serviços e resolver o caso difícil. Pico em janeiro |
| [Back · `finance-service`](frente-back-finance-service.md) | Contas a receber, filtro por situação e pagamento | Baixa | Média | Média | Baixa a média | Baixa a sem demanda | Gosta de regra limpa e de testes rigorosos. Mais folga para apoiar |
| [QA](frente-qa.md) | Plano de teste, execução nos marcos e evidências | Média | Alta | Alta | Média | Média | Atenção a detalhe, escreve claro, olha o produto de ponta a ponta |

**Leia a carga como estimativa.** Ela vem do backlog, do contrato e do cronograma. O ritmo real aparece nas primeiras noites. O Adriano ajusta o recorte no Trello.

### Resumo da comparação

- **Frentes com pico cedo e carga leve depois:** Cadastros (front) e `registry-service`. Entregam em dezembro e têm mais folga em janeiro.
- **Frentes com dezembro leve e janeiro intenso:** Pedido (front) e `sales-service`. Em janeiro o fluxo principal depende deles.
- **Frentes com dois picos:** Casca (09 e 10/12, depois 15 a 20/01) e Estoque e financeiro (17/12, depois 13 a 19/01).
- **Frentes com carga média e risco de integração:** `inventory-service`, `identity-service` (urgente cedo) e QA (pico de 15 a 20/01).
- **Frente de menor volume:** `finance-service`.

### Noite a noite (estimativa)

A = alta, M = média, B = baixa, 0 = sem demanda prevista.

| Noite | Data | Marco | F · Casca | F · Cadastros | F · Estoque e financeiro | F · Pedido | identity-service | registry-service | inventory-service | sales-service | finance-service | QA |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | 08/12 | M1 | B | B | B | B | B | B | B | B | B | M |
| 2 | 09/12 |  | A | M | M | M | M | M | B | B | B | M |
| 3 | 10/12 |  | A | M | B | B | A | M | M | B | B | M |
| 4 | 16/12 |  | M | A | M | B | M | A | M | B | B | M |
| 5 | 17/12 | M2 | M | A | A | B | A | M | A | M | M | M |
| 6 | 12/01 |  | B | B | B | A | M | M | M | A | B | M |
| 7 | 13/01 | M3 | B | B | M | A | M | B | A | A | M | A |
| 8 | 14/01 |  | M | B | A | M | M | B | M | A | A | A |
| 9 | 15/01 |  | A | B | M | M | B | B | B | M | B | M |
| 10 | 18/01 | M4 | M | M | A | A | M | B | M | A | M | A |
| 11 | 19/01 |  | M | M | M | A | A | B | A | A | M | A |
| 12 | 20/01 | M5 | A | B | M | M | M | B | A | M | M | A |
| 13 | 21/01 |  | M | B | M | M | B | B | M | M | B | M |
| 14 | 22/01 |  | M | B | B | M | B | B | M | M | M | M |
| 15 | 25/01 |  | B | B | B | B | B | B | B | B | B | M |
| 16 | 26/01 |  | B | B | B | B | B | B | B | B | B | M |
| 17 | 27/01 |  | B | B | B | M | B | 0 | B | B | 0 | M |
| 18 | 28/01 |  | M | B | B | M | B | 0 | B | B | 0 | M |
| 19 | 29/01 | M6 | M | B | B | M | B | B | B | B | B | M |

## Como a escolha acontece

1. **Leia os guias** das cadeiras e dos serviços da sua frente (Frontend, Backend ou QA). Pense em três coisas: o tipo de problema que você gosta de resolver, o ritmo de carga que combina com você e o que você quer praticar nestas 19 noites.
2. **A conversa é com o tech lead**, na noite de 08/12. O Adriano considera a preferência e a confiança que você declarou no formulário, a cobertura das cadeiras do projeto, o equilíbrio de carga entre as pessoas e a linguagem preferida do serviço.
3. **O Adriano registra** a cadeira ou o serviço de cada pessoa no Trello.
4. **Se o ritmo real mostrar que algo precisa de ajuste**, o Adriano replaneja o recorte da noite seguinte no Trello. A prioridade é o fluxo principal chegar aos marcos, sem expandir o escopo.

## Apoio entre frentes

**Algumas frentes têm menos demanda do que outras, em certos períodos.** Isso é normal, e o time conta com isso. Em uma software house, a entrega pertence ao **time**, e não a cada frente isolada. Quem termina os próprios cartões, passa por um período sem demanda ou percebe que o time precisa **apoia um colega na frente dele**.

**Quando apoiar:**
- Você terminou os seus cartões do período.
- Sua frente está num período sem demanda (veja a tabela noite a noite).
- O time precisa: um marco está perto, um colega está no pico ou um bloqueio travou o fluxo.

**Como apoiar:**
- **Revisar PR:** olhar o PR de um colega contra o critério de aceite do cartão. O repositório exige a aprovação do Adriano e mais uma pessoa com escrita, e o autor não aprova o próprio PR.
- **Pegar um cartão da frente dele**, em acordo com o tech lead. O cartão registra quem apoiou.
- **Testar:** rodar o fluxo e relatar defeito com passo, esperado e obtido.
- **Escrever documentação:** README, passo a passo, roteiro de demonstração.

**Regras do apoio:**
1. **Combine com o Adriano** antes de assumir um cartão de outra frente.
2. **O dono da frente continua sendo o dono dela.** Quem apoia entrega por PR, com revisão.
3. **Registre no cartão** (comentário) que você apoiou e o que fez.
4. **Apoiar não substitui os seus cartões**: o critério de aceite de cada cartão vale igual, e o apoio entra depois dele.
5. **Também vale receber apoio.** Pedir ajuda cedo é parte do trabalho. Bloqueio visível no Trello permite que o Adriano ou um colega atue ainda na noite.

**Quem naturalmente pode apoiar quem** (a ajuda pode ir para qualquer direção, estas são as ligações mais diretas):

| Se o seu período é leve | Você pode apoiar |
|---|---|
| Cadastros (front), depois de 17/12 | Pedido (front), Estoque e financeiro (front), `registry-service` |
| Casca, entre os dois picos (12 a 14/01) | Pedido (front), Início, QA (PWA e instalador) |
| Pedido (front), em dezembro | Cadastros (front), Casca, QA |
| `registry-service`, depois de 17/12 | `sales-service`, `inventory-service`, `finance-service` |
| `finance-service`, a maior parte do tempo | `sales-service`, `identity-service`, QA |
| `sales-service`, em dezembro | `identity-service`, QA |
| `inventory-service`, nas noites leves | `sales-service`, `finance-service` |
| `identity-service`, depois de 19/01 | Casca (tela de acesso), gateway (conversa com o Adriano) |
| QA, quando falta o que testar | Backend (coleção de chamadas), Front (teste no celular), documentação |

## Quem cobre qual cartão (proposta)

O backlog diz o cargo responsável de cada cartão, e não diz de qual cadeira. Esta é a divisão que os guias usam, a confirmar com o Adriano na noite de 08/12.

| Cartões | Front | Back | QA |
|---|---|---|---|
| A0 | | `identity-service` | |
| A1 a A5 | Casca (telas de acesso, sessão e Convidar, proposta) | `identity-service` | |
| R1 a R3 | Cadastros | `registry-service` | |
| I1 a I3 | Estoque e financeiro | `inventory-service` | |
| S1 a S3 | Pedido | `sales-service` (que chama estoque e financeiro) | |
| F1 e F2 | Estoque e financeiro | `finance-service` | |
| U1 a U3, T4, T5 | Casca | | |
| D1 | Casca (distribuição) | | |
| Q1 e Q2 | | | QA |
| C2 | | Todos os serviços | |
| C1, C3, T1 a T3, T6 a T8, D2 | Adriano, ou a definir na noite de 08/12 | | D2 pode acumular com o QA, se o Adriano combinar |

## Onde pedir ajuda

- **Em sala:** o Adriano, em qualquer noite.
- **Fora de sala:** os **consultores** do projeto, de outras áreas, podem ajudar com dúvidas. Peça o contato ao Adriano.
- **Sempre:** o contrato (`contracts/api.html`), a API estática (`contracts/mock/`), o Trello e o repositório [erp-lite](https://github.com/adrianoanschau/erp-lite).

## Pontos em aberto que aparecem nos guias

- Quem fica com cada cadeira e com cada serviço, e a linguagem de cada serviço.
- Divisão dos cartões de acesso e sessão entre a casca e o `identity-service` (proposta acima).
- Chamadas internas entre serviços (baixa de estoque e lançamento da conta a receber na confirmação da venda): o contrato v1 descreve as rotas do cliente, e a operação interna precisa entrar em versão publicada pelo Adriano.
- Regra do vencimento da conta a receber.
- Código de erro para documento duplicado e regra de unicidade do SKU.
- Se o gateway roteia `/stock-movements` (o README do gateway lista só `/stocks`).
- Correção de `POST /orders` na API estática (T2).
