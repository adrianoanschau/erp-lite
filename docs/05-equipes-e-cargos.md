# 05 · Equipes e cargos

## Formação fechada

Em 03/12/2026: a turma tem 10 alunos. O professor separa a turma em equipes, todas no mesmo projeto. Há um único ERP, um único contrato e um único produto.

As opções que estavam em estudo ficaram superadas nessa data: a opção A (duas equipes, cada uma com um ERP independente) e a opção B (uma equipe única, sem divisão). O histórico está em `decisoes-em-aberto.md`.

O formato das cadeiras fechou em 04/12/2026. O cliente fica com 4 alunos: cadastros, estoque e financeiro, pedido, e casca. Há um aluno por serviço (`identity`, `registry`, `inventory`, `sales`, `finance`) e um aluno no QA. O Adriano acumula o tech lead, o papel de DBA e o `api-gateway`. A casca acumula o Electron e a PWA.

Os nomes fecharam em 04/12/2026. As cadeiras internas fecharam em 08/12/2026. Sem votação.

| Frente | Pessoas |
|---|---|
| Frontend | Guilherme, Ana Júlia, Carolini, Bruno |
| Backend | Rodrigo, Levi, Ana Carolina, Arthur, Luisa |
| QA | Giovana |
| Tech lead, gerente de projetos, DBA e gateway | Adriano |

### Alocação por cadeira (08/12/2026)

| Frente | Cadeira | Pessoa |
|---|---|---|
| Frontend | Cadastros (login e telas de clientes, produtos e fornecedores) | Ana Júlia |
| Frontend | Estoque e financeiro | Carolini |
| Frontend | Pedido | Bruno |
| Frontend | Casca (navegação, Electron e PWA) | Guilherme |
| Backend | `identity-service` | Arthur |
| Backend | `registry-service` | Ana Carolina |
| Backend | `inventory-service` | Rodrigo |
| Backend | `sales-service` | Luisa |
| Backend | `finance-service` | Levi |
| QA | Plano de teste, execução nos marcos e evidências | Giovana |
| Transversal | Tech lead, gerente de projetos, DBA e `api-gateway` | Adriano |

Os cinco serviços dos alunos usam Java 21, Spring Boot 4.2.0 e Maven (item 9 de `decisoes-em-aberto.md`, fechado em 09/12/2026). O `api-gateway` é Node · Fastify · TypeScript, com o Adriano.

### O que essa formação significa

- Um produto só. As equipes entregam partes do mesmo ERP.
- Os cargos necessários são cobertos no projeto. Uma equipe pode não reunir todos os cargos.
- O Adriano é o gerente de projetos: organiza o trabalho, cria as tarefas no Trello e define o contrato das APIs.
- Quando uma lacuna impedir o fluxo principal, o Adriano pode desenvolver o trecho que falta. O cartão registra essa cobertura. A avaliação da pessoa continua no que ela evidenciou no próprio cargo.
- Os cargos são distribuídos por preferência, com ajuste do professor.
- O tema, o escopo, a arquitetura de referência, os marcos e a avaliação são os mesmos para todas as equipes.
- Cada pessoa tem um cargo principal visível no Trello. Acúmulo é permitido quando estiver previsto na ficha ou quando for necessário para cobrir um cargo em aberto. A cadeira de banco não entra na alocação.

## Processo de alocação por preferência

1. Antes de 08/12/2026, os alunos respondem ao formulário de preferências (`06-formulario-preferencias.md`): top 3 cargos, confiança de 1 a 5 e linguagem de backend preferida.
2. O professor lê as respostas e fecha equipes e cargos em conversa com a turma, ainda antes da abertura.
3. A alocação prioriza, nesta ordem: cobertura dos cargos necessários no projeto, preferência e confiança declaradas, equilíbrio entre as equipes e a linguagem de backend escolhida.
4. Em 08/12/2026 o professor apresenta a alocação já definida, junto com a arquitetura, e registra equipe e cargo.

