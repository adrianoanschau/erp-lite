# 04 · Arquitetura

## Decisão já tomada

- O cliente é um front React em TypeScript (Vite e Tailwind 4) empacotado em Electron, para distribuir como app desktop, e também uma PWA, que é a versão mobile.
- O backend é um conjunto de microsserviços integrados pelo contrato que o Adriano publica. O cliente entra por um API Gateway. A sessão é JWT. Em 09/12/2026 os cinco serviços dos alunos fecharam em Java 21, Spring Boot 4.2.0 e Maven (padrão do roteiro de 09/12). O `api-gateway` é Node · Fastify · TypeScript, com o Adriano.
- Módulos do ERP: autenticação, cadastros (clientes, produtos e fornecedores), estoque, vendas e financeiro.
- O Adriano define o contrato da API. A versão 1 fica pronta antes de 08/12/2026 e é apresentada nessa abertura, como HTML estático com exemplos. Cada serviço gera a documentação das próprias rotas no estilo OpenAPI. O frontend chama uma API estática em JSON enquanto o serviço daquele módulo não existe. Cada serviço sobe primeiro com dados falsos.
- Quando uma lacuna impedir o fluxo principal, o Adriano pode desenvolver o trecho que falta, com registro no cartão.
- Um único PostgreSQL, no Supabase (plano gratuito, um projeto), com um schema por serviço. Nenhum aluno ocupa a cadeira de banco. O diagrama desta estrutura é a orientação. Cada serviço cria as tabelas do próprio schema pelo ORM.

