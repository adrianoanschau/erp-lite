# 07 · Trello

O Adriano é o gerente de projetos: organiza o board, cria as tarefas, define o contrato das APIs e move o recorte de cada noite. Os alunos atualizam o status dos cartões que assumiram, comentam bloqueios e anexam evidências (link de PR, print, parecer de teste). Quando o Adriano desenvolve um trecho para cobrir uma lacuna, o cartão registra essa cobertura.

Há um board só, do projeto único. Nome: `UC17 · ERP · TDS-6570`. Quando o recorte das equipes estiver fechado, cada equipe ganha uma etiqueta.

## Colunas

Ordem da esquerda para a direita:

| Coluna | Uso |
|---|---|
| Backlog | Histórias e tarefas ainda não prontas para começar, ou ainda não priorizadas para a semana. |
| Pronto para começar | Passou no DoR. Pode ser puxada na noite. |
| Em andamento | Alguém está executando. Evite acumular muitos cartões com a mesma pessoa. |
| Em revisão | Código em pull request ou tela aguardando aceite de UX. Mudança de contrato espera a versão publicada pelo gerente de projetos. No Project do GitHub, ao abrir um PR com `Closes #N` (issue em "Em andamento"), a automação move o cartão para esta coluna. |
| Em teste | DoR de QA atendido: há critério de aceite e uma versão testável. |
| Concluído | Passou no DoD do cartão. Evidência anexada. |

Cartões não pulam "Em teste" quando têm critério de aceite funcional. Tarefas puramente documentais ou de organização podem ir de "Em revisão" para "Concluído" se o aceite for a revisão do professor ou do tech lead, registrado no cartão.

## Etiquetas

Use etiquetas curtas e estáveis. Sugestão:

- Épico: `auth`, `registry`, `inventory`, `sales`, `finance`, `client`, `contract`, `qa`, `release`, `docs`.
- Tipo: `historia`, `tecnico`, `bug`, `spike`.
- Distribuição: `electron`, `pwa`.
- Prioridade: `marco` (entra em M1 a M6), `fluxo-principal`.
- Equipe: uma etiqueta por equipe, assim que o recorte estiver registrado. Até lá, o board segue sem essa etiqueta.

Cores ficam a critério do professor. O que importa é a legenda ficar visível no próprio board (cartão fixo no topo do Backlog com a legenda).

## Modelo de cartão

Título no formato: `[modulo] verbo + objeto` · exemplo: `[sales] Confirmar pedido e baixar estoque`.

Corpo padrão (copiar para cada cartão novo):

```text
Contexto:
(por que esta tarefa existe, em uma ou duas frases)

Cargo responsável:
(cargo principal; acúmulo, se houver)

Critério de aceite:
- [ ] ...
- [ ] ...

DoR (pronto para começar):
- [ ] Critérios de aceite escritos e sem ambiguidade
- [ ] Contrato ou tela de referência indicados (link do contrato em HTML, do protótipo no FigCraft `erp-design-system.figcraft` ou de ambos)
- [ ] Dependências conhecidas (cartões que precisam ter sido concluídos)
- [ ] Cargo responsável definido

DoD (pronto para concluído):
- [ ] Critérios de aceite atendidos
- [ ] Evidência anexada (link de PR mesclado, print, coleção de API ou parecer de teste)
- [ ] Código (quando houver) entrou por pull request com revisão
- [ ] Contrato permaneceu respeitado ou foi versionado
- [ ] QA registrou o resultado (quando o cartão for funcional)

Links:
- História em 10-backlog-inicial.md (se houver)
- PR:
- Protótipo (FigCraft):
- Contrato (operação):
```

O professor pode enxugar o modelo depois de algumas noites, mas não retire critério de aceite, DoR e DoD.

## DoR e DoD do cartão (resumo)

**Definition of Ready.** O cartão só entra em "Pronto para começar" quando o aceite está escrito, o responsável existe, as dependências estão visíveis e a referência (contrato, protótipo no FigCraft ou regra de negócio) está linkada.

**Definition of Done.** O cartão só entra em "Concluído" quando o aceite foi conferido, a evidência está no cartão, o PR (se houver código) foi revisado e mesclado, e o teste foi registrado nos cartões funcionais.

O DoD do **projeto** (fluxo completo, Electron, PWA, síntese) está em `08-processo-de-trabalho.md`. Não confunda os dois.

## Ritual do tech lead no board

- Antes da noite: mover para "Pronto para começar" só o que passou no DoR e cabe nas 3 h, alinhado ao objetivo da noite em `03-cronograma.md`.
- 19h00 às 20h00, chegada e trabalho no cartão: acompanhar quem chega e pega o seu cartão.
- 20h00 às 20h15, daily: lembrar o recorte do dia e os cartões priorizados. Cada pessoa diz o que fez, o que vai fazer, o que a bloqueia e quem pode ajudar.
- 21h30 às 22h00, revisão da noite: atualizar colunas, registrar bloqueios em comentário e, se um cartão não terminou, deixar explícito o que falta (não apagar o aceite). Ver o estado do marco mais próximo.
- Dar vazão: antes de puxar um cartão novo, revisar um PR de colega em "Em revisão". A entrega é do time.

A partir de 09/12/2026 vale esse ritmo (em 08/12 foi o kickoff). Na sala, a referência é o tech lead.

## Backlog inicial em épicos

O detalhe das histórias está em `10-backlog-inicial.md`. No Trello, crie primeiro os épicos abaixo (um cartão âncora por épico no Backlog, ou a etiqueta equivalente) e, na problematização, abra as histórias priorizadas.

| Épico | Etiqueta | Conteúdo |
|---|---|---|
| Contrato de API | `contract` | HTML com exemplos, API estática em JSON, documentação de rotas de cada serviço, versionamento e API Gateway. |
| Autenticação | `auth` | Setup zero com e-mail do usuário número 1, convite sem senha, primeiro acesso com token, login, sessão, rotas protegidas, `/auth/me`. |
| Cadastros | `registry` | Clientes, produtos e fornecedores. |
| Estoque | `inventory` | Saldo, entradas, saídas, recusa sem saldo. |
| Vendas | `sales` | Pedido, itens, confirmação e integração. |
| Financeiro | `finance` | Contas a receber, consulta, pagamento. |
| Cliente React | `client` | Telas, estados, PWA e base do Electron. |
| Qualidade | `qa` | Plano de teste, execução nos marcos, registro de defeitos. |
| Distribuição | `release` | Instalador Electron, PWA publicada, deploy dos serviços. |
| Documentação e síntese | `docs` | README de uso, evidências e roteiro da apresentação. |

Ordem de prioridade no M1: `contract`, `auth`, `registry`, `inventory`, `sales`, `finance`. Os épicos `client` e `qa` acompanham desde o início do desenvolvimento, em 09/12. `release` e `docs` ganham peso a partir de 15/01 e de 20/01.