Ninguém é alocado só por recusa em silêncio. Se um cargo necessário ficar sem pretendente, o professor propõe o acúmulo ou o deslocamento na própria conversa.

## Composição mínima

Cargos **necessários** (precisam estar cobertos no projeto):

- dev de microsserviço (backend);
- dev do cliente (frontend React);
- QA ou tester.

Cargos **que agregam** (entram conforme preferência, dentro dos 10 alunos):

- tech lead;
- integração e API;
- analista de requisitos ou PO;
- empacotamento e distribuição (build do Electron com instalador, PWA e deploy dos serviços);
- documentação.

Mais de uma pessoa pode ocupar o mesmo cargo necessário. A mínima vale para o projeto, não para cada equipe.

O tech lead é um cargo que agrega. Em 04/12/2026 ficou com o Adriano: a enquete e o ritmo da turma levaram 4 alunos para o cliente, e não sobrou cadeira de aluno para este cargo. O tech lead não define o contrato: isso é do gerente de projetos.

A cadeira de banco ficou fechada em 03/12/2026: nenhum aluno a ocupa. A estrutura está no diagrama de `04-arquitetura.md`, e cada dev de microsserviço cria as tabelas do próprio schema pelo ORM. Integração e API pode acumular com tech lead ou com backend. Empacotamento e distribuição pode acumular com o dev do cliente. Documentação pode acumular com analista de requisitos, QA ou tech lead. Acúmulos não eliminam o critério de aceite das tarefas de cada papel.

## Fichas dos cargos necessários

### Dev de microsserviço (backend)

- **Responsabilidades.** Implementar o serviço da cadeira no contrato publicado em HTML, em Java 21 com Spring Boot 4.2.0 e Maven. Começar com dados falsos. Trocar a persistência sem quebrar o contrato. Gerar a documentação das rotas do serviço no estilo OpenAPI (springdoc). Tratar erros e autenticação nas rotas protegidas. Participar da integração com os demais serviços (em especial a confirmação da venda). Manter testes unitários do próprio serviço.
- **Entregáveis.** Código do serviço, endpoints alinhados a `contracts/api.html`, documentação das rotas no estilo OpenAPI, suíte de testes unitários com boa cobertura das regras daquele serviço, instruções de como subir o serviço e de como rodar os testes, evidência de que as rotas respondem ao contrato.
- **Ferramentas.** Linguagem escolhida, GitHub, contrato OpenAPI, ferramenta de teste de API (por exemplo, Insomnia, Bruno ou Postman), banco quando a persistência entrar.
- **Como é avaliado.** Qualidade da implementação frente ao contrato, previsibilidade das respostas, cobertura dos testes unitários das regras do serviço, participação nos PRs e contribuição para o fluxo principal. Ver indicador 4 e a parte individual em `09-avaliacao.md`.

### Dev do cliente (frontend React)

- **Responsabilidades.** Construir as telas do `erp-client` em React, TypeScript, Vite e Tailwind 4: estados, chamadas ao contrato, rotas protegidas e adaptação da interface ao desktop e ao celular. O projeto já chega com a etapa inicial feita e com o apontamento para a API estática. Integrar o app ao fluxo autenticado. Apoiar o empacotamento Electron e a PWA quando esse cargo estiver em acúmulo ou em parceria.
- **Entregáveis.** Interface do fluxo principal, consumo correto da API, layout utilizável no desktop e no celular, PRs no repositório do cliente.
- **Ferramentas.** React, TypeScript, Vite, Tailwind 4, GitHub, Netlify (PWA), Electron (em parceria com o cargo de distribuição), protótipo navegável no FigCraft (`erp-design-system.figcraft`, como referência, não como substituição da tela implementada).
- **Como é avaliado.** Fidelidade ao contrato e ao protótipo navegável, usabilidade do fluxo, cuidado com autenticação e com os estados de carregamento e erro. A ligação da tela com a API permanece com este cargo.

### UX/UI no FigCraft

