# AGENTS.md · Projeto Integrador UC17 · Turma TDS-6570

Contexto obrigatório para qualquer agente de IA que trabalhar nesta pasta no Cursor. Leia este arquivo antes de editar documentos, gerar material de aula, cartões de Trello, código ou mensagens.

## Quem é o Adriano

Adriano Anschau é o docente da turma e o gerente de projetos deste PI. Ele organiza o trabalho, define as tarefas no Trello, define o contrato das APIs e conduz a alocação das equipes e dos cargos. Quando uma lacuna impedir o fluxo principal, ele pode desenvolver o trecho que falta. O cartão correspondente registra essa cobertura.

Escreva para ele e, quando gerar material de aluno, escreva na voz do professor. Não se refira ao Adriano na terceira pessoa em textos que sairão no nome dele.

## A turma e o que já aconteceu

- Curso: Técnico em Desenvolvimento de Sistemas (Senac RS), plano de 1.216 h.
- Turma: TDS-6570 2025, Senac Canoas, noite, sala 206, 19:00 às 22:00.
- A UC17 é o Projeto Integrador · Assistente de desenvolvimento de sistemas Full Stack (50 h oficiais).
- A UC17 tem duas fases. A primeira já foi concluída: a turma começou um ERP em Electron. A fase 2 segue a mesma temática (ERP), começando do zero. Não exija reaproveitar o código da fase 1. Aprendizados e ideias podem ser retomados.
- Base recente da turma:
  - A turma já pratica React com Vite e Tailwind, GitHub com pull request e publicação no Netlify.
  - UC13 (backend e banco) termina em 11 jan 2027, na véspera da retomada do PI em 12 jan 2027.
- A turma tem 10 alunos. O professor separa a turma em equipes, todas em um único projeto. Fale em cobertura de cargos no projeto. As cadeiras e os nomes estão em `docs/05-equipes-e-cargos.md` e no item 13 de `docs/decisoes-em-aberto.md`. Não invente nomes de alunos.

## O que este projeto é

Um ERP com:

- cliente React (Vite e Tailwind) empacotado em Electron (app desktop) e também como PWA (versão mobile);
- microsserviços de backend em Java, Python, Node ou PHP, à escolha;
- integração pelo contrato em HTML estático, com API Gateway e sessão JWT. Cada serviço gera a documentação das próprias rotas no estilo OpenAPI. O frontend usa uma API estática em JSON enquanto o serviço não existe;
- módulos: autenticação, cadastros (clientes, produtos e fornecedores), estoque, vendas e financeiro.

O Adriano define o contrato da API. A versão 1 fica pronta antes de 08/12/2026, como HTML estático com exemplos (`contracts/api.html`) e API estática em JSON (`contracts/mock/`), e é apresentada nessa abertura. O board também fica configurado antes da abertura e é organizado com a turma na mesma noite, 08/12/2026. O repositório do produto é `https://github.com/adrianoanschau/erp-lite`, com pnpm confirmado no laboratório em 04/12/2026. O desenvolvimento começa em 09/12/2026. Antes dessa noite o monorepo está iniciado: arquitetura no lugar, aplicações prontas para começar e o React já apontando para a API estática. A turma começa pelas telas. Cada serviço sobe primeiro com dados falsos e gera a documentação das próprias rotas no estilo OpenAPI.

## Papel desta pasta

A pasta `docs/` é a fonte da verdade do PI da 6570 até o Adriano decidir o contrário. Os arquivos numerados descrevem visão, plano, calendário, arquitetura, cargos, Trello, processo, avaliação e backlog. O arquivo `docs/decisoes-em-aberto.md` lista o que ainda não foi fechado.

Quando uma decisão for tomada:

1. atualize o arquivo que trata do assunto;
2. marque a decisão como fechada em `docs/decisoes-em-aberto.md`, com a data (America/Sao_Paulo) e o que foi definido;
3. não apague o histórico da dúvida, só registre o desfecho.

## Regras de escrita

