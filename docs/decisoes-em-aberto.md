# Decisões em aberto

Lista de pendências da fase 2. Quando algo for fechado, não apague o item: mude o estado para "fechada", registre a data (America/Sao_Paulo), a decisão e o arquivo que foi atualizado.

Legenda de estado: **em aberto** · **a confirmar** · **fechada**.

## 1. Formação das equipes

- Estado: **fechada** em 03/12/2026.
- Decisão: a turma tem 10 alunos. O professor separa a turma em equipes, todas em um único projeto (um ERP, um contrato, um produto).
- Histórico: as opções em estudo eram A (duas equipes, cada uma com um ERP independente) e B (a turma toda como equipe única, sem divisão). As duas foram superadas por esta decisão. Ver `05-equipes-e-cargos.md`.
- O recorte interno das cadeiras fechou no item 13 em 08/12/2026. A linguagem dos serviços dos alunos fechou no item 9 em 09/12/2026 (Java 21 · Spring Boot 4.2.0 · Maven; gateway em Node).

## 2. Uso das noites da UC15

- Estado: **fechada** em 03/12/2026.
- Decisão: as noites de 10, 16 e 17 dez 2026 e de 12, 13, 14, 15 e 18 jan 2027 entram na fase 2, junto com o bloco oficial de 19 a 29 jan 2027. São 17 noites. Ver `03-cronograma.md`.
- Ajuste em 04/12/2026: a fase 2 tem 19 noites. Em dezembro: 8, 9, 10, 16 e 17. Em janeiro: de 12/01 a 29/01, de segunda a sexta. Este planejamento não acompanha mais a UC de origem de cada noite.
- Histórico: os documentos chegaram a marcar essas noites como "a confirmar". Em 03/12/2026 o professor registrou que o uso não estava em dúvida: as noites serão usadas. O recorte de 9 noites oficiais (27 h) não se aplica. A abertura chegou a ficar em 10/12/2026.
- Arquivos atualizados: `README.md`, `AGENTS.md`, `01-visao-do-projeto.md`, `02-plano-de-curso-uc17.md`, `03-cronograma.md`, `08-processo-de-trabalho.md`.

## 3. Número de alunos

- Estado: **fechada** em 03/12/2026.
- Decisão: 10 alunos. Sem nomes neste conjunto de documentos.
- Ajuste em 04/12/2026: os nomes fecharam por frente, no item 13. Frontend: Guilherme, Ana Júlia, Carol e Bruno. Backend: Rodrigo, Levi, Ana Carolina, Arthur e Luisa. QA: Giovana. A frase anterior fica como histórico. Em 08/12/2026 as cadeiras internas fecharam no item 13; na alocação o nome da frente de estoque e financeiro ficou Carolini.
- Impacto já absorvido: a opção A (dois ERPs) não se aplica. Os cargos necessários são cobertos uma vez, no projeto. Ver item 1.
- Arquivo atualizado: `05-equipes-e-cargos.md`.

## 4. Modelo de repositórios

- Estado: **fechada** em 03/12/2026.
- Histórico: as opções eram monorepo ou um repositório por serviço, mais cliente e contrato. A organização no GitHub (organização da disciplina, permissões e proteção de `main`) estava junto desta pendência.
- Decisão: um monorepo, com pnpm. Se o laboratório não instalar o pnpm, o mesmo repositório usa npm. O Adriano cria o repositório no GitHub e adiciona os alunos como colaboradores. A proteção de `main` e o fluxo de pull request continuam os de `08-processo-de-trabalho.md`.
- Ajuste em 04/12/2026: o laboratório confirmou o pnpm. A saída por npm deixa de valer. O repositório do produto é `https://github.com/adrianoanschau/erp-lite`.
- Ajuste em 04/12/2026: os commits seguem Conventional Commits. O tipo é em inglês e o texto em português. O repositório valida a mensagem. No mesmo dia entram Prettier e EditorConfig. No mesmo dia o texto do commit também passou a ser em inglês. No mesmo dia o hook passou a recusar palavra ou acento de português. O nome de uma tela pode aparecer na frase.
- Ajuste em 04/12/2026: antes de 09/12/2026 o monorepo está iniciado, com a arquitetura preparada e as aplicações prontas para começar. O React já tem a etapa inicial feita e o apontamento para a API estática configurado. A primeira noite de desenvolvimento começa nas telas.
- Ajuste em 04/12/2026: o ruleset `main` está ativo no repositório. Protege só `refs/heads/main`. Bloqueia exclusão, force push e commit direto. O merge pede duas aprovações, e um commit novo derruba as aprovações anteriores. A revisão de code owner está ligada, sem arquivo `CODEOWNERS` no repositório. Não há checagem de CI obrigatória. Merge, squash e rebase seguem liberados.
- Ajuste em 04/12/2026: o papel de admin do repositório passou a contornar o ruleset, no modo sempre. Hoje só o Adriano tem esse papel. Quem tem permissão de escrita continua sujeito às duas aprovações. O bypass vale para o ruleset inteiro, inclusive exclusão e force push.
- Ajuste em 04/12/2026: o ruleset foi recriado às 17:10 e o bypass de admin não veio junto. Ninguém contorna a regra.
- Ajuste em 04/12/2026: a forma de exigir a aprovação do Adriano em todo pull request, mais uma segunda aprovação, é o arquivo `.github/CODEOWNERS` com `@adrianoanschau` como dono de todos os caminhos. O repositório é de conta pessoal, então o ruleset não aceita uma pessoa nomeada, só time.
- Ajuste em 04/12/2026: o bypass de admin voltou, no modo sempre. O `.github/CODEOWNERS` entrou na `main` no commit `26060ac`, pelo bypass. Quem tem escrita precisa da aprovação do Adriano e de mais uma pessoa. O autor não aprova o próprio PR. Um PR do próprio Adriano entra pelo bypass.
- Ajuste em 04/12/2026: a branch padrão passou a ser `develop`, criada no mesmo commit da `main` (`26060ac`). O ruleset continua só em `refs/heads/main`. A `develop` aceita commit direto de quem tem escrita. A aprovação do Adriano e a segunda aprovação bloqueiam o merge só no pull request cuja base é `main`.
- Ajuste em 04/12/2026: a feature nasce de `develop` e o pull request aponta para `develop`. A release é o pull request de `develop` para `main`. A `develop` recebe a mesma proteção da `main`: sem commit direto, sem exclusão, sem force push, duas aprovações, revisão de code owner e bypass de admin. O ruleset da `develop` ainda não está no GitHub.
- Ajuste em 08/12/2026: o ruleset `protect develop` está ativo em `refs/heads/develop`. A proteção é a mesma da `main`: sem commit direto, sem exclusão, sem force push, duas aprovações, revisão de code owner, aprovações derrubadas por commit novo, merge, squash e rebase liberados. O papel de admin contorna a regra, no modo sempre. Quem tem escrita, não. A tarefa T7 fechou.
- Ajuste em 04/12/2026: a release é aberta pelo workflow `.github/workflows/release-pull-request.yml`. Ele roda no push em `develop` e também pode ser disparado à mão. Abre o pull request de `develop` para `main` quando `develop` está à frente, e não abre outro se já houver uma release aberta. O arquivo entra por pull request e só passa a rodar depois do merge em `develop`.
- Ajuste em 04/12/2026: quando a release já está aberta, o mesmo workflow reescreve a descrição com a lista atual de commits de `develop` que ainda não estão em `main`. O título não muda. As aprovações continuam caindo a cada push, pela regra da `main`.
- Arquivo atualizado: `04-arquitetura.md`.

