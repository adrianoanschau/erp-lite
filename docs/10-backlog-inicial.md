# 10 · Backlog inicial

Histórias da fase 2, no recorte do "pronto" definido em `01-visao-do-projeto.md`. Identificadores e recursos de API em inglês. Critérios de aceite em checklist, prontos para colar no Trello.

Prioridade sugerida na problematização: contrato publicado pelo gerente de projetos, stubs, autenticação, cadastros, estoque, vendas, financeiro, polimento do cliente, QA formal, distribuição e documentação.

Dados falsos vêm primeiro. A persistência real substitui o adaptador interno sem mudar o contrato e sem reescrever a história, salvo quando um critério de aceite de dados (unicidade, saldo) só puder ser demonstrado com banco.

## Épico `contract` · Contrato de API

### C1 · Publicar o contrato v1

O gerente de projetos publica `contracts/api.html`, com exemplos, e a API estática em `contracts/mock/`, para que cliente e serviços programem contra o mesmo contrato.

Critérios de aceite:

- [x] O HTML descreve as operações de `auth`, `customers`, `products`, `suppliers`, `stocks`, `stock-movements`, `orders` e `receivables`, com exemplo de pedido e de resposta.
- [x] A API estática responde esses mesmos caminhos com JSON.
- [x] Esquemas de request, response e erro estão definidos.
- [x] O esquema de autenticação das rotas protegidas está documentado.
- [x] Os dois arquivos estão no repositório combinado e são a referência citada nos cartões.

### C2 · Subir cada serviço com dados falsos

Como dev de microsserviço, quero que o serviço responda ao contrato com fixtures, para o cliente e o QA não esperarem o banco.

Desde 09/12/2026 a C2 no board é **uma issue por serviço** (Backlog até o M2). O trabalho de **gerar o Spring Boot e as primeiras rotas** entra em cards `IMPL-*` (Pronto para começar na noite 2):