- **Responsabilidades.** Pesquisar o fluxo com a turma, propor a arquitetura da informação e o visual das telas (login, cadastros, estoque, vendas, financeiro) para desktop e para celular. Manter o protótipo no FigCraft como referência viva, atualizada quando o escopo fechar ou mudar. Apoiar o front na consistência visual e na clareza das ações.
- **Entregáveis.** Protótipo navegável no FigCraft (`erp-design-system.figcraft`) com fluxos e telas do recorte, componentes básicos (botões, formulários, listas, estados vazio, carregando e erro), critérios visuais objetivos para o "pronto" de cada tela.
- **Ferramentas.** FigCraft (`erp-design-system.figcraft`). Referência da identidade visual, se a turma definir uma.
- **Como é avaliado.** Completude do fluxo no protótipo do FigCraft, clareza para quem implementa, coerência entre o desenhado e o que entra no cliente, e participação nas decisões de escopo da interface.
- **Decisão de 03/12/2026.** Nenhum aluno ocupa esta cadeira. O protótipo navegável fica no FigCraft. O dev do cliente liga essas telas ao contrato. A cadeira liberada é a primeira da escada: `finance-service` fica separado de `inventory-service`.

### Banco de dados

- **Responsabilidades.** Modelar os dados do ERP no recorte (usuários, clientes, produtos, fornecedores, estoque, pedidos, contas a receber). Definir chaves, integridade e regras que o estoque e o financeiro exigem. Apoiar a persistência real dos serviços, sem substituir o contrato por acesso direto ao banco entre módulos. Pode acumular com o backend.
- **Entregáveis.** Estrutura do banco (entidades, chaves, relações, um schema por serviço), alinhada ao contrato. A criação das tabelas fica no ORM de cada serviço. Dados de demonstração combinados com o dev do serviço.
- **Ferramentas.** A stack de dados que a turma já pratica na UC13, mais o ORM do serviço e o que for decidido para hospedagem.
- **Como é avaliado.** Coerência da estrutura com o contrato e com as regras de negócio (em especial saldo e lançamento financeiro), e articulação com o backend que cria as tabelas no ORM.
- **Decisão de 03/12/2026.** Nenhum aluno ocupa esta cadeira. A estrutura de orientação está em `04-arquitetura.md`. Cada dev de microsserviço cria as tabelas do próprio schema pelo ORM. A cadeira liberada segue a escada de `11-cenarios-de-montagem.md`, na vez da pergunta 3.

### QA ou tester

- **Responsabilidades.** Planejar e executar testes do fluxo principal e dos critérios de aceite das histórias. Registrar defeitos com passo, esperado e obtido. Reexecutar depois da correção. Simular o papel de quem não desenvolveu aquele trecho, como o plano de curso sugere. Validar as duas distribuições (Electron e PWA) no momento da entrega de distribuição.
- **Ritmo, aceito em 04/12/2026.** De 08/12 a 10/12 o trabalho é o plano, a partir do contrato: login, cadastros, entrada de estoque, venda com saldo, venda sem saldo, lançamento financeiro e pagamento. Em 16/12 e 17/12 testa o que já responder: login, cadastros e estoque. De 12/01 a 14/01 testa pedido, confirmação e financeiro, e registra o M3. De 15/01 a 20/01 faz a rodada do fluxo inteiro, depois a PWA e o instalador, e registra M4 e M5. De 21/01 a 29/01 retesta o que voltou, acompanha o ensaio e guarda a evidência da apresentação. Os testes unitários de cada serviço ficam com quem desenvolve o serviço. O QA não os substitui.
- **Entregáveis.** Plano de teste do fluxo principal, evidências de execução (lista de casos, resultado, data), defeitos no Trello ou no GitHub, parecer objetivo para os marcos M3, M4 e M5.
- **Ferramentas.** Trello, o próprio app, o contrato OpenAPI, navegador, celular e o instalador desktop quando existir.
- **Como é avaliado.** Cobertura do fluxo, clareza dos relatos, independência do teste em relação a quem programou e contribuição para o indicador 3 (qualidade da apresentação dos resultados) e para o DoD.