## 5. Banco de dados

- Estado: **fechada** em 03/12/2026.
- Decisão: um único PostgreSQL, no Supabase, plano gratuito, um projeto. Schemas `identity`, `registry`, `inventory`, `sales` e `finance`. Nenhum aluno ocupa a cadeira de banco. O diagrama de orientação está em `04-arquitetura.md`. Cada serviço cria as tabelas do próprio schema pelo ORM. Os schemas do ERP ficam fora da Data API do Supabase.
- Ajuste em 04/12/2026: o Adriano ocupa o papel de DBA, junto com tech lead, gerente de projetos e gateway.
- Por que um banco só: a fronteira já é o schema e o contrato. Uma migração futura para vários bancos fica na troca da conexão daquele serviço.
- Histórico: chegou a estar em aberto um banco por serviço, um banco compartilhado, ou o banco pronto com tabelas criadas antes. A criação antecipada saiu no mesmo dia. A cadeira de aluno saiu em seguida. A topologia fechou em um banco e vários schemas.
- A cadeira liberada entra na escada de `11-cenarios-de-montagem.md` na vez da pergunta 3. O passo (financeiro, identidade ou tela de pedido) fecha com as respostas de UX e de tech lead.
- A troca do stub pela persistência continua recomendada depois dos dados falsos, entre o M2 (17/12/2026) e o M4 (18/01/2027).

## 6. Hospedagem dos serviços

- Estado: **fechada** em 03/12/2026.
- Histórico: estavam em aberto máquina local, VPS, Render ou outro. O banco já tinha fechado no Supabase (item 5).
- Decisão: cada microsserviço e o `api-gateway` sobem no Render, cada um num projeto separado. A PWA continua no Netlify e fala com o gateway em HTTPS. O banco permanece no Supabase. O desktop continua como instalador, sem loja.
- Arquivos atualizados: `04-arquitetura.md`, `05-equipes-e-cargos.md`.

## 7. Consultoria da UC13

- Estado: **fechada** em 03/12/2026.
- Contexto: a UC13 (backend e banco) da 6570 termina em 11 jan 2027, na véspera da primeira noite de desenvolvimento do PI (12 jan 2027). O plano de curso da UC17 pede planejamento integrado entre docentes.
- Histórico: os recortes em estudo eram alinhamento do modelo de dados, apoio a dúvidas de API e persistência, participação pontual na problematização, ou nenhum envolvimento formal além do término da UC13.
- Decisão: a UC13 presta consultoria aos alunos.
- Arquivo atualizado: `02-plano-de-curso-uc17.md`.

## 8. API Gateway e esquema de autenticação

- Estado: **fechada** em 03/12/2026.
- Histórico: o gateway era opcional. O JWT em `Authorization: Bearer` era recomendação. Cookie de sessão ou outro esquema ainda podiam entrar no contrato v1.
- Decisão: há API Gateway. A sessão é JWT, enviado em `Authorization: Bearer`. O cliente não chama os serviços direto.
- Ajuste em 04/12/2026: o Adriano desenvolve o `api-gateway`, inclusive os testes unitários. Nenhum aluno ocupa essa pasta. Os cinco serviços dos alunos continuam `identity`, `registry`, `inventory`, `sales` e `finance`.
- Arquivos atualizados: `01-visao-do-projeto.md`, `04-arquitetura.md`, `05-equipes-e-cargos.md`, `07-trello.md`, `AGENTS.md`.

