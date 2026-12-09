# 11 · Cenários de montagem

Referência para a alocação apresentada em 08/12/2026. Um único ERP, 10 alunos, equipes no mesmo contrato. Em 04/12/2026 o mapa escolhido é o da linha "sem aluno" na leitura rápida abaixo: quatro no cliente, um por serviço, QA com aluno e tech lead com o Adriano. Em 08/12/2026 as cadeiras fecharam e estão no item 13 de `decisoes-em-aberto.md` e na tabela de alocação de `05-equipes-e-cargos.md`.

## Capacidades já disponíveis

Registradas em 03/12/2026:

- Se ninguém assumir tech lead, o Adriano acumula o cargo.
- UX, fechado em 03/12/2026: nenhum aluno fica com a cadeira. O protótipo navegável das telas fica no FigCraft.
- Banco, fechado em 03/12/2026: nenhum aluno fica com a cadeira. Um PostgreSQL no Supabase, um projeto, um schema por serviço. O diagrama está em `04-arquitetura.md`.

QA permanece com um aluno em todos os cenários. O plano de curso pede teste feito por quem não desenvolveu o trecho. Empacotamento permanece acumulado no dev da casca do cliente.

O que o Adriano entrega no lugar de uma cadeira (coordenação técnica, protótipo das telas, estrutura do banco) entra no produto e fica registrado no cartão. A menção da pessoa continua no cargo que ela assumiu. Ver `09-avaliacao.md`.

## Regra de realocação

Cadeira transversal que esvazia vira cadeira de construção, nesta ordem:

1. Separar `finance-service` de `inventory-service`.
2. Separar `identity-service` de `registry-service`.
3. Separar a tela de pedido das telas de estoque e de financeiro.

A primeira cadeira liberada separa o financeiro do estoque: as duas regras caem nas mesmas noites (19, 20 e 22 jan) e o acúmulo pesa no caminho da confirmação da venda.

A ordem das perguntas é fixa. Cada resposta ajusta o plano antes da pergunta seguinte. Resposta "sim" mantém a cadeira com o aluno. Resposta "não" entrega a função ao Adriano e anda um passo na escada. Os cenários A a E são o mapa que essa sequência produz.

## Fluxo de decisão das cadeiras

```mermaid
flowchart TD
  inicio["Partida"]
  uxFechado["1. UX fechado: sem aluno. Protótipo no FigCraft"]
  escada1["Anda a escada: separa o financeiro"]
  tl{"2. Há aluno para tech lead?"}
  tlSim["Tech lead fica com o aluno. Identidade já está separada"]
  tlNao["Adriano acumula o tech lead"]
  sepPedido["Terceira negativa: separa a tela de pedido"]
  bancoFechado["3. Banco já fechado. Identidade separada"]
  qa{"4. Há aluno para QA?"}
  qaSim["QA fica com o aluno"]
  qaNao["Professor indica um aluno para QA"]
  preenche["5. Preenche backends e fronts pela preferência"]
  registra["Registra cenário, cadeiras e nomes"]

  inicio --> uxFechado
  uxFechado --> escada1
  escada1 --> tl
  tl -->|sim| tlSim
  tl -->|não| tlNao
  tlNao --> sepPedido
  tlSim --> bancoFechado
  sepPedido --> qa
  bancoFechado --> qa
  qa -->|sim| qaSim
  qa -->|não| qaNao
  qaSim --> preenche
  qaNao --> preenche
  preenche --> registra
```

As perguntas 1 e 3 já estão respondidas com "não". A de UX é a primeira negativa: `finance-service` fica separado de `inventory-service`. A do banco, somada a essa, separa `identity-service` de `registry-service` qualquer que seja o tech lead. Se o tech lead também ficar sem aluno, a terceira negativa separa a tela de pedido.

```mermaid
flowchart TD
  entrada["Cadeira liberada"]
  fin{"Financeiro já está separado?"}
  sepFin["Separa finance-service de inventory-service"]
  id{"Identidade já está separada?"}
  sepId["Separa identity-service de registry-service"]
  sepTela["Separa a tela de pedido das telas de estoque e de financeiro"]

  entrada --> fin
  fin -->|não| sepFin
  fin -->|sim| id
  id -->|não| sepId
  id -->|sim| sepTela
```

QA fica fora da escada. Sem pretendente, o professor indica um aluno na conversa, e a cadeira de QA continua no mapa. A pergunta 5 reparte as cadeiras de microsserviço e de cliente que sobraram, pela preferência e pela confiança. Cadeira necessária ainda descoberta fecha na mesma conversa, por indicação.

Leitura rápida do fim do fluxo:

| Tech lead | Mapa das 10 cadeiras de aluno |
|---|---|
| Há aluno | Um aluno por serviço (`identity`, `registry`, `inventory`, `sales`, `finance`). Três devs de cliente: cadastros, operação (estoque, vendas e financeiro) e casca. QA. Tech lead. |
| Sem aluno | Os mesmos cinco serviços e o QA. Quatro devs de cliente: cadastros, estoque e financeiro, pedido, e casca. O Adriano acumula o tech lead. |

## Cenário A · Referência

Mapa de partida anterior a 03/12/2026, com aluno também na cadeira de banco. Essa cadeira fechou sem aluno. O mapa vivo aplica esse "não" na vez da pergunta 3, depois de UX e de tech lead. O Adriano fica no gerenciamento, no contrato e na cobertura de lacuna de código se o fluxo principal travar.

| Equipe | Cadeira | Entrega |
|---|---|---|
| Cadastros | Dev de microsserviço | `identity-service` e `registry-service` |
| Cadastros | Dev do cliente | Login e telas de clientes, produtos e fornecedores |
| Cadastros | UX/UI | Protótipo navegável no FigCraft (`erp-design-system.figcraft`), desktop e celular |
| Operação | Dev de microsserviço | `inventory-service` e `finance-service` |
| Operação | Dev de microsserviço | `sales-service` e a confirmação da venda |
| Operação | Dev do cliente | Telas de estoque, vendas e financeiro |
| Base | Dev do cliente e empacotamento | Casca, navegação, PWA e instalador Electron |
| Base | Banco de dados | Estrutura do banco. As tabelas nascem no ORM de cada serviço |
| Base | QA e documentação | Plano de teste, execução nos marcos, README e evidências |
| Base | Tech lead | Revisão, bloqueios e aderência ao contrato |

## Cenário B · Tech lead com o Adriano

Ninguém assume tech lead. O Adriano acumula coordenação técnica, contrato e gerenciamento. A cadeira liberada separa o financeiro do estoque.

| Equipe | Cadeira | Entrega |
|---|---|---|
| Cadastros | Dev de microsserviço | `identity-service` e `registry-service` |
| Cadastros | Dev do cliente | Login e telas de clientes, produtos e fornecedores |
| Cadastros | UX/UI | Protótipo navegável no FigCraft (`erp-design-system.figcraft`), desktop e celular |
| Operação | Dev de microsserviço | `inventory-service` |
| Operação | Dev de microsserviço | `sales-service` e a confirmação da venda |
| Operação | Dev de microsserviço | `finance-service` |
| Operação | Dev do cliente | Telas de estoque, vendas e financeiro |
| Base | Dev do cliente e empacotamento | Casca, navegação, PWA e instalador Electron |
| Base | Banco de dados | Estrutura do banco. As tabelas nascem no ORM de cada serviço |
| Base | QA e documentação | Plano de teste, execução nos marcos, README e evidências |

A folga de código do Adriano fica menor, porque a coordenação técnica também é dele. Se ainda assim uma lacuna travar o fluxo, a prioridade continua a confirmação da venda e o instalador.

## Cenário C · Telas geradas com IA

Ninguém assume UX/UI. O Adriano gera as telas do recorte (login, cadastros, estoque, vendas, financeiro), em largura de desktop e de celular, com estados de vazio, carregando e erro. Essa geração é a referência visual e a estrutura da interface. O dev do cliente liga a tela ao contrato: rotas protegidas, estado e chamadas de API.

A cadeira liberada separa o financeiro do estoque. Tech lead e banco continuam com alunos.

| Equipe | Cadeira | Entrega |
|---|---|---|
| Cadastros | Dev de microsserviço | `identity-service` e `registry-service` |
| Cadastros | Dev do cliente | Login e telas de clientes, produtos e fornecedores, em cima da referência gerada |
| Operação | Dev de microsserviço | `inventory-service` |
| Operação | Dev de microsserviço | `sales-service` e a confirmação da venda |
| Operação | Dev de microsserviço | `finance-service` |
| Operação | Dev do cliente | Telas de estoque, vendas e financeiro, em cima da referência gerada |
| Base | Dev do cliente e empacotamento | Casca, navegação, PWA e instalador Electron |
| Base | Banco de dados | Estrutura do banco. As tabelas nascem no ORM de cada serviço |
| Base | QA e documentação | Plano de teste, execução nos marcos, README e evidências |
| Base | Tech lead | Revisão, bloqueios e aderência ao contrato |

## Cenário D · Estrutura definida, tabelas no ORM

A cadeira de banco fica descoberta. A estrutura fica definida: entidades, chaves, relações e um schema por serviço, alinhados ao contrato. Cada dev de microsserviço cria as tabelas do próprio serviço pelo ORM. A cadeira liberada separa o financeiro do estoque. UX e tech lead continuam com alunos.