## Fichas dos cargos que agregam

### Tech lead

- **Responsabilidades.** Manter a visão técnica da frente: respeito ao contrato definido pelo gerente de projetos, integração, prioridades com o professor, qualidade dos PRs e bloqueios. Não substitui o gerente de projetos (o Adriano) e não altera o contrato por conta própria. Facilita a conversa técnica e ajuda a equipe a chegar aos marcos.
- **Entregáveis.** Parecer técnico nos PRs, acompanhamento dos impedimentos, alinhamento do que entra em cada noite, apoio ao congelamento de escopo no M5.
- **Ferramentas.** GitHub, Trello, OpenAPI, ambiente de execução dos serviços e do cliente.
- **Como é avaliado.** Clareza da coordenação técnica, qualidade da revisão, articulação entre cargos e contribuição para o indicador 1 (estratégias de trabalho) e o 4 (articulação das competências).

### Integração e API

- **Responsabilidades.** Acompanhar o contrato em HTML publicado pelo gerente de projetos e a documentação de rotas que cada serviço gera. Garantir a consistência entre serviços, gateway, API estática e cliente. Dados falsos e persistência real honram o mesmo contrato. Levar proposta de mudança ao Adriano, que publica a versão nova. Apoiar o diagnóstico quando a integração quebrar.
- **Entregáveis.** Changelog curto das mudanças publicadas, coleção de exemplos de chamada e configuração do gateway.
- **Ferramentas.** OpenAPI, GitHub, ferramenta de teste de API, `api-gateway`.
- **Como é avaliado.** Aderência ao contrato publicado pelo gerente de projetos, clareza das propostas de mudança e eficácia na resolução de quebras de integração.

### Analista de requisitos ou PO

- **Responsabilidades.** Detalhar histórias e critérios de aceite com o professor (que permanece o gerente de projetos e quem cria as tarefas no Trello). Esclarecer regras de negócio (documento único, saldo insuficiente, total da venda, situação do financeiro). Manter o recorte alinhado ao "pronto" da visão. Preparar a narrativa da síntese junto com o cargo de documentação.
- **Entregáveis.** Histórias prontas para o Trello (DoR), regras de negócio escritas de forma curta, apoio ao roteiro da apresentação.
- **Ferramentas.** Trello, este conjunto de documentos, FigCraft (para validar o fluxo com o protótipo navegável).
- **Como é avaliado.** Qualidade dos critérios de aceite, clareza das regras e aderência ao escopo (nem aquém, nem além do combinado).

### Empacotamento e distribuição

- **Responsabilidades.** Build do Electron com instalador, PWA instalável (manifesto, service worker, HTTPS no ambiente publicado) e deploy dos serviços no ambiente de demonstração. Documentar o passo a passo de instalação e de subida. Cuidar de variáveis de ambiente e de endereços entre cliente e API.
- **Entregáveis.** Instalador do desktop, PWA publicada (ou pacote equivalente para a sala), serviços acessíveis no ambiente combinado, instruções de instalação e de demonstração.
- **Ferramentas.** Electron (builder ou equivalente), Netlify, Render, GitHub Actions se a turma adotar pipeline.
- **Como é avaliado.** Reprodutibilidade da distribuição nos marcos M5 e M6, clareza das instruções e funcionamento do fluxo nas duas formas de uso.

### Documentação

- **Responsabilidades.** Manter um pacote curto e atual: como subir, como autenticar, como percorrer o fluxo, onde está o contrato, onde estão os repositórios. Apoiar a síntese (roteiro e evidências). Não se trata de um manual extenso, e sim de um conjunto usável por quem for demonstrar ou avaliar.
- **Entregáveis.** `README` do produto, instruções de ambiente, pacote de evidências da síntese (links, prints, versões).
- **Ferramentas.** Markdown no repositório, Trello (links nos cartões), o material da apresentação.
- **Como é avaliado.** Precisão, atualidade no M5 e no M6, e contribuição para o indicador 2 (síntese que responde ao tema).