| Serviço | C2 (história · M2) | IMPL (tarefa de hoje) |
|---|---|---|
| `identity-service` | [#78](https://github.com/adrianoanschau/erp-lite/issues/78) | [#86](https://github.com/adrianoanschau/erp-lite/issues/86) |
| `registry-service` | [#79](https://github.com/adrianoanschau/erp-lite/issues/79) | [#87](https://github.com/adrianoanschau/erp-lite/issues/87) |
| `inventory-service` | [#80](https://github.com/adrianoanschau/erp-lite/issues/80) | [#88](https://github.com/adrianoanschau/erp-lite/issues/88) |
| `sales-service` | [#81](https://github.com/adrianoanschau/erp-lite/issues/81) | [#89](https://github.com/adrianoanschau/erp-lite/issues/89) |
| `finance-service` | [#82](https://github.com/adrianoanschau/erp-lite/issues/82) | [#90](https://github.com/adrianoanschau/erp-lite/issues/90) |
| `api-gateway` | [#83](https://github.com/adrianoanschau/erp-lite/issues/83) | (Adriano · quando for o stub do gateway) |

Critérios de aceite (por serviço, na C2):

- [ ] O serviço sobe com instrução curta de execução.
- [ ] As rotas da v1 daquele módulo respondem no formato do contrato (incluindo erros comuns: 400, 401, 404).
- [ ] Os dados iniciais são previsíveis (fixtures documentadas).
- [ ] Trocar o adaptador de persistência depois não exige mudar a rota nem o esquema.
- [ ] O serviço tem testes unitários das próprias regras, inclusive os erros do contrato. A suíte roda com o serviço.

### C3 · Versionar mudanças do contrato

O gerente de projetos versiona o contrato. Quem propõe mudança registra o impacto, para ninguém quebrar o cliente em silêncio.

Critérios de aceite (atendidos em 09/12/2026 em `contracts/CHANGELOG.md` e `contracts/README.md`, issue [#36](https://github.com/adrianoanschau/erp-lite/issues/36)):

- [x] Há um changelog curto no repositório do contrato.
- [x] Mudança incompatível só entra quando o gerente de projetos publica versão nova. Depois do M5, o escopo permanece congelado.
- [x] Proposta de mudança cita o impacto no cliente e nos serviços. O arquivo só muda na versão publicada pelo gerente de projetos.

## Épico `auth` · Autenticação

### A1 · Autenticar usuário

Como usuário, quero entrar com credencial válida, para acessar o ERP Lite.

Critérios de aceite:

- [ ] Uma operação `POST /auth/login` aceita credencial válida e recusa credencial inválida, no formato do contrato.
- [ ] A resposta de sucesso entrega o que o cliente precisa para as próximas chamadas (por exemplo, `accessToken`).
- [ ] O cliente guarda a sessão e a envia nas rotas protegidas.
- [ ] O login do usuário número 1 só funciona depois que ele cria a senha pelo link do e-mail do setup zero.

### A2 · Consultar a sessão e encerrar

Como usuário autenticado, quero ver quem sou e sair, para não deixar a sessão aberta.

Critérios de aceite:

- [ ] `GET /auth/me` devolve o usuário autenticado e responde 401 sem credencial válida.
- [ ] `POST /auth/logout` (ou o equivalente do contrato) invalida ou encerra a sessão no cliente.
- [ ] Depois de sair, as rotas protegidas do cliente voltam à tela de login.

### A3 · Proteger as rotas do cliente e dos serviços

Como usuário não autenticado, não devo acessar cadastros, estoque, vendas ou financeiro.

Critérios de aceite:

- [ ] Rotas protegidas dos serviços respondem 401 sem credencial válida.
- [ ] O cliente redireciona para o login quando a sessão é ausente ou inválida.
- [ ] As únicas entradas públicas do app são a tela de login e a tela de primeiro acesso aberta com um token válido.

### A0 · Setup zero do usuário número 1

Como responsável pelo ambiente, quero que o primeiro usuário seja criado sem senha e receba o link por e-mail, para ninguém gravar uma senha inicial.

Critérios de aceite:

- [ ] Com nenhum usuário no `identity-service`, o setup cria o usuário número 1 a partir do nome e do e-mail da configuração, sem senha.
- [ ] O setup envia um e-mail com o link e o token para esse endereço, pelo Resend, de `noreply@mail.aanschau.tech`.
- [ ] Se já existe usuário, o setup não cria outra conta e não envia outro e-mail.
- [ ] A senha é gravada só pelo fluxo de primeiro acesso (A5).

### A4 · Convidar usuário

Como pessoa autenticada, quero convidar alguém sem definir a senha dela, para que só ela escolha a própria senha.

Critérios de aceite:

- [ ] `POST /auth/invitations`, com sessão válida, cria o usuário com nome e e-mail e sem senha.
- [ ] A resposta traz um link com token. O serviço não envia e-mail.
- [ ] Sem sessão, a operação responde 401.
- [ ] O login desse usuário é recusado enquanto a senha não existir.

### A5 · Criar a senha no primeiro acesso

Como pessoa convidada, quero abrir o link e criar minha senha, para entrar no ERP depois disso.

Critérios de aceite:

- [ ] `GET /auth/invitations/{token}` informa se o token ainda serve.
- [ ] `POST /auth/invitations/{token}` grava a senha escolhida quando o token serve.
- [ ] Depois do uso, o mesmo token deixa de servir.
- [ ] Com a senha gravada, `POST /auth/login` aceita o e-mail e essa senha.

## Épico `registry` · Cadastros

### R1 · Gerenciar clientes

Como usuário autenticado, quero cadastrar, listar, editar e inativar clientes, para usá-los na venda.

Critérios de aceite:

- [ ] Operações de criação, listagem, detalhe e edição em `/customers` honram o contrato.
- [ ] Campos obrigatórios e documento (CPF ou CNPJ, no recorte combinado) são validados.
- [ ] Documento duplicado é recusado com erro previsível.
- [ ] O cliente oferece as telas correspondentes, inclusive estados vazio, carregando e erro.
- [ ] Cliente inativo não pode ser escolhido em uma venda nova.

### R2 · Gerenciar produtos

Como usuário autenticado, quero manter o catálogo de produtos, para vender e controlar estoque.

Critérios de aceite:

- [ ] Operações em `/products` cobrem criação, listagem, detalhe e edição.
- [ ] Há identificador interno, nome, preço e situação (`active` ou `inactive`).
- [ ] Produto inativo não entra em pedido novo.
- [ ] As telas no cliente cobrem o fluxo e os estados de interface.

### R3 · Gerenciar fornecedores

Como usuário autenticado, quero manter fornecedores, para registrar origem de entradas de estoque.

Critérios de aceite:

- [ ] Operações em `/suppliers` cobrem criação, listagem, detalhe e edição.
- [ ] Documento duplicado é recusado.
- [ ] O cliente oferece as telas correspondentes.
- [ ] Uma entrada de estoque pode referenciar um fornecedor, se essa ligação tiver entrado no contrato.

## Épico `inventory` · Estoque

### I1 · Consultar saldo

Como usuário autenticado, quero ver o saldo de cada produto, para saber o que posso vender.

Critérios de aceite:

- [ ] `GET /stocks` (ou equivalente) devolve `productId` e `quantity`.
- [ ] O cliente lista produtos com saldo visível.
- [ ] Saldo inicial das fixtures é documentado (inclusive zero).

### I2 · Registrar entrada

Como usuário autenticado, quero dar entrada no estoque, para aumentar o saldo.

Critérios de aceite:

- [ ] Uma movimentação `in` atualiza o saldo de imediato.
- [ ] Quantidade deve ser positiva; valor inválido é recusado.
- [ ] A origem pode ser `manual` ou `purchase`, conforme o contrato.
- [ ] A tela no cliente permite a entrada e mostra o saldo resultante.

### I3 · Recusar saída sem saldo

Como o sistema, devo recusar saída que deixe o saldo negativo, para não vender o que não existe.

Critérios de aceite:

- [ ] Movimentação `out` com quantidade maior que o saldo responde erro previsível, sem alterar o saldo.
- [ ] A confirmação de venda usa a mesma regra (ver S3).
- [ ] O cliente exibe a recusa de forma compreensível.

## Épico `sales` · Vendas

### S1 · Montar um pedido

Como usuário autenticado, quero montar um pedido com cliente e itens, para calcular o total antes de confirmar.

Critérios de aceite:

- [ ] `POST /orders` (rascunho) aceita `customerId` e itens com `productId`, quantidade e preço.
- [ ] O total é calculado no serviço (não apenas no cliente) e devolvido no contrato.
- [ ] Cliente ou produto inativo é recusado.
- [ ] O cliente permite incluir, alterar e remover itens do rascunho.

### S2 · Confirmar o pedido

Como usuário autenticado, quero confirmar o pedido, para fechar a venda.

Critérios de aceite:

- [ ] A confirmação só ocorre com pelo menos um item e cliente válido.
- [ ] Pedido confirmado muda para `confirmed` e deixa de ser editável.
- [ ] A operação é idempotente ou recusa reconirmação, conforme o contrato.

### S3 · Baixar estoque e lançar o financeiro na confirmação

Como o sistema, ao confirmar uma venda, devo baixar o estoque e gerar uma conta a receber, para manter o fluxo integrado.

Critérios de aceite:

- [ ] A confirmação solicita a saída de estoque de cada item. Se qualquer item não tiver saldo, a venda não confirma e nenhum item é baixado.
- [ ] A confirmação cria um `receivable` com o valor total, situação `open` e referência ao pedido.
- [ ] Uma consulta posterior a estoque e financeiro reflete a venda.
- [ ] O cliente mostra o resultado (sucesso ou recusa) depois da confirmação.

## Épico `finance` · Financeiro

### F1 · Listar contas a receber

Como usuário autenticado, quero listar contas a receber por situação, para saber o que está em aberto.

Critérios de aceite:

- [ ] `GET /receivables` permite filtrar por `open` e `paid`.
- [ ] Cada item mostra referência à venda, valor e situação.
- [ ] O cliente lista e filtra as contas.

### F2 · Registrar pagamento

Como usuário autenticado, quero marcar uma conta como paga.

Critérios de aceite:

- [ ] A operação de pagamento muda a situação para `paid` e recusa pagar de novo o que já está `paid`.
- [ ] O cliente permite a ação e atualiza a lista.
- [ ] O valor pago corresponde ao valor da conta no recorte (sem pagamento parcial, salvo se o contrato o incluir depois do fluxo principal).

## Épico `client` · Cliente React, Electron e PWA

### U1 · Navegação e casca do app

Como usuário, quero um app com navegação clara entre login, cadastros, estoque, vendas e financeiro, no desktop e no celular.

Critérios de aceite:

- [ ] O `erp-client` (React, Vite, Tailwind) tem a navegação do recorte.
- [ ] Layout utilizável em largura de desktop e em largura de celular.
- [ ] Estados de carregamento, vazio e erro existem nas listagens principais.
- [ ] As telas seguem o protótipo navegável do recorte no FigCraft (`erp-design-system.figcraft`), com desvios justificados.

### U2 · Publicar a PWA

Como usuário no celular, quero instalar o ERP Lite e usá-lo como PWA.

Critérios de aceite:

- [ ] Há `manifest.webmanifest` e service worker.
- [ ] O app é instalável no navegador usado na demonstração.
- [ ] O fluxo principal pode ser percorrido em tela de celular (com os serviços acessíveis no ambiente de demonstração).
- [ ] Ambiente publicado usa HTTPS.

### U3 · Empacotar o Electron com instalador

Como usuário no computador, quero instalar o ERP Lite como aplicativo desktop.

Critérios de aceite:

- [ ] O mesmo cliente React roda dentro do Electron.
- [ ] Há instalador para o sistema usado na demonstração.
- [ ] A instalação nova permite login e o fluxo principal, apontando para o ambiente combinado.
- [ ] O passo a passo de geração do instalador está documentado.

## Épico `qa` · Qualidade

### Q1 · Plano de teste do fluxo principal

Como QA, quero um plano objetivo do fluxo principal, para testar sempre o mesmo recorte.

Critérios de aceite:

- [ ] O plano cobre login, cadastros, entrada de estoque, venda com saldo, venda sem saldo, lançamento financeiro e pagamento.
- [ ] Cada caso tem passo, esperado e ambiente (desktop, PWA ou API).
- [ ] O plano está no repositório ou anexado ao Trello, visível no M4.

### Q2 · Executar o plano nos marcos

Como QA, quero registrar o resultado da execução, para o marco não ser só uma demonstração informal.

Critérios de aceite:

- [ ] M3, M4 e M5 têm registro de execução (passou, falhou, bloqueado) com data.
- [ ] Defeitos viram cartões `bug` com passo, esperado e obtido.
- [ ] Reexecução depois da correção fica registrada.

## Épico `release` e `docs`

### D1 · Ambiente de demonstração

Como time de distribuição, queremos um ambiente reproduzível na sala 206, para a síntese não depender de uma máquina só.

Critérios de aceite:

- [ ] Instruções de subida dos serviços, do cliente, da PWA e do instalador estão no `README` do produto.
- [ ] Variáveis de ambiente necessárias estão em `.env.example`, sem segredos.
- [ ] O professor consegue seguir o passo a passo e chegar à tela de login.

### D2 · Pacote de evidências da síntese

Como time, queremos um pacote único para a apresentação de 29 jan 2027.

Critérios de aceite:

- [ ] Links dos repositórios, do Trello, do protótipo no FigCraft e do contrato.
- [ ] Endereço da PWA e arquivo do instalador (ou link de download combinado).
- [ ] Roteiro da demonstração do fluxo principal.
- [ ] Registro do que ficou fora de escopo.

## Épico `tecnico` · Lacunas do repositório (levantadas em 08/12/2026)

Tarefas técnicas do monorepo [erp-lite](https://github.com/adrianoanschau/erp-lite), apontadas na revisão de 08/12/2026. Não ampliam o escopo do produto: alinham o repositório ao contrato, ao design system e ao processo já decididos.

### T1 · Exigir token na API estática

O contrato diz que as rotas protegidas pedem `Authorization: Bearer` e respondem 401 sem token válido. Hoje `contracts/mock/handler.mjs` responde 200 em `/auth/me`, `/customers` e nas demais rotas sem conferir o token.

Critérios de aceite:

- [ ] Sem `Authorization: Bearer` válido, as rotas protegidas da API estática respondem 401 no formato de erro do contrato.
- [ ] O login e a consulta e o uso do link de primeiro acesso continuam públicos. `POST /auth/invitations` continua exigindo sessão, como no contrato.
- [ ] A mudança não altera rota nem esquema.

### T2 · Corrigir a criação de pedido na API estática

`POST /orders` cai na validação genérica dos cadastros e responde 400 "Informe o nome.". O contrato define o pedido com `customerId` e `items`.

Critérios de aceite:

- [ ] `POST /orders` valida `customerId` e `items`, cria um rascunho e responde no formato do pedido.
- [ ] Erro de validação aponta o campo do pedido, não `name`.

### T3 · Incluir os serviços no workspace do pnpm

`pnpm-workspace.yaml` lista só `apps/*`. Os seis serviços em `services/` ainda são pastas só com README e ficam fora do workspace.

Critérios de aceite:

- [ ] `pnpm-workspace.yaml` inclui `services/*`, ou registra por que um serviço de outra linguagem fica fora.
- [ ] `pnpm install` na raiz reconhece os serviços que usam Node.

### T4 · Completar a casca do cliente

O cliente tem a navegação do desktop e as abas do celular, mas ainda não segue o design system em três pontos: no celular, a barra superior não tem o botão de pessoa que abre Conta (tema, Convidar e Sair); o alternador de tema não existe na tela; não há componentes base em `src/components/ui/`.

Critérios de aceite:

- [ ] No celular, Conta abre pelo botão de pessoa à direita da barra superior, como em `12-design-system.md`.
- [ ] O alternador de tema existe no menu Conta, nos dois shells.
- [ ] Os componentes base da seção 5.1 de `12-design-system.md` ficam em `src/components/ui/`.

### T5 · Configurar Electron e PWA

O `erp-client` ainda não tem Electron, `manifest.webmanifest` nem service worker.

Critérios de aceite:

- [ ] Primeiro pacote Electron de desenvolvimento em 15/01/2027 e instalador em 20/01/2027, como em `04-arquitetura.md`.
- [ ] PWA instalável, com manifesto e service worker, utilizável em tela de celular.
- [ ] O build empacotado aponta para o gateway, não para a API estática do Vite.

### T6 · Levar os documentos de planejamento para o repositório

Fechada em 08/12/2026. Os documentos numerados, o `README.md` e o `decisoes-em-aberto.md` ficam em `docs/`. O `AGENTS.md` fica na raiz. O `README.md` do repositório aponta para `docs/`.

Critérios de aceite:

- [x] Os documentos numerados, o `README.md` e o `decisoes-em-aberto.md` ficam em `docs/`, e o `AGENTS.md` fica na raiz do repositório.
- [x] O `README.md` do repositório aponta para `docs/`.

### T7 · Ativar o ruleset da `develop`

Fechada em 08/12/2026. Desde 04/12/2026 a `develop` é a branch padrão. O ruleset `protect develop` está ativo em `refs/heads/develop`, com a mesma proteção da `main`.

Critérios de aceite:

- [x] A `develop` tem ruleset com a mesma proteção da `main`: sem commit direto, sem exclusão, sem force push, duas aprovações e revisão de code owner.
- [x] O registro entra no item 4 de `decisoes-em-aberto.md`.

### T8 · Dar acesso de escrita aos alunos no repositório

Em 09/12/2026, além do Adriano (admin), três contas têm escrita: `RodrigoGenevro` (Rodrigo), `giovanaganzerdeleon` (Giovana) e `tusterman11` (Guilherme). Os outros 7 alunos foram convidados e só precisam aceitar o convite.

Critérios de aceite:

- [ ] Os 10 alunos têm acesso de escrita no repositório.
- [ ] Os 7 alunos convidados aceitam o convite e passam a ter escrita: Ana Júlia, Carolini, Bruno, Levi, Ana Carolina, Arthur e Luisa.
