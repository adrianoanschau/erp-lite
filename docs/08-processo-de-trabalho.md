# 08 · Processo de trabalho

## Papéis no fluxo

- O Adriano, como gerente de projetos, prioriza o Trello, define o recorte de cada noite e define o contrato das APIs. Quando uma lacuna impedir o fluxo principal, ele pode desenvolver o trecho que falta, com registro no cartão.
- O tech lead é o Adriano, desde 04/12/2026. Ele facilita a revisão técnica e os bloqueios.
- Cada cargo executa os cartões que assumiu, abre PR quando houver código e anexa evidência.
- O QA executa o teste dos cartões funcionais e dos marcos.

## Fluxo no GitHub

Convenção do monorepo:

1. As branches `main` e `develop` ficam protegidas. Ninguém envia commit direto nelas, salvo o bypass. O ruleset `protect main` está ativo desde 04/12/2026 em `refs/heads/main`. O ruleset `protect develop` está ativo desde 08/12/2026 em `refs/heads/develop`. Os dois bloqueiam exclusão e force push. O papel de admin contorna o ruleset inteiro, no modo sempre. Hoje só o Adriano tem esse papel. Quem tem permissão de escrita continua sujeito à regra.
2. Desde 04/12/2026 a branch padrão é `develop`. A feature sai de uma branch atualizada a partir de `develop`, com nome em inglês: `feature/add-customer`, `fix/stock-negative`, `docs/readme-demo`. O pull request da feature aponta para `develop`. A release é um pull request de `develop` para `main`. O workflow `.github/workflows/release-pull-request.yml` abre essa release quando um push em `develop` deixa a branch à frente da `main`, e também pode ser disparado à mão. Se a release já estiver aberta, ele não abre outra e reescreve a descrição com os commits atuais. Essa reescrita entra por pull request.
3. Commits no padrão Conventional Commits, em inglês, desde 04/12/2026. Tipo e texto ficam em inglês, curtos e no imperativo: `feat: add the customer list`, `fix: reject a sale without stock`. O repositório recusa mensagem fora desse padrão e mensagem com palavra ou acento de português. O nome de uma tela pode aparecer na frase. O código segue Prettier e EditorConfig, também desde 04/12/2026.
4. A entrada em `develop` e em `main` é por pull request. Feature entra em `develop`. Release entra em `main`, saindo de `develop`.
5. O PR descreve o que mudou, o cartão do projeto (issue), como testar e qualquer alteração de contrato. O GitHub carrega o modelo em `.github/PULL_REQUEST_TEMPLATE.md`: preencha resumo, issue, como testar e o checklist (frontend, backend ou QA). No corpo, use `Closes #N` (ou `Fixes #N`) para ligar a issue quando o PR completa o cartão; use `Refs #N` se ainda for parcial. O workflow `.github/workflows/project-pr-to-review.yml` move a issue de "Em andamento" para "Em revisão" no Project quando o PR abre (ou deixa de ser rascunho).
6. O merge em `develop` e em `main` exige a aprovação do Adriano e mais uma, de outra pessoa com permissão de escrita. O arquivo `.github/CODEOWNERS` lista `@adrianoanschau` como dono de todos os caminhos. A revisão de code owner exige a aprovação dele. A contagem de duas aprovações exige a segunda. O autor do PR não aprova o próprio PR. Um commit novo no PR derruba as aprovações já dadas. O admin pode contornar ao fazer o merge, então um PR aberto pelo Adriano entra pelo bypass. Não há checagem de CI obrigatória. Merge, squash e rebase estão liberados.
7. O merge só acontece se o aceite do cartão estiver atendido ou se o que falta estiver explícito (nesse caso o cartão não vai para "Concluído").
8. Netlify (PWA ou preview) segue a prática da UC15: preview no PR, quando o repositório do cliente estiver conectado.

O contrato em `contracts/api.html`, com a API estática em `contracts/mock/`, é definido e versionado pelo Adriano, dentro do monorepo. O histórico das versões e a regra de proposta estão em `contracts/CHANGELOG.md`. Serviço e cliente se alinham a essa versão. Cada serviço gera a documentação das próprias rotas no estilo OpenAPI. Proposta de mudança entra em comentário no cartão ou no PR, cita o impacto no cliente e nos serviços, e só chega ao HTML e ao mock quando o Adriano publica a versão nova (com entrada no changelog). Depois do M5 o escopo do contrato permanece congelado.

## Rituais de cada noite, a partir de 09/12/2026

Cada noite tem 3 h, das 19h às 22h. O kickoff de 08/12/2026 seguiu o roteiro próprio daquela noite. A partir de 09/12/2026 vale este ritmo, porque muitos alunos não chegam às 19h: a daily fica às 20h, quando o time já está reunido.

