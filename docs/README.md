# Projeto Integrador · UC17 · Turma TDS-6570

Base de documentos para a fase 2 do Projeto Integrador da turma TDS-6570 (Senac Canoas). Serve de contexto para o Adriano e para agentes de IA no Cursor.

## Em uma frase

A turma desenvolve, do zero, o ERP Lite: um sistema de gestão com cliente React (app desktop em Electron e PWA no celular) e microsserviços no backend, integrados por um contrato de API.

## Contexto rápido

- Turma: TDS-6570 2025, noite, sala 206, 19:00 às 22:00.
- Docente responsável pela UC17: Adriano Anschau, no papel de gerente de projetos (organiza o trabalho, define as tarefas no Trello e define o contrato das APIs). Quando uma lacuna impedir o fluxo principal, ele pode desenvolver o trecho que falta.
- Tema: o mesmo da fase 1 (um ERP). A fase 1, já concluída, começou um ERP em Electron. Esta fase 2 retoma a temática começando do zero.
- Turma: 10 alunos, separados em equipes, em um único projeto (um ERP, um contrato, um produto). O recorte das equipes (quantas e qual frente) é apresentado já definido em 08/12/2026.
- Cargos: escolhidos por preferência dos alunos, a partir de uma lista de cargos necessários e cargos que agregam, com ajuste do professor.
- Calendário: 19 noites. Em dezembro: 8, 9, 10, 16 e 17. Em janeiro: de 12 a 29, de segunda a sexta. Recesso de 21 dez 2026 a 8 jan 2027.

## Arquitetura (resumo)

- Cliente: um front React (Vite e Tailwind) empacotado em Electron (distribuição desktop) e publicado também como PWA (versão mobile).
- Backend: microsserviços em Java, Python, Node ou PHP, à escolha, integrados pelo contrato em HTML. O cliente entra pelo API Gateway.
- Módulos do ERP: autenticação, cadastros (clientes, produtos e fornecedores), estoque, vendas e financeiro.
- O contrato da API é definido pelo Adriano. A versão 1 fica pronta antes de 08/12/2026, como HTML estático com exemplos, e é apresentada nessa abertura. O frontend chama uma API estática em JSON enquanto o serviço não existe. Cada serviço gera a documentação das próprias rotas no estilo OpenAPI e sobe primeiro com dados falsos.

## Como usar esta pasta

1. Leia o `AGENTS.md` antes de editar ou gerar material.
2. Consulte `decisoes-em-aberto.md` para o que ainda não foi fechado.
3. Use os arquivos numerados como fonte da visão, do calendário, da arquitetura, dos cargos, do Trello, do processo e da avaliação.
4. Quando uma decisão for tomada, atualize o arquivo correspondente e registre o fechamento em `decisoes-em-aberto.md`.

Estes documentos vivem neste repositório, em `docs/`. Os guias de cada frente do time estão em [`frentes/`](frentes/13-frentes-do-time.md).

Os Google Docs dos módulos da fase 1, de maio de 2026 (IAM, MDM, OMS, FINOPS e SCM), ficam como referência histórica e não fazem parte deste repositório. A fase 2 deixa fora de escopo o que eles preveem além do fluxo principal, como RBAC do IAM, auditoria, orçamentos, contas a pagar e reposição de estoque. O fora de escopo está em `01-visao-do-projeto.md`.

## Índice

| Arquivo | O que contém |
|---|---|
| [AGENTS.md](../AGENTS.md) | Contexto para o Cursor: quem é o Adriano, a turma, regras de escrita e convenções da pasta. |
| [00-cliente-rede-pedrini.md](00-cliente-rede-pedrini.md) | O cliente fictício da simulação: a Rede Pedrini Supermercados & Atacado, o atacarejo de Sapucaia do Sul e os usuários do dia a dia. |
| [01-visao-do-projeto.md](01-visao-do-projeto.md) | Tema, problema, escopo, fora de escopo e o que conta como pronto. |
| [02-plano-de-curso-uc17.md](02-plano-de-curso-uc17.md) | Dados oficiais da UC17 e como o projeto atende cada indicador. |
| [03-cronograma.md](03-cronograma.md) | As 19 noites, etapa e objetivo de cada uma, marcos e entregas parciais. |
| [04-arquitetura.md](04-arquitetura.md) | Diagrama, módulos, contrato de API, autenticação, repositórios e o par Electron + PWA. |
| [05-equipes-e-cargos.md](05-equipes-e-cargos.md) | Formação fechada, fichas dos cargos, composição mínima e alocação por preferência. |
| [06-formulario-preferencias.md](06-formulario-preferencias.md) | Perguntas prontas para um Google Forms (top 3 de cargos, confiança e linguagem de backend). |
| [07-trello.md](07-trello.md) | Board, colunas, etiquetas, modelo de cartão (DoR, DoD e critério de aceite) e épicos iniciais. |
| [08-processo-de-trabalho.md](08-processo-de-trabalho.md) | Fluxo no GitHub, rituais por noite, Definition of Done do projeto e entregas parciais. |
| [09-avaliacao.md](09-avaliacao.md) | Rúbrica ligada aos 4 indicadores, com parte individual e parte de equipe. |
| [10-backlog-inicial.md](10-backlog-inicial.md) | Épicos e histórias de usuário do ERP, com critérios de aceite. |
| [11-cenarios-de-montagem.md](11-cenarios-de-montagem.md) | Montagem de referência e alocação fechada em 08/12/2026. |
| [12-design-system.md](12-design-system.md) | Design system aceito: tokens, componentes e o que o dev do cliente mantém. |
| [frentes/13-frentes-do-time.md](frentes/13-frentes-do-time.md) | Índice dos guias de cada frente (`docs/frentes/`): quatro cadeiras de frontend, cinco serviços de backend e o QA. |
| [decisoes-em-aberto.md](decisoes-em-aberto.md) | O que ainda falta decidir e o histórico do que já fechou, inclusive o recorte das equipes e a consultoria da UC13. |