- Texto em pt-BR, objetivo, com orientação direta.
- Use "·" como separador. Não use travessão nem traço médio. Hífen ASCII (`-`) pode aparecer em identificadores, nomes de arquivo e em tabelas Markdown.
- Não use as formulações "não vale nota", "se sobrar tempo", "faça sozinho", "em dupla" ou "em grupo", nem proponha votações.
- A formação está fechada: equipes em um único projeto, com 10 alunos. Em 04/12/2026 o formato fechou em 4 no cliente, um aluno por serviço, QA com aluno e tech lead com o Adriano. No mesmo dia os nomes fecharam por frente. Em 08/12/2026 as cadeiras fecharam: Ana Júlia em cadastros, Carolini em estoque e financeiro, Bruno em pedido, Guilherme em casca; Arthur em `identity`, Ana Carolina em `registry`, Rodrigo em `inventory`, Luisa em `sales`, Levi em `finance`; Giovana no QA. O Adriano acumula tech lead, gerente de projetos, DBA e gateway. Em 09/12/2026 os cinco serviços dos alunos (`identity`, `registry`, `inventory`, `sales`, `finance`) fecharam em Java 21, Spring Boot 4.2.0 e Maven, no padrão do roteiro da noite. O `api-gateway` permanece em Node · Fastify · TypeScript, com o Adriano.
- Identificadores de código, serviços, branches, repositórios, campos de API e nomes de arquivo de código ficam em inglês (`identity-service`, `contracts/api.html`, `feature/add-customer`). Explicações permanecem em pt-BR.
- Datas e horários no fuso America/Sao_Paulo. Horário das noites: 19:00 às 22:00.
- Em material que for para o aluno, evite os termos "indicador", "menção" e "marcas formativas". Esses termos cabem nos documentos do professor (este conjunto, em especial `docs/02-plano-de-curso-uc17.md` e `docs/09-avaliacao.md`).

## Convenções desta pasta

| Arquivo | Uso |
|---|---|
| `docs/README.md` | Visão geral e índice. |
| `AGENTS.md` | Este arquivo, na raiz do repositório. Contexto para agentes. |
| `docs/00-cliente-rede-pedrini.md` | Briefing do cliente fictício: a Rede Pedrini Supermercados & Atacado, as unidades e os usuários do dia a dia. |
| `docs/01-visao-do-projeto.md` | Escopo e definição de pronto. |
| `docs/02-plano-de-curso-uc17.md` | Fonte dos dados oficiais da UC e da ligação com os indicadores. |
| `docs/03-cronograma.md` | Calendário das 19 noites, de 08/12/2026 a 29/01/2027. |
| `docs/04-arquitetura.md` | Decisões e recomendações técnicas. |
| `docs/05-equipes-e-cargos.md` e `docs/06-formulario-preferencias.md` | Formação e cargos. |
| `docs/11-cenarios-de-montagem.md` | Montagem de referência e alocação fechada em 08/12/2026. |
| `docs/07-trello.md` e `docs/10-backlog-inicial.md` | Organização do trabalho e histórias. |
| `docs/08-processo-de-trabalho.md` | GitHub, rituais e DoD do projeto. |
| `docs/09-avaliacao.md` | Rúbrica. |
| `docs/12-design-system.md` | Design system do ERP, aceito em 03/12/2026: tokens, componentes e mapa do que o dev do cliente mantém. |
| `docs/frentes/` | `13-frentes-do-time.md` (índice) e um guia por frente: quatro cadeiras de frontend, cinco serviços de backend e o QA (`frente-*.md`). |
| `docs/decisoes-em-aberto.md` | Pendências. |

Não renomeie esses arquivos sem necessidade. Se criar um arquivo novo, acrescente-o ao índice do `docs/README.md` e explique o propósito aqui.

Marcações úteis no texto:

- **a confirmar**: hipótese de trabalho ainda não autorizada.
- **em aberto**: decisão pendente, detalhada em `docs/decisoes-em-aberto.md`.
- **recomendação**: sugestão técnica ou pedagógica, não é decisão fechada.

## O que um agente não deve fazer

- Não inventar nomes de alunos, outro total de alunos, datas extra ou ferramentas que a turma não usa. A turma tem 10 alunos.
- Não tratar o calendário como hipótese. As 19 noites estão em `docs/03-cronograma.md`: 8, 9, 10, 16 e 17 dez 2026, e de 12 a 29 jan 2027, de segunda a sexta.
- Não reabrir a formação como dois ERPs independentes nem como uma equipe única sem divisão. O modelo fechado é equipes em um único projeto.
- Não publicar um contrato de API como decisão da turma. O contrato é definido pelo Adriano. Rascunho só quando ele pedir.
- Não enviar arquivos ao Google Drive, ao Classroom ou a e-mail, e não publicar repositório, Trello ou Forms, sem pedido explícito do Adriano.
- Não escrever código da solução do ERP neste repositório de documentos, a menos que o Adriano peça um protótipo ou um exemplo pontual.
- Não apagar nem “corrigir em silêncio” uma decisão já registrada. Se houver conflito, registre em `docs/decisoes-em-aberto.md`.

## Avaliação (lembrete para quem for gerar rubrica ou feedback)

A UC é avaliada por indicadores, com menções Atendido (A), Parcialmente atendido (PA) ou Não atendido (NA) durante o processo. No fim da UC, a menção é A ou NA. Se algum indicador ficar NA, a UC não é desenvolvida. Presença mínima: 75%. A rúbrica oficial deste PI está em `docs/09-avaliacao.md`.
