# 03 · Cronograma da fase 2

## Calendário

A fase 2 começa em 08/12/2026. Em dezembro as noites são 8, 9, 10, 16 e 17. Em janeiro, de 12/01 a 29/01, há aula de segunda a sexta. São estas 19 noites.

São 19 noites, sempre das 19:00 às 22:00, na sala 206, com o Adriano Anschau. Recesso da turma: 21 dez 2026 a 8 jan 2027. A primeira noite letiva da turma depois do recesso é 11 jan 2027 (UC13, com Evandro Pastorini). O PI retoma em 12 jan 2027.

Carga de sala neste calendário: 19 × 3 h = 57 h. A diferença em relação às 50 h oficiais da UC17 continua desconsiderada. Ver item 10 de `decisoes-em-aberto.md`.

Etapas do plano de curso neste recorte:

- problematização em 8 dez (1 noite);
- desenvolvimento a partir de 9 dez: 9, 10, 16 e 17 dez, e de 12 a 26 jan (15 noites);
- síntese de 27 a 29 jan 2027 (3 noites).

Nenhuma destas noites coincide com aula da UC13. A UC13 ocupa 4, 7, 11, 14, 15 e 18 dez 2026 e 11 jan 2027.

## As 19 noites

### Problematização (dez 2026)

| Noite | Data | Dia | Objetivo da noite |
|---|---|---|---|
| 1 | 08/12/2026 | terça | Abertura da fase 2. Retomar o tema (ERP, começando do zero) e o problema. Apresentar a arquitetura e a alocação de equipes e cargos, já definida antes desta noite. Registrar equipe e cargo. Apresentar a versão 1 do contrato, já pronta, e percorrer autenticação, cadastros, estoque, venda e conta a receber. Organizar o board, já configurado: colunas, responsáveis e a ordem dos cartões. |

### Desenvolvimento (a partir de 09/12/2026)

| Noite | Data | Dia | Objetivo da noite |
|---|---|---|---|
| 2 | 09/12/2026 | quarta | O monorepo, as aplicações e o cliente React já estão prontos, com o apontamento para a API estática configurado. No frontend, cada pessoa de desenvolvimento começa a primeira tela da sua cadeira, contra a API estática (`contracts/mock`): casca (login, primeiro acesso, Início e o menu com as rotas dos módulos vazias), cadastros (lista de clientes e lista de produtos), estoque e financeiro (saldo de estoque e lista de contas a receber), pedido (lista de pedidos). Para não depender da casca, quem cuida dela abre cedo um PR só com o layout e as rotas. As outras pessoas montam as telas como páginas próprias e as encaixam na rota quando esse PR for mesclado. |
| 3 | 10/12/2026 | quinta | Autenticação: contrato, primeiro fluxo de login e rotas protegidas no cliente. Avançar a modelagem dos cadastros. |
| 4 | 16/12/2026 | quarta | Cadastros de clientes, produtos e fornecedores (API e telas). Alinhar o protótipo às telas que entrarem em construção. |
| 5 | 17/12/2026 | quinta | Estoque: saldo, entrada e regra de saldo insuficiente. Integrar no cliente o cadastro que estiver utilizável. |

### Recesso

De 21 dez 2026 a 8 jan 2027 não há aula da 6570. O desenvolvimento já começou em 09/12. O contrato, o Trello e os repositórios permanecem como referência. A primeira noite letiva da turma depois do recesso é 11 jan 2027 (UC13). O PI retoma em 12 jan 2027.

### Desenvolvimento (jan 2027)