## 9. Linguagem de cada microsserviço

- Estado: **fechada** em 09/12/2026.
- Histórico: as linguagens possíveis eram Java, Python, Node e PHP (PHP incluído em 03/12/2026). Podia haver mais de uma no mesmo produto, desde que o contrato fosse único. Em 04/12/2026 a linguagem do cliente fechou em TypeScript e o Tailwind do cliente passou para a versão 4; este item seguia só sobre os microsserviços. No mesmo dia ficou definido que cada serviço, inclusive o `api-gateway`, precisa de testes unitários com boa cobertura das próprias regras. A primeira formulação pedia que cada aluno escolhesse a linguagem do próprio serviço.
- Ajuste de 09/12/2026 (Arthur, PR #91): registrou Java 21, Spring Boot 4.2.0 e Maven para o `identity-service`, com o roteiro apontando essa versão estável.
- Decisão de 09/12/2026 (fechamento): os cinco serviços dos alunos (`identity-service`, `registry-service`, `inventory-service`, `sales-service`, `finance-service`) usam **Java 21**, **Spring Boot 4.2.0** e **Maven**, com springdoc para OpenAPI/Swagger, no padrão do roteiro `docs/roteiros/roteiro-aula-09-12.md` (Initializr · Spring Web · Validation · sem JPA na primeira noite). O `api-gateway` permanece em **Node**, com o Adriano.
- Ajuste em 09/12/2026 (noite): o `api-gateway` fecha em **Node · Fastify · TypeScript** (issue [#101](https://github.com/adrianoanschau/erp-lite/issues/101)). Express e NestJS ficaram de fora deste PI.
- Arquivos atualizados: `AGENTS.md`, `04-arquitetura.md`, `05-equipes-e-cargos.md`, `frentes/13-frentes-do-time.md`, `frentes/frente-back-*.md`, `services/api-gateway/README.md`.

## 10. Carga oficial da UC17 versus carga agendada

- Estado: **fechada** em 03/12/2026.
- Histórico: o plano de curso e o item 5.1 falam em 50 h. A bibliografia do mesmo PDF traz 56 h. O CRONOGRAMA da 6570 tem 16 encontros de 3 h (48 h) no total das duas fases. A aba CURRÍCULO parte 25 h + 25 h. O calendário desta fase 2 tem 17 noites.
- Decisão: essa diferença não é informação deste planejamento e fica desconsiderada. O calendário continua o de `03-cronograma.md`.
- Ajuste em 04/12/2026: esse calendário passou a 19 noites (57 h de sala). A diferença em relação às 50 h oficiais segue desconsiderada.
- Arquivo atualizado: `02-plano-de-curso-uc17.md`.

## 11. Nome do produto e identidade visual

- Estado: **fechada** em 03/12/2026.
- Histórico: o nome comercial e o ícone estavam sem data. A identidade visual do protótipo já tinha fechado no item 17, com nome de trabalho ERP. A primeira decisão deixava o nome para a turma na noite 1 (10/12/2026).
- Decisão, ajustada em 03/12/2026: o nome do produto é **ERP Lite**. O Adriano fecha o nome nesta data. A barra superior do celular no FigCraft e o design system já usam esse nome. No mesmo dia a marca ficou definida: a letra E em branco, num quadrado azul, descrita em `12-design-system.md`. O `README` do cliente recebe o nome quando o repositório existir. Não atrasa o contrato.

## 12. Autoria do contrato de API e cobertura de lacunas

- Estado: **fechada** em 03/12/2026.
- Decisão: o Adriano, como gerente de projetos, define o contrato das APIs (OpenAPI v1 e as versões seguintes). A turma implementa contra esse contrato. Quando uma lacuna impedir o fluxo principal, o Adriano pode desenvolver o trecho que falta. O cartão correspondente registra essa cobertura. A avaliação da pessoa continua no que ela evidenciou no próprio cargo.
- Ajuste em 04/12/2026: o contrato que a turma recebe é um HTML estático, com exemplos, em `contracts/api.html`. Cada serviço gera a documentação das próprias rotas no estilo OpenAPI. O frontend, enquanto o serviço daquele módulo não existe, chama uma API estática em JSON, em `contracts/mock/`, com os mesmos caminhos do gateway. A versão 1 desses dois arquivos fica pronta antes de 08/12/2026 e é apresentada nessa abertura. O board também fica configurado antes da abertura e é organizado com a turma em 08/12/2026, na mesma noite da apresentação. O desenvolvimento começa em 09/12/2026. O `openapi.yaml` único deixou de ser o arquivo entregue à turma. Histórico: a versão 1 chegou a ter congelamento marcado para 17/12/2026.
- Arquivos atualizados: `04-arquitetura.md`, `05-equipes-e-cargos.md`, `08-processo-de-trabalho.md`, `09-avaliacao.md`, `10-backlog-inicial.md`.

## 13. Recorte das equipes

- Estado: **fechada** em 08/12/2026.
- Decisão: mapa sem aluno em UX, tech lead e banco (linha "sem aluno" de `11-cenarios-de-montagem.md`). Quatro no cliente, um aluno por serviço, QA com aluno. Adriano acumula tech lead, gerente de projetos, DBA e gateway.
- Cadeiras de 08/12/2026:
  - Frontend: Ana Júlia em cadastros · Carolini em estoque e financeiro · Bruno em pedido · Guilherme em casca.
  - Backend: Arthur em `identity` · Ana Carolina em `registry` · Rodrigo em `inventory` · Luisa em `sales` · Levi em `finance`.
  - QA: Giovana.
- O que já estava fechado: 10 alunos, equipes, um único projeto (item 1). UX e banco sem aluno. Tech lead com o Adriano.
- Ajuste em 04/12/2026: o cliente fica com 4 alunos. A enquete deu 4 em backend, 4 em frontend e 2 em qualquer. O motivo é o ritmo da turma e as idas e vindas do QA. As quatro cadeiras de cliente são cadastros, estoque e financeiro, pedido, e casca. Não há cadeira de tech lead para aluno: o Adriano acumula o cargo. Os 4 de backend ocupam quatro serviços. Os 2 de "qualquer" fecham o quinto serviço e o QA. A linguagem de cada serviço segue no item 9. No mesmo dia o ritmo do QA foi aceito: plano no começo, teste do que já responde a partir de 16/12, marcos M3, M4 e M5, e reteste até a apresentação. O detalhe está na ficha de `05-equipes-e-cargos.md`.
- Ajuste em 04/12/2026, ainda no mesmo dia: uma das pessoas que marcaram "qualquer" mudou para backend. A enquete fica 5 em backend, 4 em frontend e 1 em qualquer. Os 5 de backend ocupam os cinco serviços. Os 4 de frontend ocupam as quatro cadeiras de cliente. A pessoa que permanece em "qualquer" fica no QA.
- Ajuste em 04/12/2026, ainda no mesmo dia: os nomes fecharam por frente. Frontend: Guilherme, Ana Júlia, Carol e Bruno. Backend: Rodrigo, Levi, Ana Carolina, Arthur e Luisa. QA: Giovana. Em 08/12/2026 a cadeira interna fechou e o nome da frente de estoque e financeiro ficou Carolini na tabela de alocação.
- Ajuste em 09/12/2026: a linguagem dos microsserviços dos alunos fechou no item 9 (Java 21 · Spring Boot 4.2.0 · Maven). O `api-gateway` continua Node.
- Arquivos atualizados: `05-equipes-e-cargos.md`, `11-cenarios-de-montagem.md`, `AGENTS.md`.
- Histórico: a conversa chegou a estar marcada para 16/12/2026, a noite seguinte à abertura antiga. Em 04/12/2026 o professor passou a definir a alocação com os alunos antes da abertura. No mesmo dia, o board passou a ser organizado na abertura, em 08/12, e 09/12 passou a abrir o desenvolvimento. Em 08/12/2026 as cadeiras fecharam na abertura.

## 14. Tech lead sem pretendente

- Estado: **fechada** em 03/12/2026, como disponibilidade.
- Decisão: se ninguém assumir o tech lead, o Adriano acumula o cargo. A cadeira do aluno é realocada pela regra de `11-cenarios-de-montagem.md` (cenário B, ou E se as outras saídas também dispararem).
- Ajuste em 04/12/2026: não há aluno no tech lead. O Adriano acumula o cargo, junto com gerente de projetos, DBA e gateway. A cadeira de aluno foi para o cliente, que ficou com 4 pessoas. Os nomes das frentes fecharam no item 13.

## 15. UX/UI

- Estado: **fechada** em 03/12/2026.
- Histórico: a primeira redação deixava a cadeira em aberto, com geração de telas só se ninguém assumisse.
- Decisão: nenhum aluno ocupa UX/UI. O protótipo navegável fica no FigCraft, para desktop e celular. O dev do cliente liga essas telas ao contrato. O arquivo só é criado depois do design system e das orientações do item 17.
- Efeito na escada: esta é a primeira resposta "não". `finance-service` fica separado de `inventory-service`. Como o banco também já é "não", `identity-service` fica separado de `registry-service` qualquer que seja a resposta do tech lead. A tela de pedido só se separa se o tech lead também ficar sem aluno.
- Ajuste em 04/12/2026: o tech lead ficou sem aluno. A tela de pedido separa das telas de estoque e de financeiro.

## 16. Estrutura do banco e criação pelo ORM

- Estado: **fechada** em 03/12/2026, ajustada no mesmo dia.
- Histórico: a primeira redação previa o banco pronto no Supabase, com tabelas já criadas. No mesmo dia ficou definido o contrário da criação antecipada.
- Decisão absorvida pelo item 5 no mesmo dia: um PostgreSQL no Supabase, vários schemas, tabelas criadas pelo ORM de cada serviço, nenhum aluno na cadeira. O diagrama está em `04-arquitetura.md`.

## 17. Design system e orientações do protótipo

- Estado: **fechada** em 03/12/2026. O design system e as orientações do protótipo estão aceitos.
- Direção: visual limpo e moderno. O mesmo design system cobre o desktop (Electron) e o celular (PWA).
- Aceite: `12-design-system.md`, com as escolhas de trabalho do próprio arquivo (Inter servida com o app, ícones `lucide-react`, cinco itens na navegação inferior, janela Electron com largura mínima de 1024 px, controles a 44 px).
- Fundamentos no FigCraft, em 03/12/2026: `design/erp-design-system.figcraft`. As telas do fluxo esperam as orientações abaixo.
- Design system, fechado em `12-design-system.md`: nome de trabalho ERP, cores, tipografia, raio, borda, espaçamento e componentes.
- Telas, fechadas em 03/12/2026. Sem navegação: login e primeiro acesso, este aberto pelo link com token. Com navegação: clientes, produtos e fornecedores, cada um com lista e formulário. Estoque, com lista de saldos e formulário de entrada. Vendas, com lista e pedido. Financeiro, com lista de contas. Conta, com o nome, o convite e a saída. No celular, clientes, produtos e fornecedores ficam em Cadastros. No desktop, os módulos ficam na barra lateral, e Conta abre pela base dessa barra.
- Cliques, fechados em 03/12/2026 e ajustados no mesmo dia. O caminho feliz mostra as telas em sequência. Os desvios também entram, em quadros com rótulo, para o aluno ver o que precisa implementar. O botão principal de cada tela segue o caminho feliz. O desvio abre por um rótulo visível na mesma tela. Cancelar, nos formulários, volta à lista.
- Ajuste em 03/12/2026: Entrar abre Início. A redação anterior abria Vendas, e essa frase continua no caminho feliz abaixo como histórico. Início não reabre o painel analítico, que segue fora de escopo. São quatro cartões, com os mesmos exemplos das listas: vendas confirmadas hoje R$ 36,00, rascunho do pedido 1042 R$ 18,00, menor saldo Leite 1 L com 15, conta do pedido 1041 em aberto R$ 36,00. Novo pedido abre o pedido. Cada cartão abre o módulo (o rascunho abre Vendas). No desktop, a lateral ganha o ícone de Início no topo, nas telas que já têm navegação. No celular, a barra inferior não muda; o texto ERP Lite da barra superior abre Início, e nessa tela nenhum item inferior fica ativo.
- Caminho feliz: Criar senha abre o Login. Entrar abre Vendas (histórico; o ajuste acima troca o destino para Início). A navegação troca de módulo. No celular, Cadastros abre a escolha entre Clientes, Produtos e Fornecedores. No desktop, a base da lateral abre Conta. Sair abre o Login. Em clientes, produtos e fornecedores, Novo abre o formulário vazio, a linha abre o formulário preenchido e Salvar volta à lista com o item visível. No estoque, Nova entrada abre o formulário e Salvar volta à lista com o saldo. A linha do saldo não abre outra tela. Em vendas, Novo pedido abre o pedido e Confirmar permanece nele, com selo Confirmada. No financeiro, Quitar troca o selo para Pago na mesma lista. Em Conta, Convidar mostra o link na própria tela.
- Desvios, no mesmo dia: login com credencial inválida. Primeiro acesso com token inválido e com campo vazio. Em cada lista (clientes, produtos, fornecedores, estoque, vendas e financeiro), os quadros vazio, carregando e erro ao carregar. Em cada formulário (cadastros, entrada de estoque e pedido), erro de campo e erro de envio. Pedido confirmado sem saldo, que permanece rascunho. Falha ao quitar, com o selo Aberto. Falha ao convidar, sem link. Histórico: a primeira redação deixava erro, cancelar e token inválido fora do protótipo.
- Ajuste em 03/12/2026: na tela Conta, o rótulo "Tema escuro" e o interruptor ficam a 16 px um do outro. A linha não estica mais até a borda do cartão no desktop.
- Ajuste em 03/12/2026: a faixa de erro no topo do formulário ganha fundo vermelho pouco saturado no claro (`#FEF2F2`) e mais saturado no escuro (`#991B1B`), com o ícone `circle-alert` no lugar do selo "Erro".
- Ajuste em 03/12/2026: a frase de erro do campo, o ícone e a borda do campo passam a `alert`. O ícone é o `circle-alert` do `lucide-react`. A faixa de erro de envio continua com texto `ink`.
- Ajuste em 03/12/2026: o campo obrigatório troca "(obrigatório)" por um asterisco vermelho à esquerda do nome. No erro de envio, a faixa deixa de dizer "Confira os campos" e nomeia o campo que falhou. Esse campo ganha a mesma marca do erro de campo. No pedido, o campo é a quantidade.
- Ajuste em 03/12/2026, no Início: o fundo da área de conteúdo deixa de ser branco com quatro cartões soltos. Passa a `canvas`, com cartões `surface` por cima, no jeito de um painel: bloco escuro, quatro indicadores e, no desktop, os cartões Pedidos de hoje e Para resolver. Sem gráfico, ilustração ou calendário. O ícone de Estoque deixa de ser uma casa, igual à de Início, e passa a ser camadas (`layers`).
- Ajuste em 03/12/2026: a letra E da marca e o nome ERP Lite ao lado dela usam Lato Black. A interface continua em Inter.
- Ajuste em 04/12/2026: além do erro, a faixa também cobre aviso e informação. Aviso usa amarelo e o ícone de triângulo. Informação usa azul e o ícone de info. O texto da faixa continua em `ink`. O diálogo é um cartão de 360 px sobre o fundo escurecido: título, consequência e, à direita, Cancelar e o botão primário. Informação leva só Entendi. Na página Desktop, os quadros Mensagens e Diálogos mostram os dois temas.
- Ajuste em 04/12/2026: abaixo de 960 px o menu não pode ficar fixo expandido, e o chevron não aparece. A lateral fica só com ícones. De 960 px para cima o chevron volta na expansão flutuante, para fixar. A variação de 768 já está assim, nos dois temas.
- Ajuste em 04/12/2026: o frame passa a ser a medida da tela. Em 768 o frame mede 768, não 720. Nas demais telas de desktop o frame mede 1280, não 1232. A variação de 1400 mede 1400: a tela de 1280 fica à esquerda e a faixa da direita fica em branco.
- Ajuste em 04/12/2026: a tela de desktop não passa de 1280 px. Essa medida é o padrão de todas as telas do shell, com o menu fechado ou aberto. As variações de 1400 e 1800 saíram. A de 768 permanece, com os indicadores em duas colunas e os cartões de baixo empilhados. O celular continua em 375. Histórico: a de 1400 voltou no mesmo dia, como demonstração da resolução, sem alargar a tela.
- Ajuste em 04/12/2026: o Início do desktop ganha variações de largura na própria página, sem página nova. São 768, 1400 e 1800, além da janela de 1280. Em 768 os indicadores ficam em duas colunas e os cartões de baixo empilham. Em 1400 e 1800 a grade só alarga. O celular continua em 375. Histórico: no mesmo dia as larguras acima de 1280 foram descartadas.
- Ajuste em 04/12/2026: no menu aberto, o chevron fica perto da borda direita da lateral, inteiro dentro da faixa azul, e não se aproxima da marca.
- Ajuste em 04/12/2026: o círculo do controle sai. Fica só o chevron branco, estreito. No menu fixo ele continua dentro da lateral, ao lado do título ERP Lite. Histórico: a aproximação da marca foi desfeita no ajuste seguinte.
- Ajuste em 04/12/2026: o chevron do círculo fica mais estreito. No menu fixo, o círculo sai da borda e fica dentro da lateral, ao lado do título ERP Lite. Histórico: o círculo saiu no ajuste seguinte.
- Ajuste em 04/12/2026: com a lateral recolhida, nenhum chevron aparece. O ponteiro sobre o menu abre a lateral em 240 px, flutuando sobre o conteúdo, sem empurrar a página. O chevron só entra nessa expansão, para fixar. Fixo, o menu permanece aberto e o conteúdo corre ao lado. O chevron para a esquerda recolhe. Sair do menu flutuante, sem clicar, volta ao menu recolhido. Vale no Início dos dois temas.
- Ajuste em 03/12/2026: no desktop o menu é expansível. No Início, nos dois temas, um botão branco na borda direita da lateral abre de 72 para 240 px e fecha de volta. Ele só aparece com o ponteiro sobre o menu. O nome de cada módulo fica em 16 px. A barrinha fica centrada no item ativo. As outras telas seguem na lateral de ícones. Histórico: o círculo chegou a ficar na borda da lateral recolhida. O ajuste de 04/12/2026 troca essa etapa pela expansão flutuante.
- Ajuste em 03/12/2026: no item ativo da lateral, o ícone é azul (`#1D4ED8`) sobre a faixa branca. O hover é uma faixa branca com pouca opacidade (`#FFFFFF38`) e o ícone continua claro. A barrinha azul fica à direita, a 4 px da lateral. O quadro Estados do menu, ao lado do Início, mostra repouso, hover e ativo. Histórico: o ícone ativo chegou a ficar claro sobre o branco, e a barrinha começou na borda esquerda.
- Ajuste em 03/12/2026: no desktop a marca inverte. O quadrado fica branco e o E azul, como no painel de entrar do celular. Vale a lateral e as telas de entrar e criar senha, nos dois temas. Na barra superior do celular, sobre o fundo claro, o quadrado continua azul e o E branco.
- Ajuste em 03/12/2026: a marca do ERP Lite é a letra E em `on-action`, num quadrado `action` de 32 px e raio 8. No celular ela fica na barra superior, a 24 px, ao lado do nome. No desktop ela fica no topo da lateral, sem o nome. A marca abre Início.
- Ajuste em 03/12/2026: a área de conteúdo de todas as telas usa o fundo `canvas`, nos dois temas. Antes, no desktop, só o Início tinha esse fundo. A lateral e o cartão da aplicação continuam `surface`. No celular, o mesmo fundo ocupa a área inteira entre as barras, não só a folga em volta dos cartões.
- Ajuste em 03/12/2026: no celular, os rótulos da barra inferior passam a compartilhar a mesma linha. O ícone de cada item fica numa área de 20 × 20. Antes, ícones mais baixos (Financeiro, Cadastros) puxavam o texto para cima.
- Ajuste em 03/12/2026: o desenho dos círculos feito na criação de senha vale também no login e nos desvios. No celular, o azul e os círculos ocupam a tela, e o formulário fica embaixo. No tema escuro o azul fica um pouco mais fundo.
- Ajuste em 03/12/2026: o painel da esquerda no login e na criação de senha deixa de ser `inverse`. O fundo é azul, com degradê leve entre `#1D4ED8` e `#3B82F6`. Círculos em tons próximos passam da borda do painel. Nesse painel a marca usa quadrado branco e E azul. O degradê não entra no resto do produto.
- Ajuste em 03/12/2026: a marca é a letra E, em tipo, dentro do quadrado. O mesmo desenho vale em 24, 32 e 48 px. O desenho da tela de entrar é abstrato, sem cartão nem valor. No celular, a linha de financeiro com o botão Quitar passa a duas linhas, para o nome do pedido e o vencimento não cortarem.
- Ajuste em 03/12/2026: no desktop, login, criar senha e os desvios dessas telas deixam de ser um cartão solto no centro. O cartão da aplicação se divide ao meio. A esquerda leva a marca, a frase "Vendas, estoque e recebimentos." e um desenho de formas. A direita centraliza o formulário. No celular a tela continua só com o formulário, porque 375 px não comporta as duas metades.
- Ajuste em 03/12/2026: no celular, Início entra na barra inferior e Conta sai dela. A frase acima, que deixava a barra inferior sem Início, fica como histórico. A barra passa a ser Início · Vendas · Estoque · Financeiro · Cadastros. Conta abre por um botão de pessoa à direita da barra superior, num menu de contexto com o nome, o e-mail, o tema, Convidar e Sair. No desktop, Conta continua o ícone da base da lateral.
- Ajuste em 03/12/2026: no desvio de erro de campo, a mensagem deixa de ser "Informe este campo." Ela fica debaixo do campo certo e diz o que corrigir: nome do cliente, nome do produto, nome do fornecedor, quantidade ou senha. O campo ganha borda de 2 px em `ink` e ícone de 16 px, como a seção 4.2 de `12-design-system.md`. O erro de envio continua só na faixa, porque a falha é do envio e não de um campo.
- Divisão do cliente, fechada em 03/12/2026. O dev mantém os tokens, os componentes, a casca e os estados do design system. Liga os dados de cada tela ao contrato. Não inventa campo nem cor nova.
- Larguras já fechadas no design system: desktop 1280 × 800, celular 375 × 812.
- Telas montadas em 03/12/2026 no mesmo arquivo, páginas Desktop e Celular. O fluxo "Caminho feliz" começa no primeiro acesso. O fluxo "Login" começa na tela de entrar. Os desvios abrem pelo rótulo "Ver desvio" em cada tela.
- No mesmo dia o visual foi refeito na revisão do design system: fundo `#F4F5F8`, cartão da aplicação, lateral de 72 px só com ícones, título de 28 px, bloco escuro em Vendas e alternador de tema em Conta. As páginas Desktop e Celular ficam no tema claro, com o alternador desligado. As páginas Desktop escuro e Celular escuro repetem as mesmas telas no tema escuro, com o alternador ligado.

## 18. Convite de usuário

- Estado: **fechada** em 03/12/2026.
- Histórico: a dúvida era se a conta de quem usa o ERP nasceria com senha definida por quem convida. No mesmo dia, a primeira formulação previa senha temporária entregue pessoalmente. A segunda previa um usuário de demonstração já com senha, e o e-mail ficava de fora.
- Decisão, ajustada em 03/12/2026: toda conta nasce sem senha, e a pessoa cria a própria senha no primeiro acesso, por um link com token. O token vale até esse uso. O login só passa a aceitar esse usuário depois da senha. O usuário número 1 nasce no setup zero do `identity-service`, quando ainda não há usuários: nome e e-mail vêm da configuração, e o serviço envia o e-mail com o link. Quem já está autenticado convida os seguintes com nome e e-mail. Nesses convites, a resposta traz o link e quem convidou o entrega. O e-mail automático fica só no setup zero. Cliente, produto e fornecedor não entram por este convite.
- Provedor, fechado no mesmo dia: Resend, no plano gratuito. O domínio de envio é `mail.aanschau.tech`, com remetente `noreply@mail.aanschau.tech`. O endereço `onrender.com` não serve para isso. O Brevo fica como plano B, se um dia passar de 100 e-mails. Histórico: o provedor chegou a ficar sem escolha. O domínio do Render foi descartado porque o DNS não é nosso.
- Ajuste de escopo em 17/12/2026: A0 usa `POST /auth/setup`, com `INITIAL_ADMIN_NAME`, `INITIAL_ADMIN_EMAIL` e chave `X-Setup-Key` configurada por `INITIAL_ADMIN_SETUP_KEY`. Retorna o link no JSON e não envia e-mail nesta etapa; a integração planejada com Resend permanece adiada. Erros: 400 `validation` para configuração inválida, 401 `unauthorized` para chave ausente/inválida e 409 `setup_already_completed` se já houver usuário. A chave deve ter pelo menos 32 bytes.
- Arquivos atualizados: `01-visao-do-projeto.md`, `04-arquitetura.md`, `07-trello.md`, `10-backlog-inicial.md`, `12-design-system.md`.

## 19. Lacunas do repositório `erp-lite`

- Estado: **em aberto**. Levantamento de 08/12/2026.
- As lacunas viraram as tarefas T1 a T8 do épico `tecnico` em `10-backlog-inicial.md`:
  - T1: a API estática não exige token nas rotas protegidas.
  - T2: `POST /orders` cai na validação genérica de nome.
  - T3: `services/*` está fora do workspace do pnpm.
  - T4: o cliente não tem o botão de Conta no celular, o alternador de tema nem os componentes base em `src/components/ui/`.
  - T5: Electron e PWA ainda não estão configurados.
  - T6: fechada em 08/12/2026. Os documentos de planejamento estão em `docs/`, o `AGENTS.md` está na raiz e o `README.md` do repositório aponta para `docs/`.
  - T7: fechada em 08/12/2026. O ruleset `protect develop` está ativo, com a mesma proteção da `main` (item 4).
  - T8: acesso de escrita dos alunos. Em 09/12/2026 a escrita está confirmada para o Adriano (admin), `RodrigoGenevro` (Rodrigo), `giovanaganzerdeleon` (Giovana) e `tusterman11` (Guilherme). Os outros 7 alunos foram convidados e só precisam aceitar o convite.
- Como fecha: cada tarefa entra no board e sai por pull request no repositório. Quando fechar, registrar aqui a data.

## 20. Ritmo de cada noite e trabalho do frontend em 09/12

- Estado: **fechada** em 08/12/2026.
- Decisão de 08/12/2026, ritmo da noite: o kickoff de 08/12 seguiu o roteiro próprio. A partir de 09/12/2026, porque muitos alunos não chegam às 19h, a noite passa a ter: 19h00 às 20h00 chegada e trabalho no cartão (cada pessoa pega o seu cartão conforme chega); 20h00 às 20h15 daily; 20h15 às 20h30 intervalo; 20h30 às 21h30 desenvolvimento; 21h30 às 22h00 revisão da noite. Na sala, a referência é o tech lead (Adriano). Os consultores, professores do curso, podem ser procurados fora da aula, para dúvidas e sugestões. Registrado em `08-processo-de-trabalho.md` e `07-trello.md`.
- Decisão de 08/12/2026, colaboração: a entrega é do time, e um marco só está pronto quando o produto do time funciona. Antes de puxar um cartão novo, cada pessoa revisa um PR de colega em "Em revisão" e ajuda a destravar quem está parado ("o cartão puxado é o que destrava o time", "PR parado é trabalho parado").
- Decisão de 08/12/2026, frontend em 09/12: a noite 2 deixa de dizer que "começa nas telas de acesso, primeiro acesso e Início". Cada pessoa de frontend começa a primeira tela da sua cadeira, contra a API estática (`contracts/mock`): casca (login, primeiro acesso, Início e o menu com as rotas dos módulos vazias), cadastros (lista de clientes e lista de produtos), estoque e financeiro (saldo de estoque e lista de contas a receber), pedido (lista de pedidos). Para não depender da casca, quem cuida dela abre cedo um PR só com o layout e as rotas; as outras pessoas montam as telas como páginas próprias e as encaixam na rota quando esse PR for mesclado. Registrado em `03-cronograma.md`, noite 2, e em `04-arquitetura.md`.

## Histórico de fechamentos

Em 03/12/2026 fecharam os itens 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12 e 18, e as disponibilidades 14, 15 e 16. O item 16 foi absorvido pelo item 5. O item 10 foi desconsiderado para este planejamento. O item 11 fechou a forma e, no mesmo dia, o nome: ERP Lite. O item 17 fechou nesse dia: design system e orientações do protótipo. As decisões já tomadas antes desta pasta (tema ERP começando do zero, papel do Adriano como gerente de projetos, arquitetura React + Electron + PWA, microsserviços com OpenAPI e lista de cargos) estão descritas no `README.md` e nos arquivos numerados.

Em 04/12/2026 o item 2 ficou em 19 noites: 8, 9, 10, 16 e 17 dez 2026, e de 12 a 29 jan 2027, de segunda a sexta. O item 12 passou a entregar o contrato como HTML estático com exemplos, mais uma API estática em JSON para o frontend. Cada serviço gera a documentação das próprias rotas no estilo OpenAPI. No mesmo dia a versão 1 e o board ficaram prontos antes da abertura. A apresentação do contrato e a organização do board cabem em 08/12. O desenvolvimento começa em 09/12. No mesmo dia o cliente ficou com 4 alunos e o tech lead ficou com o Adriano. Uma pessoa que tinha marcado "qualquer" mudou para backend: a enquete ficou 5, 4 e 1. Os nomes das frentes fecharam no item 13. A cadeira interna de cada pessoa ficou para a abertura. Cada serviço, inclusive o gateway, ficou com testes unitários de boa cobertura, escritos por quem desenvolve o serviço. O `api-gateway` ficou com o Adriano. O Electron entra em 15/01 como pacote de desenvolvimento e em 20/01 como instalador, na cadeira de casca.

Em 08/12/2026 o ruleset `protect develop` ficou ativo, com a mesma proteção da `main`. A tarefa T7 fechou. No mesmo dia a tarefa T6 fechou: os documentos de planejamento estão em `docs/`, o `AGENTS.md` está na raiz e o `README.md` do repositório aponta para `docs/`. No mesmo dia o item 13 fechou as cadeiras: Ana Júlia em cadastros, Carolini em estoque e financeiro, Bruno em pedido, Guilherme em casca; Arthur em `identity`, Ana Carolina em `registry`, Rodrigo em `inventory`, Luisa em `sales`, Levi em `finance`; Giovana no QA. A linguagem de cada serviço seguia no item 9.

Em 09/12/2026 o item 9 fechou: os cinco serviços dos alunos usam Java 21, Spring Boot 4.2.0 e Maven; o `api-gateway` permanece em Node.
