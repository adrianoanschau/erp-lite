# 02 · Plano de curso · UC17

Fonte oficial: *Plano de Curso Desenvolvimento-de-sistemas_1216h.pdf* (plano Senac, habilitação Técnica em Desenvolvimento de Sistemas, 1.216 h). Valem o item 5 (organização curricular) e o item 5.1 (detalhamento da UC). A bibliografia do mesmo PDF traz "56 horas" para a UC17; esse número não fecha a matriz e **não deve ser usado**.

## Dados oficiais

| Campo | Valor |
|---|---|
| Unidade curricular | UC 17: Projeto Integrador · Assistente de desenvolvimento de sistemas Full Stack |
| Carga horária oficial | 50 horas |
| Natureza | Unidade curricular diferenciada, obrigatória, com metodologia de ação-reflexão-ação |
| Certificação à qual se liga | Assistente de desenvolvimento de sistemas Full Stack |
| Correquisito (item 5) | Deve ser ofertada simultaneamente às UCs 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15 e 16 |

Na grade da turma 6570, a aba CURRÍCULO parte as 50 h em duas parcelas de 25 h (módulo 2 e módulo 3). O CRONOGRAMA vigente registra 7 encontros (21 h) na primeira parcela, já concluída, e 9 encontros (27 h) de 19 a 29 jan 2027. A soma agendada é 48 h, duas a menos que as 50 h oficiais. Em 03/12/2026 essa diferença foi desconsiderada para este planejamento. Ver item 10 de `decisoes-em-aberto.md`.

O calendário desta fase 2 está em `03-cronograma.md`: 19 noites, de 08/12/2026 a 29/01/2027.

## Competência e papel da UC

O Projeto Integrador articula as competências do perfil de conclusão do curso. Não é uma UC de conteúdo novo isolado: é o espaço em que o aluno decide, opina e debate a resolução de um problema a partir de um tema gerador.

O plano prevê:

- articulação das competências do curso, com foco no perfil profissional de conclusão;
- criação de estratégias para a solução de um problema ligada à prática profissional;
- atividades realizadas com autonomia e responsabilidade;
- geração de novas aprendizagens ao longo do processo;
- planejamento integrado entre os docentes, com o docente da UC17 no papel de mediador e facilitador;
- espaço para imprimir as Marcas Formativas Senac.

## Marcas Formativas Senac

As cinco marcas devem aparecer no modo de trabalhar e na síntese:

- domínio técnico-científico;
- atitude empreendedora;
- visão crítica;
- atitude sustentável;
- atitude colaborativa.

Na avaliação, o primeiro indicador pede evidência de que essas marcas orientaram a resolução dos desafios. A rúbrica está em `09-avaliacao.md`.

## Etapas oficiais e recorte desta fase 2

O plano pede três etapas a partir do tema gerador.

| Etapa | O que o plano pede | Recorte desta fase 2 |
|---|---|---|
| 1. Problematização | Ponto de partida. Tema gerador plausível, questões que norteiam a pesquisa e o projeto, mobilizando as competências do curso. | 8 dez 2026. A alocação, a versão 1 do contrato e o board, já prontos, são apresentados e organizados nessa noite. |
| 2. Desenvolvimento | Plano de trabalho, estratégias para responder às questões, pesquisa e execução que extrapolem a mera repetição do que já foi visto. | A partir de 9 dez 2026 (9, 10, 16 e 17 dez) e de 12 a 26 jan 2027, de segunda a sexta. O monorepo já chega iniciado e o cliente já aponta para a API estática. A turma começa pelas telas. Seguem integração, testes e distribuição. |
| 3. Síntese | Organização e avaliação do que foi feito e dos resultados. Revisão das convicções iniciais, fundamentação e produtos de maior complexidade, com aspecto inovador no produto ou na apresentação. | 27, 28 e 29 jan 2027 (bloco oficial). Demonstração, documentação de evidências e apresentação dos resultados. |