O código fica num monorepo, com pnpm. Em 04/12/2026 o laboratório confirmou o pnpm. O repositório é [erp-lite](https://github.com/adrianoanschau/erp-lite). Os microsserviços e o gateway sobem no Render, cada um num projeto. O banco continua no Supabase.

Stack dos serviços (fechada em 09/12/2026, alinhada ao roteiro `docs/roteiros/roteiro-aula-09-12.md`):

| Serviço | Pessoa | Stack |
|---|---|---|
| `identity-service` | Arthur | Java 21 · Spring Boot 4.2.0 · Maven · springdoc |
| `registry-service` | Ana Carolina | Java 21 · Spring Boot 4.2.0 · Maven · springdoc |
| `inventory-service` | Rodrigo | Java 21 · Spring Boot 4.2.0 · Maven · springdoc |
| `sales-service` | Luisa | Java 21 · Spring Boot 4.2.0 · Maven · springdoc |
| `finance-service` | Levi | Java 21 · Spring Boot 4.2.0 · Maven · springdoc |
| `api-gateway` | Adriano | Node · Fastify · TypeScript |

Dependências iniciais do Spring (noite 2): **Spring Web** e **Validation**, mais springdoc OpenAPI. JPA e PostgreSQL Driver entram depois, com o banco.

## Diagrama

O cliente React é único. Electron e PWA são duas formas de distribuir o mesmo app. Os serviços se integram pelo contrato, não pela linguagem em que foram escritos.

```mermaid
flowchart LR
  subgraph dist [Distribuicao]
    ElectronApp[App desktop Electron]
    PwaApp[PWA mobile]
  end

  subgraph client [erp-client]
    WebApp[React Vite Tailwind]
  end

  subgraph backend [Microsservicos]
    Gateway[api-gateway]
    Identity[identity-service]
    Registry[registry-service]
    Inventory[inventory-service]
    Sales[sales-service]
    Finance[finance-service]
  end

  Contract[contrato HTML]
  Mock[API estatica JSON]

  ElectronApp --> WebApp
  PwaApp --> WebApp
  WebApp --> Mock
  WebApp --> Gateway
  Gateway --> Identity
  Gateway --> Registry
  Gateway --> Inventory
  Gateway --> Sales
  Gateway --> Finance
  WebApp -.-> Contract
  Gateway -.-> Contract
  Identity -.-> Contract
  Registry -.-> Contract
  Inventory -.-> Contract
  Sales -.-> Contract
  Finance -.-> Contract
```

Enquanto o serviço de um módulo não existe, o `erp-client` chama a API estática em JSON, com os mesmos caminhos do gateway. Quando o serviço está no ar, o cliente chama só o `api-gateway`. O gateway valida o JWT e encaminha aos serviços pelas rotas do contrato. Em 04/12/2026 ficou definido que o Adriano desenvolve o `api-gateway`. Nenhum aluno ocupa essa pasta.

## Módulos e serviços

Identificadores em inglês. A responsabilidade de negócio permanece descrita em pt-BR.

| Serviço | Módulo | Responsabilidade | Recursos principais |
|---|---|---|---|
| `identity-service` | Autenticação | Setup zero do usuário número 1, convite sem senha, definição de senha no primeiro acesso, login, emissão e validação de credencial, encerramento de sessão. | `/auth/invitations`, `/auth/invitations/{token}`, `/auth/login`, `/auth/logout`, `/auth/me` |
| `registry-service` | Cadastros | Clientes, produtos e fornecedores. | `/customers`, `/products`, `/suppliers` |
| `inventory-service` | Estoque | Saldo por produto, entrada, saída e recusa de movimento sem saldo. | `/stocks`, `/stock-movements` |
| `sales-service` | Vendas | Pedido com itens, totalização, confirmação. Ao confirmar, solicita baixa no estoque e lança conta a receber. | `/orders` |
| `finance-service` | Financeiro | Contas a receber derivadas da venda, consulta por situação, baixa de pagamento. | `/receivables` |
| `api-gateway` | Entrada única | Validação do JWT, roteamento e, se útil, CORS e logs. | prefixos `/auth`, `/customers`, `/products`, `/suppliers`, `/stocks`, `/orders`, `/receivables` |
| `erp-client` | Cliente | Interface única em React, empacotada em Electron e publicada como PWA. | telas de login, cadastros, estoque, vendas e financeiro |

Serviços conversam entre si apenas por contratos explícitos (por exemplo, `sales-service` chama a operação de baixa de `inventory-service` e a de lançamento de `finance-service`). Evite compartilhar banco como forma de integração entre módulos. Essa regra vale mesmo que, por limitação de tempo ou de pessoas, dois módulos compartilhem temporariamente o mesmo processo: o contrato continua sendo a fronteira.

O número de processos pode ser ajustado quando o tamanho da turma for conhecido. O desenho-alvo permanece o da tabela. Não reduza o desenho em silêncio: registre a adequação em `decisoes-em-aberto.md`.

## Contrato de API

O contrato é o artefato mais importante da problematização. Quem o define é o Adriano, gerente de projetos. A turma implementa cliente e serviços contra o arquivo publicado por ele.

Decisão de 04/12/2026, no lugar do `openapi.yaml` único:

- O contrato entregue à turma é um HTML estático, com exemplos, em `contracts/api.html`. Ele descreve rotas, verbos, corpos, códigos de resposta, erros e o JWT em `Authorization: Bearer`.
- A versão 1 fica pronta antes de 08/12/2026 e é apresentada nessa abertura. O marco M1 é essa mesma noite: o board, já configurado, é organizado com a turma em cima do contrato publicado.
- A API estática em JSON fica em `contracts/mock/`, pronta junto com o HTML. Os exemplos e os arquivos dessa API usam os mesmos caminhos. O frontend chama essa API enquanto o serviço daquele módulo não existe.
- Cada serviço gera a documentação das próprias rotas no estilo OpenAPI. Essa documentação mostra o que o serviço expõe. Se divergir do HTML, vale o HTML, até o Adriano publicar versão nova.
- Mudanças posteriores entram como versão nova ou como extensão compatível, publicadas por ele, nunca como alteração silenciosa de rota ou de esquema já usados.
- Cada serviço nasce com um stub: responde o contrato com dados falsos (memória ou fixtures). A persistência real entra depois, sem mudar a interface.
- Cada serviço, inclusive o `api-gateway`, mantém testes unitários com boa cobertura das próprias regras. A ferramenta é a da linguagem daquele serviço. Quem escreve é quem desenvolve o serviço. O QA continua no fluxo, pelo plano de teste.
- O cliente e os testers programam contra o contrato, não contra a implementação interna de um serviço.

Histórico: até 03/12/2026 a fonte da verdade prevista era um único `openapi.yaml`.

Sugestão de responsabilidades no contrato (nomes em inglês):

- `Customer`, `Product`, `Supplier`: identificação, nome, documento, contato, situação (`active` ou `inactive`).
- `Stock`: `productId` e `quantity`.
- `StockMovement`: tipo (`in` ou `out`), `productId`, `quantity`, origem (`manual`, `sale`, `purchase`).
- `Order` e `OrderItem`: cliente, itens, quantidades, preços, total, situação (`draft` ou `confirmed`).
- `Receivable`: referência à venda, valor, vencimento ou data de emissão, situação (`open` ou `paid`).
- `Auth`: `accessToken` em JWT, enviado em `Authorization: Bearer`, e recurso `/auth/me`. Decisão de 03/12/2026. Convite e primeiro acesso, no mesmo dia: o setup zero envia ao usuário número 1 o mesmo link com token. `POST /auth/invitations` (autenticado) cria o usuário sem senha e devolve o link. `GET /auth/invitations/{token}` diz se o token ainda serve. `POST /auth/invitations/{token}` recebe a senha escolhida pela pessoa.

## Autenticação

Decisão de 03/12/2026, convite:

1. Não há cadastro público. Cliente, produto e fornecedor não usam este convite: quem já entrou no ERP os cadastra.
2. O usuário número 1 nasce no setup zero do `identity-service`, quando ainda não existe nenhum usuário. `POST /auth/setup` exige `X-Setup-Key`, lê nome e e-mail da configuração, cria a conta sem senha e devolve o link com token. Nesta etapa não envia e-mail; a integração com Resend, de `noreply@mail.aanschau.tech`, fica adiada. Não há usuário de demonstração com senha pronta. O Brevo substitui o Resend se o envio passar de 100 e-mails num dia.
3. Qualquer pessoa autenticada convida a próxima, com nome e e-mail. O convite não pede nem grava senha.
4. Nos convites seguintes, a resposta traz o link com token e quem convidou entrega esse link. O e-mail automático fica só no setup zero.
5. No primeiro acesso, a pessoa abre o link e cria a própria senha. O token vale até esse uso e deixa de servir depois.
6. Sem senha definida, o login desse usuário é recusado. Os acessos seguintes usam e-mail e a senha que ela criou.

Fluxo recomendado da sessão, depois que a senha existe:

1. O usuário autentica em `identity-service`.
2. O cliente guarda a credencial de forma adequada a cada distribuição (app desktop e PWA).
3. Chamadas autenticadas enviam o JWT em `Authorization: Bearer`.
4. O gateway rejeita pedidos sem JWT válido nas rotas protegidas.
5. O cliente encaminha para a tela de login quando a credencial é inválida ou expira.

As entradas públicas do cliente são a tela de login e a tela de primeiro acesso aberta com um token válido. O restante do app exige sessão.

Perfis de autorização (administrador, vendas, estoque, financeiro) são desejáveis, mas não bloqueiam o "pronto" do fluxo principal. Se entrarem, precisam aparecer no contrato e nas rotas.

A PWA, em ambiente publicado, exige HTTPS. `localhost` atende no desenvolvimento.

## Electron e PWA

O `erp-client` é um único projeto React (Vite e Tailwind 4), com duas saídas de build:

- PWA: service worker, `manifest.webmanifest`, página instalável, layout utilizável em tela de celular. Publicação alinhada à prática da UC15 (Netlify), se essa via for mantida.
- Electron: o mesmo build web empacotado como aplicativo desktop, com instalador para o sistema usado na demonstração (por exemplo, Windows). Entra em 15/01/2027 como primeiro pacote de desenvolvimento e em 20/01/2027 como instalador. A cadeira de casca do cliente acumula esse empacotamento e a publicação da PWA. O build empacotado não usa a API estática do Vite: aponta para o gateway, que precisa ter endereço antes de 15/01.

Evite dois fronts paralelos. Telas, estados e chamadas de API ficam no React. O que muda entre as saídas é o empacotamento, o manifesto, o ícone e, se necessário, uma pequena camada nativa do Electron (janela, menu, atalhos).

## Repositórios

Decisão de 03/12/2026: um monorepo. As pastas de partida são `apps/erp-client`, `services/api-gateway`, `services/identity-service`, `services/registry-service`, `services/inventory-service`, `services/sales-service` e `services/finance-service`. Em 04/12/2026 o contrato passou a `contracts/api.html`, com a API estática em `contracts/mock/`.

O gerenciador é o pnpm. Em 04/12/2026 o laboratório confirmou que o pnpm pode ser usado. O repositório público do produto é `https://github.com/adrianoanschau/erp-lite`. O Adriano cria o repositório e adiciona os alunos como colaboradores. Histórico: até esta data havia a saída de usar npm se o laboratório não instalasse o pnpm.

Ajuste em 04/12/2026: antes de 09/12/2026 o monorepo já está iniciado. A arquitetura está no lugar e as aplicações estão prontas para começar. O `erp-client` já tem a etapa inicial feita e o apontamento para a API estática configurado. Em 09/12 a turma começa pelas telas. Ajuste em 08/12/2026: no frontend, cada pessoa começa a primeira tela da sua cadeira contra a API estática: casca (login, primeiro acesso, Início e menu com as rotas dos módulos vazias), cadastros (listas de clientes e de produtos), estoque e financeiro (saldo de estoque e lista de contas a receber) e pedido (lista de pedidos). Quem cuida da casca abre cedo um PR só com o layout e as rotas; as outras telas são montadas como páginas próprias e entram na rota quando esse PR for mesclado (ver `03-cronograma.md`, noite 2). Os serviços nascem como projeto pronto para receber código. A resposta com dados falsos continua sendo trabalho da turma.

Histórico: a outra opção era um repositório por serviço, mais cliente e contrato. Foi superada neste dia.

Convenções:

- `develop` é a branch padrão desde 04/12/2026. A feature nasce dela e o pull request volta para ela. O ruleset `protect develop` está ativo desde 08/12/2026, com a mesma proteção da `main`;
- `main` protegida pelo ruleset `protect main` desde 04/12/2026. A release é o pull request de `develop` para `main`: aprovação do Adriano e mais uma, pelo `.github/CODEOWNERS`. O admin contorna a regra. Quem tem escrita, não (ver `08-processo-de-trabalho.md`);
- trabalho em branch (`feature/...`, `fix/...`);
- entrada de código só por pull request com revisão (ver `08-processo-de-trabalho.md`);
- identificadores em inglês.

## Dados falsos e persistência

Ordem recomendada:

1. Contrato.
2. Serviço com dados falsos, honrando o contrato.
3. Cliente consumindo o contrato.
4. Persistência real, trocando o adaptador interno, sem quebrar o contrato. A estrutura do banco já está definida. Cada serviço cria as próprias tabelas pelo ORM.
5. Integração entre serviços no fluxo de confirmação da venda.

Decisão de 03/12/2026: um único banco e vários schemas. O banco é um PostgreSQL no Supabase, plano gratuito, um projeto. Os schemas do ERP ficam fora da Data API do Supabase. O `erp-client` conversa só com a API dos serviços. A conexão do ORM fica no serviço, em variável de ambiente.

Um banco só, com o schema separado, deixa uma migração futura para vários bancos na troca da conexão daquele serviço. O contrato e o schema já são a fronteira.

A autenticação do ERP continua no `identity-service`. Identificadores que cruzam serviços (`productId`, `customerId`, `orderId`) não viram chave estrangeira entre schemas.

## Diagrama da estrutura

Orientação para os ORMs. Cada serviço cria só as tabelas do próprio schema. Campos e situações vêm do contrato.

```mermaid
erDiagram
  users {
    string id PK
    string name
    string email
    string password_hash
  }

  customers {
    string id PK
    string name
    string email
    string document
    string phone
    string status
  }
  products {
    string id PK
    string name
    string sku
    number price
    string status
  }
  suppliers {
    string id PK
    string name
    string email
    string phone
    string status
  }

  stocks {
    string product_id PK
    number quantity
  }
  stock_movements {
    string id PK
    string product_id
    string type
    number quantity
    string origin
  }

  orders {
    string id PK
    string customer_id
    number total
    string status
  }
  order_items {
    string id PK
    string order_id FK
    string product_id
    number quantity
    number price
  }

  receivables {
    string id PK
    string order_id
    number amount
    string due_date
    string status
  }

  orders ||--|{ order_items : contem
  stocks ||--o{ stock_movements : registra
```

| Schema | Tabelas | Serviço que cria pelo ORM |
|---|---|---|
| `identity` | `users` | `identity-service` |
| `registry` | `customers`, `products`, `suppliers` | `registry-service` |
| `inventory` | `stocks`, `stock_movements` | `inventory-service` |
| `sales` | `orders`, `order_items` | `sales-service` |
| `finance` | `receivables` | `finance-service` |

Situações: `active` ou `inactive` em clientes, produtos e fornecedores. `in` ou `out` no movimento, com origem `manual`, `sale` ou `purchase`. Pedido em `draft` ou `confirmed`. Conta a receber em `open` ou `paid`.

Em `users`, `password_hash` fica vazio até o primeiro acesso. O token do convite não é senha e não é gravado nesse campo. O `identity-service` guarda o token até ele ser usado.

Dentro do schema, `order_items.order_id` referencia `orders.id`, e o movimento registra o saldo do mesmo `product_id`. Entre schemas não há chave estrangeira. `stocks.product_id` e `order_items.product_id` apontam para o produto pelo contrato. `orders.customer_id` aponta para o cliente. `receivables.order_id` aponta para o pedido.

## Hospedagem

Decisão de 03/12/2026:

- Cliente PWA: Netlify, a via já praticada na UC15.
- App desktop: arquivo de instalador, distribuído no ambiente combinado para a síntese (não depende de loja de aplicativos).
- Banco: PostgreSQL no Supabase, como no item 5 de `decisoes-em-aberto.md`.
- Microsserviços e o `api-gateway`: Render, cada um num projeto separado. A PWA publicada fala com o gateway em HTTPS.

O ambiente mínimo aceitável no marco M5 é aquele que permite demonstrar o fluxo completo na sala, no desktop e no celular, de forma reproduzível.