| Equipe | Cadeira | Entrega |
|---|---|---|
| Cadastros | Dev de microsserviço | `identity-service` e `registry-service` |
| Cadastros | Dev do cliente | Login e telas de clientes, produtos e fornecedores |
| Cadastros | UX/UI | Protótipo navegável no FigCraft (`erp-design-system.figcraft`), desktop e celular |
| Operação | Dev de microsserviço | `inventory-service` |
| Operação | Dev de microsserviço | `sales-service` e a confirmação da venda |
| Operação | Dev de microsserviço | `finance-service` |
| Operação | Dev do cliente | Telas de estoque, vendas e financeiro |
| Base | Dev do cliente e empacotamento | Casca, navegação, PWA e instalador Electron |
| Base | QA e documentação | Plano de teste, execução nos marcos, README e evidências |
| Base | Tech lead | Revisão, bloqueios e aderência ao contrato |

O banco deste cenário é o já fechado: um PostgreSQL no Supabase, plano gratuito, um projeto. O diagrama está em `04-arquitetura.md`.

- Os schemas são `identity`, `registry`, `inventory`, `sales` e `finance`.
- O ORM de cada serviço cria as tabelas desse desenho. O dev do serviço é quem faz essa criação.
- Serviço lê e grava só o próprio schema. A confirmação da venda continua pelo contrato, de `sales-service` para `inventory-service` e `finance-service`.
- A autenticação do ERP continua no `identity-service`.
- A conexão fica em variável de ambiente, no serviço. O `erp-client` conversa só com a API. O `.env.example` lista os nomes, sem segredo.

O momento da troca do stub pela persistência continua o da arquitetura: depois dos dados falsos, entre o M2 (17/12/2026) e o M4 (18/01/2027).

## Cenário E · As três saídas juntas

O Adriano acumula tech lead e gera as telas. A estrutura do banco fica definida, e cada serviço cria as tabelas pelo ORM. As três cadeiras liberadas seguem a regra: financeiro separado, identidade separada, tela de pedido separada.

| Equipe | Cadeira | Entrega |
|---|---|---|
| Cadastros | Dev de microsserviço | `identity-service` |
| Cadastros | Dev de microsserviço | `registry-service` |
| Cadastros | Dev do cliente | Login e telas de clientes, produtos e fornecedores |
| Vendas | Dev de microsserviço | `inventory-service` |
| Vendas | Dev de microsserviço | `sales-service` e a confirmação da venda |
| Vendas | Dev do cliente | Telas de estoque e de pedido |
| Financeiro | Dev de microsserviço | `finance-service` |
| Financeiro | Dev do cliente | Telas de contas a receber |
| Base | Dev do cliente e empacotamento | Casca, navegação, PWA e instalador Electron |
| Base | QA e documentação | Plano de teste, execução nos marcos, README e evidências |

A confirmação da venda combina Vendas e Financeiro. A coordenação dessa combinação é do Adriano, que neste cenário também é o tech lead.

## Duas saídas ao mesmo tempo

Duas cadeiras transversais vazias produzem a mesma malha de construção: um aluno por serviço (`identity`, `registry`, `inventory`, `sales`, `finance`) e três devs de cliente (cadastros, operação, casca). A décima cadeira é a transversal que sobrou.

| Saídas | Quem cobre o que saiu | Décima cadeira, com aluno |
|---|---|---|
| Tech lead e UX | Adriano acumula tech lead e gera as telas | Banco de dados |
| Tech lead e banco | Adriano acumula tech lead e define a estrutura · tabelas no ORM | UX/UI |
| UX e banco | Adriano gera as telas e define a estrutura · tabelas no ORM | Tech lead |

Equipes nesse miolo: Cadastros (identidade, cadastros de API e telas de cadastro, mais a UX se ela for a décima cadeira), Operação (estoque, vendas, financeiro e as telas desses módulos) e Base (casca, QA e a transversal que sobrou).

## Alocação fechada em 08/12/2026

UX, tech lead e banco responderam "não". Em 04/12/2026 a resposta do tech lead foi "não", para caberem 4 alunos no cliente. No mesmo dia a enquete fechou em 5 no backend, 4 no frontend e 1 em qualquer, e os nomes fecharam por frente. Em 08/12/2026 as cadeiras fecharam:

| Cadeira | Pessoa |
|---|---|
| Cadastros (cliente) | Ana Júlia |
| Estoque e financeiro (cliente) | Carolini |
| Pedido (cliente) | Bruno |
| Casca (cliente, Electron e PWA) | Guilherme |
| `identity-service` | Arthur |
| `registry-service` | Ana Carolina |
| `inventory-service` | Rodrigo |
| `sales-service` | Luisa |
| `finance-service` | Levi |
| QA | Giovana |
| Tech lead, gerente de projetos, DBA e gateway | Adriano |

A linguagem de cada serviço permanece no item 9 de `decisoes-em-aberto.md`. A tabela canônica está em `05-equipes-e-cargos.md`.