Tema gerador sugerido pelo plano: desenvolvimento de um software comercial com arquitetura cliente-servidor, aplicado às plataformas desktop, dispositivos móveis e web. O ERP desta fase 2 atende a essa proposta. Outros recortes podem ser definidos com a turma, desde que permaneçam como situação-problema e atendam aos indicadores.

O plano também sugere que, depois da programação, testes possam ser feitos por pessoas que não desenvolveram aquele trecho, simulando testers em rede, com relatório para a equipe que desenvolveu. Esse papel cabe ao cargo de QA ou tester.

## Indicadores oficiais e como o projeto atende

São quatro indicadores. Todos precisam ser atendidos no fim da UC (menção A). A descrição abaixo é a referência para a rúbrica e para as entregas.

### 1. Adota estratégias que evidenciam as Marcas Formativas Senac na resolução dos desafios apresentados

Como o projeto atende:

- atitudes visíveis no Trello, nos pull requests e nos rituais de cada noite (planejar, dividir, revisar, testar, documentar);
- decisões técnicas justificadas (contrato de API primeiro, dados falsos, escolha de linguagem, Electron e PWA a partir de um único cliente);
- registro de impedimentos e de alternativas, não só de tarefas concluídas.

Evidências típicas: quadro no Trello, histórico de PRs, notas de encerramento das noites, síntese oral ou escrita que explicite as marcas no trabalho realizado.

### 2. Elabora síntese do Projeto Integrador, respondendo às especificações do tema gerador

Como o projeto atende:

- o produto responde ao tema (software comercial cliente-servidor, nas três formas de uso: web, desktop e mobile);
- a síntese final (27 a 29 jan) apresenta o problema, as decisões, o que foi entregue e o que ficou de fora;
- a demonstração percorre o fluxo principal do ERP.

Evidências típicas: roteiro de apresentação, documento curto de síntese, demonstração ao vivo do app desktop e da PWA.

### 3. Apresenta os resultados com coerência, coesão e criatividade, propondo soluções inovadoras, a partir da visão crítica da atuação profissional no segmento

Como o projeto atende:

- resultados demonstráveis e encadeados (cadastro, estoque, venda e financeiro se conversam);
- escolha consciente do que é inovador no recorte da turma (por exemplo, um único cliente para Electron e PWA, contrato OpenAPI entre serviços em linguagens distintas, distribuição com instalador);
- visão crítica: limites do escopo, riscos (estoque negativo, dados inconsistentes, publicação em HTTPS para a PWA) e o que um ERP real ainda exigiria.

Evidências típicas: apresentação final, comparativo entre o planejado e o entregue, menção honesta às restrições.

### 4. Articula as competências do curso no desenvolvimento do Projeto Integrador

Como o projeto atende, de forma explícita:

- front e interface (UC15, UC12, UC16): React, Tailwind, PWA, organização da interface;
- desktop (UC8 e a experiência da fase 1): empacotamento em Electron e instalador;
- backend e dados (UC13, UC3, UC9): microsserviços, contrato de API, banco;
- versionamento e qualidade (UC10, UC11, UC14): GitHub com PR, testes, publicação;
- requisitos e planejamento (UC1 e práticas de projeto): backlog, Trello, cargos, DoR e DoD.

Evidências típicas: repositórios, contrato OpenAPI, modelo de dados, pipeline ou roteiro de deploy, e a fala da síntese ligando cada parte a uma competência já trabalhada no curso.

## Orientação metodológica do plano (recorte útil)

- Apresentar o tema gerador no primeiro contato da fase 2 e validar a proposta com a turma.
- Definir cronograma e prazos de entrega junto com o tema (este conjunto já propõe os marcos em `03-cronograma.md`).
- Usar ferramenta colaborativa para acompanhar as etapas e as entregas parciais (aqui, o Trello, com o Adriano como gerente de projetos).
- As aulas de projeto privilegiam organização e gestão do trabalho, além da construção técnica. O conhecimento das UCs anteriores subsidia a execução.
- O plano recomenda conexão entre docentes do curso. O Evandro Pastorini (UC13) termina em 11 jan 2027, imediatamente antes do desenvolvimento. Neste PI, o papel dele é prestar consultoria aos alunos.