| Noite | Data | Dia | Objetivo da noite |
|---|---|---|---|
| 6 | 12/01/2027 | terça | Retomada depois do recesso. Vendas: pedido, itens e totalização. Ajuste de contrato, se a integração exigir, sobe ao gerente de projetos para versão nova. |
| 7 | 13/01/2027 | quarta | Confirmar venda com baixa de estoque. Primeira entrega parcial de um fluxo ponta a ponta (mesmo que ainda com dados parcialmente falsos). |
| 8 | 14/01/2027 | quinta | Financeiro: contas a receber geradas pela venda e consulta por situação. |
| 9 | 15/01/2027 | sexta | PWA (instalável e usável no celular) e primeiro empacotamento Electron de desenvolvimento. |
| 10 | 18/01/2027 | segunda | Integração do fluxo principal completo (cadastrar, vender, baixar estoque, lançar financeiro). Rodada formal de QA. |
| 11 | 19/01/2027 | terça | Correções apontadas no QA. Fechar autenticação e consistência dos dados do fluxo principal. |
| 12 | 20/01/2027 | quarta | Instalador Electron, PWA publicada e serviços no ambiente de demonstração. Congelar o escopo para a síntese. Fechar a documentação de uso. |
| 13 | 21/01/2027 | quinta | Correções do que o QA e a distribuição ainda deixaram aberto. Sem escopo novo. |
| 14 | 22/01/2027 | sexta | Ensaio do fluxo da demonstração nas duas distribuições. Ajustes estritos do que entra na síntese. |
| 15 | 25/01/2027 | segunda | Fechar evidências e a documentação de uso que ainda faltar. |
| 16 | 26/01/2027 | terça | Revisar o que ainda estiver aberto nas evidências e no ensaio. Sem escopo novo. A síntese abre no dia seguinte. |

### Síntese (27 a 29 jan 2027)

| Noite | Data | Dia | Objetivo da noite |
|---|---|---|---|
| 17 | 27/01/2027 | quarta | Abrir a síntese. Organizar a demonstração e o roteiro da apresentação. Revisar, no material do professor, o atendimento aos quatro indicadores. Ajustes estritos do que entra na demonstração. |
| 18 | 28/01/2027 | quinta | Ensaio da apresentação. Pacote de evidências: repositórios, Trello, contrato em HTML, documentação de rotas dos serviços, prints ou gravação do fluxo, instalador e endereço da PWA. |
| 19 | 29/01/2027 | sexta | Apresentação dos resultados. Encerramento da UC17 e da turma. |

A noite 19 é a última aula da 6570 no cronograma vigente.

## Marcos e entregas parciais

| Marco | Quando | Entrega |
|---|---|---|
| M1 · Contrato e organização | 08/12/2026 | Contrato v1 já publicado e apresentado nesta noite. Board já configurado e organizado com a turma. Equipes e cargos alocados. Modelo de repositórios já fechado. |
| M2 · Esqueletos no ar | 17/12/2026 | O cliente React já estava no ar antes de 09/12. Nesta data, os serviços respondem ao contrato com dados falsos e o login já está encaminhado. |
| M3 · Primeiro fluxo ponta a ponta | 13/01/2027 | Pelo menos um caminho demonstrável que atravesse cliente, serviço e um efeito colateral (por exemplo, cadastro + consulta, ou venda + estoque). |
| M4 · Fluxo principal integrado | 18/01/2027 | Cadastrar, vender, baixar estoque e lançar financeiro, com evidência de QA. |
| M5 · Distribuição | 20/01/2027 | Instalador Electron, PWA instalável e serviços no ambiente de demonstração. Escopo congelado. |
| M6 · Síntese | 29/01/2027 | Apresentação dos resultados, pacote de evidências e encerramento. |

Os critérios de aceite de cada entrega formal aparecem também em `08-processo-de-trabalho.md` e no DoD do projeto.

## Registro

Em 03/12/2026 o calendário desta fase 2 ficou fechado em 17 noites, a partir de 10/12/2026. Em 04/12/2026 a lista ficou confirmada em 19 noites: 8, 9, 10, 16 e 17 dez 2026, e de 12 a 29 jan 2027, de segunda a sexta. No mesmo dia a alocação deixou de ocupar uma noite de aula: ela é apresentada já definida em 08/12. Ainda em 04/12/2026, a versão 1 do contrato e o board passam a ficar prontos antes da abertura. Em 08/12 a versão 1 é apresentada e, no mesmo dia, o board já configurado é organizado com a turma. O esqueleto do cliente, que estava em 10/12, passa para 09/12. A sequência do desenvolvimento anda mais uma noite. Ainda em 04/12/2026, o monorepo chega iniciado: arquitetura no lugar, aplicações prontas para começar e o React já apontando para a API estática. Em 09/12 a turma começa pelas telas. 21, 22, 25 e 26 jan ficam como margem antes da síntese, sem escopo novo. O histórico está em `decisoes-em-aberto.md`.