| Horário | Momento | O que acontece |
|---|---|---|
| 19h00 às 20h00 | Chegada e trabalho no cartão | Cada pessoa pega o seu cartão conforme chega e começa a trabalhar nele. |
| 20h00 às 20h15 | Daily | Cada pessoa diz o que fez, o que vai fazer, o que a bloqueia e quem pode ajudar. O tech lead lembra o objetivo da noite (`03-cronograma.md`), os cartões em "Pronto para começar" e os bloqueios da noite anterior. |
| 20h15 às 20h30 | Intervalo | Pausa. |
| 20h30 às 21h30 | Desenvolvimento | Cada pessoa trabalha nos cartões do seu cargo, com integração contínua entre front, contrato e serviços. Bloqueio visível no Trello (comentário) assim que aparecer, para o time e o tech lead poderem atuar ainda na noite. |
| 21h30 às 22h00 | Revisão da noite | Atualizar colunas. Dizer o que entrou em `develop`, se houve release para `main`, ou o que ficou em PR aberto. Registrar o próximo passo objetivo de cada cartão inacabado. O tech lead anota o estado em relação ao marco mais próximo. |

Na sala, a referência é o tech lead (Adriano). Os consultores, que são os professores do curso, podem ser procurados fora da aula, para dúvidas e sugestões.

### Dar vazão juntos

A entrega é do time: um marco só está pronto quando o produto do time funciona, não quando "o meu cartão" está pronto. Para o trabalho circular:

- Antes de puxar um cartão novo, olhar "Em revisão" e revisar o PR de um colega. PR parado é trabalho parado.
- Ajudar quem travou: sentar ao lado, explicar o contrato, compartilhar um trecho de código. O cartão puxado é o que destrava o time.
- Frontend e backend combinam o contrato (rota e campos) antes de construir.
- O QA testa assim que algo responde, e quem desenvolve corrige primeiro os defeitos apontados.
- Manter o board atualizado e comentar o bloqueio, para os outros verem onde ajudar.
- Dizer na daily o que está te bloqueando e quem você pode ajudar.

Na síntese (27 a 29 jan), a daily e a revisão da noite se voltam para o roteiro da demonstração e para o pacote de evidências.

## Definition of Done do projeto

O projeto, e não só um cartão, só está pronto para 29/01/2027 quando todos os itens abaixo forem verdadeiros. Esta lista coincide com o "pronto" de `01-visao-do-projeto.md`.

- [ ] Contrato em HTML publicado pelo gerente de projetos e respeitado pelos serviços e pelo cliente. A documentação de rotas de cada serviço acompanha esse HTML.
- [ ] Autenticação funcionando, com rotas protegidas.
- [ ] Cadastros de clientes, produtos e fornecedores utilizáveis no cliente.
- [ ] Venda confirmada baixa o estoque e gera conta a receber.
- [ ] Venda sem saldo suficiente é recusada.
- [ ] Conta a receber pode ser consultada e marcada como paga.
- [ ] Cliente React distribuído como app desktop (Electron, com instalador) e como PWA instalável, utilizável no celular.
- [ ] Ambiente de demonstração documentado e reproduzível na sala.
- [ ] Plano de teste do fluxo principal executado, com evidências.
- [ ] Cada serviço, inclusive o `api-gateway`, tem testes unitários com boa cobertura das próprias regras, na ferramenta da linguagem daquele serviço, e a suíte roda com o serviço.
- [ ] Documentação curta de uso e de subida disponível.
- [ ] Histórico de trabalho visível no Trello e no GitHub (PRs com revisão).
- [ ] Síntese preparada: roteiro, demonstração do fluxo e articulação com o tema gerador.

## Entregas parciais

As entregas acompanham os marcos de `03-cronograma.md`. Cada uma tem um parecer curto do QA (ou do professor, se o cargo de QA ainda não estiver ativo no início) e links no Trello.

| Entrega | Marco | O que o professor espera ver |
|---|---|---|
| Organização e contrato | M1 · 08/12/2026 | Contrato v1 já publicado e apresentado nesta noite. Board já configurado e organizado com a turma. Equipes e cargos registrados. Modelo de repositórios já fechado. |
| Esqueletos no ar | M2 · 17/12/2026 | O cliente React já estava no ar antes de 09/12. Os serviços respondem ao contrato com dados falsos. Login encaminhado. |
| Primeiro fluxo ponta a ponta | M3 · 13/01/2027 | Demonstração curta, ainda que incompleta, atravessando cliente e pelo menos dois módulos. |
| Fluxo principal | M4 · 18/01/2027 | Cadastrar, vender, baixar estoque, lançar financeiro, com registro de QA. |
| Distribuição | M5 · 20/01/2027 | Instalador, PWA e serviços no ambiente de demonstração. Escopo congelado. Documentação de uso. |
| Síntese | M6 · 29/01/2027 | Apresentação, pacote de evidências e encerramento. |

Se um marco escorregar, o professor replanja o recorte da noite seguinte no Trello, sem expandir o escopo. O congelamento no M5 protege a síntese.

## Ambiente de trabalho na sala

- Noites na sala 206, 19:00 às 22:00.
- Ferramentas já praticadas: VS Code ou equivalente, GitHub, Netlify, FigCraft (protótipo `erp-design-system.figcraft`), Trello (board `UC17 · ERP · TDS-6570`, já configurado para a abertura de 08/12/2026), e a stack da UC13 para banco e backend.
- Credenciais, URLs e variáveis de ambiente não entram em repositório público. Use arquivo de exemplo (`.env.example`) e um canal combinado pelo professor para segredos.
