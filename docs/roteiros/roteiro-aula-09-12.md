# Roteiro da aula · quarta, 09/12/2026 · Noite 2

**ERP Lite · Senac Software · cliente Rede Pedrini Supermercados & Atacado · UC17 Projeto Integrador · turma TDS-6570**

Hoje o desenvolvimento começa. Na primeira aula não chegamos a clonar o repositório nem a rodar o projeto nos computadores, então a noite começa por essa parte: cada pessoa deixa o ERP Lite rodando no próprio PC. Depois, cada pessoa segue para a demanda da sua cadeira.

- Repositório: [github.com/adrianoanschau/erp-lite](https://github.com/adrianoanschau/erp-lite) (branch padrão `develop`)  
- Projeto: [ERP Lite · TDS-6570](https://github.com/users/adrianoanschau/projects/5)  
- Guias das frentes: [`docs/frentes/13-frentes-do-time.md`](https://github.com/adrianoanschau/erp-lite/blob/develop/docs/frentes/13-frentes-do-time.md)  
- Contrato da API: `contracts/api.html` (abrir no navegador) e a API estática em `contracts/mock/`

## 1\. Ritmo da noite

| Horário | Momento | O que acontece hoje |
| :---- | :---- | :---- |
| 19h00 às 20h00 | Chegada, setup local e issues | Conforme chega, cada pessoa clona o repositório, sobe o projeto no próprio PC e abre a issue da sua cadeira. |
| 20h00 às 20h15 | Daily | Cada pessoa diz se o projeto já roda no PC, o que vai fazer na demanda de hoje, o que a bloqueia e quem pode ajudar. |
| 20h15 às 20h30 | Intervalo | Pausa. |
| 20h30 às 21h30 | Desenvolvimento | Cada pessoa trabalha na demanda da sua cadeira, na própria branch. |
| 21h30 às 22h00 | Revisão da noite | Cada pessoa mostra o que fez. Atualizamos o status das issues no projeto e registramos o próximo passo de cada issue. |

**A entrega é do time.** Antes de puxar uma issue nova, olhe "Em revisão" e revise o PR de um colega. PR parado é trabalho parado. Ajudar quem travou dá vazão ao trabalho do time.

## 2\. Setup local, passo a passo

### Antes de começar

- Git instalado (`git --version` responde).  
- Node.js 20 ou mais novo (`node --version` responde `v20` ou acima).  
- pnpm 9\. Na raiz do repositório, rode `corepack enable`: o `package.json` já fixa `pnpm@9.12.0`. Se o `corepack` não existir no PC, instale com `npm install -g pnpm@9`.  
- Editor de código (VS Code ou equivalente).  
- **Backend:** JDK 21 (`java --version` responde `21`). O Maven não precisa ser instalado, porque o projeto gerado traz o Maven Wrapper (`mvnw`).

### Passo 1 · Clonar

```sh
git clone https://github.com/adrianoanschau/erp-lite.git
cd erp-lite
```

O clone já vem na branch padrão, `develop`.

### Passo 2 · Instalar as dependências

```sh
pnpm install
```

### Passo 3 · Banco e variáveis de ambiente

- **Banco:** hoje não há banco para subir. O cliente usa a API estática (`contracts/mock/`), servida pelo próprio Vite. O PostgreSQL (Supabase) entra depois, quando os serviços trocarem os dados falsos pela persistência real.  
- **Variáveis de ambiente:** nada para configurar. `apps/erp-client/.env.development` já vem no repositório, com `VITE_API_BASE_URL` vazio, e com isso as chamadas ficam na API estática.

### Passo 4 · Rodar

```sh
pnpm dev
```

O terminal mostra `Local: http://localhost:5173/`. Abra esse endereço no navegador.

### Passo 5 · Confirmar que funcionou

- No navegador, `http://localhost:5173` mostra o menu do ERP Lite e a tela "Início", com o aviso "Esta tela ainda vai ser construída.". As rotas dos módulos já existem: `/clientes`, `/produtos`, `/fornecedores`, `/estoque`, `/vendas`, `/financeiro`, `/cadastros`, `/conta` e `/login`.  
- A API estática responde na mesma origem:  
  - `http://localhost:5173/customers` devolve a lista com Maria Souza, João Lima e Padaria do Bairro.  
  - `http://localhost:5173/stocks` devolve os saldos 120, 40 e 15\.  
  - `http://localhost:5173/orders` devolve os pedidos 1042 (rascunho) e 1041 (confirmado).  
  - `http://localhost:5173/receivables` devolve a conta do pedido 1041, em aberto.  
- No login da API estática, `maria@comercio.local` com qualquer senha não vazia devolve um token. Isso vale só para as telas.  
- O contrato para ler no navegador é `contracts/api.html`.

### Passo 6 · Criar a primeira branch a partir de `develop`

`develop` é protegida: ninguém envia commit direto nela. O trabalho sai numa branch e entra por PR para `develop`.

```sh
git switch develop
git pull origin develop
git switch -c feature/nome-em-ingles
```

- Nome da branch em inglês, com o prefixo `feature/`, por exemplo `feature/add-customer-list`.  
- Commits em Conventional Commits, em inglês: `feat: add the customer list`. O hook recusa mensagem fora do padrão e mensagem com palavra ou acento de português.  
- Para enviar a branch e abrir o PR:

```sh
git push -u origin feature/nome-em-ingles
```

- No PR para `develop`, descreva o que mudou, a issue do projeto, como testar e qualquer alteração de contrato. Referencie a issue no PR: `Closes #N` fecha a issue no merge.  
- O merge pede a aprovação do owner, e mais uma, de outra pessoa com escrita. O autor não aprova o próprio PR.

## 3\. Demanda de cada um hoje

Cadeiras fechadas em 08/12/2026 ([`docs/05-equipes-e-cargos.md`](https://github.com/adrianoanschau/erp-lite/blob/develop/docs/05-equipes-e-cargos.md)):

| Pessoa | Frente | Cadeira ou serviço |
| :---- | :---- | :---- |
| Guilherme | Frontend | Casca |
| Ana Júlia | Frontend | Cadastros |
| Carolini | Frontend | Estoque e financeiro |
| Bruno | Frontend | Pedido |
| Arthur | Backend | `identity-service` |
| Ana Carolina | Backend | `registry-service` |
| Rodrigo | Backend | `inventory-service` |
| Luisa | Backend | `sales-service` |
| Levi | Backend | `finance-service` |
| Giovana | QA | Plano de teste, execução e evidências |

**O contrato é a referência de todo mundo.** Rotas, verbos, campos, códigos de resposta e erros estão em `contracts/api.html`. O frontend consome o que está lá, e o backend responde exatamente o que está lá. Quem encontrar uma lacuna ou uma divergência no contrato registra na issue.

**Frontend:** cada pessoa começa a primeira tela da sua cadeira contra a API estática. As rotas e o layout do menu (`Shell`) já estão no repositório. Cada tela nasce como página própria em `apps/erp-client/src/pages/` e substitui o `Placeholder` da rota em `src/App.tsx`.

**Backend:** os cinco serviços são em Java, com Spring Boot e o `api-gateway` é em Node. As pastas em `services/` só têm README. Hoje cada pessoa gera o projeto do seu serviço, integra a documentação OpenAPI e deixa a primeira rota do contrato respondendo com os dados de exemplo. Amanhã o serviço conecta ao banco, e as implementações já nascem documentadas.

### Backend · gerar o serviço em Java

1. Abrir o [Spring Initializr](https://start.spring.io/) e preencher:  
   - Project: **Maven** · Language: **Java** · Spring Boot: **4.2.0** (a versão estável marcada por padrão, nunca uma `SNAPSHOT`)  
   - Group: `br.senac.erplite` · Artifact: o nome do serviço, por exemplo `inventory-service`  
   - Packaging: **Jar** · Java: **21**  
   - Dependências de hoje: **Spring Web** e **Validation**  
2. Gerar, descompactar o conteúdo dentro de `services/<nome-do-serviço>/` (o README que já existe continua lá).  
3. Integrar o OpenAPI: no `pom.xml`, dentro de `<dependencies>`, adicionar o springdoc (linha 3.x, a do Spring Boot 4):

```xml
<dependency>
  <groupId>org.springdoc</groupId>
  <artifactId>springdoc-openapi-starter-webmvc-ui</artifactId>
  <version>3.2.1</version>
</dependency>
```

4. Rodar:

```sh
cd services/inventory-service
./mvnw spring-boot:run
```

No Windows, `mvnw.cmd spring-boot:run`. 5\. Organizar o código sempre nos mesmos pacotes, em todos os serviços:

- `controller` · as rotas do contrato (`@RestController`, `@GetMapping`, `@PostMapping`)  
- `service` · as regras do módulo  
- `model` · as classes de domínio, que amanhã viram entidades `@Entity`  
- `dto` · os corpos de entrada e saída, em `record`, com `@NotBlank`, `@NotNull` e `@Valid`  
- `repository` · hoje uma lista em memória com os dados de exemplo. Amanhã vira uma interface `JpaRepository`.  
6. Copiar o JSON de exemplo do serviço de `contracts/mock/data/` para `src/main/resources/` e devolver esses dados na primeira rota de leitura.  
7. Conferir:  
   - A rota responde igual à API estática no mesmo caminho.  
   - `http://localhost:8080/swagger-ui.html` mostra a rota documentada, e `http://localhost:8080/v3/api-docs` devolve o JSON do OpenAPI.  
   - Em `@Operation(summary = "...")` no controller, a descrição da rota aparece no Swagger.

O Swagger mostra o que o serviço implementou. O que ele deve implementar continua sendo o `contracts/api.html`, e as duas coisas precisam bater.

**Amanhã, com o banco:** entram **Spring Data JPA** e **PostgreSQL Driver**, a conexão com o Supabase no `application.properties`, `spring.jpa.hibernate.ddl-auto=update` para o Hibernate criar as tabelas a partir das entidades e `spring.jpa.properties.hibernate.default_schema` com o schema do serviço. Essas duas dependências ficam fora hoje porque, com elas, o Spring não sobe sem um banco configurado.

### Guilherme · Frontend · Casca

- Guia: [`docs/frentes/frente-front-casca.md`](https://github.com/adrianoanschau/erp-lite/blob/develop/docs/frentes/frente-front-casca.md)  
- Issues: [U1 · Navegação e casca do app](https://github.com/adrianoanschau/erp-lite/issues/54) · [A1 · Autenticar usuário](https://github.com/adrianoanschau/erp-lite/issues/38) · [A5 · Criar a senha no primeiro acesso](https://github.com/adrianoanschau/erp-lite/issues/42)  
- O que fazer:  
  - Revisar o layout e as rotas que já estão em `Shell.tsx` e `App.tsx`, e abrir cedo um PR com essa base.  
  - Começar as telas Entrar (`/login`), Criar senha, primeiro acesso (`/acesso/:token`), Início (`/`) e o menu.  
  - Usar a API estática: o login com `maria@comercio.local` e qualquer senha não vazia devolve `mock-access-token`. O formato do login e do token está no contrato.  
- Na revisão das 21h30: o PR da base do layout e das rotas aberto, e as telas Entrar, Criar senha e Início iniciadas.

### Ana Júlia · Frontend · Cadastros

- Guia: [`docs/frentes/frente-front-cadastros.md`](https://github.com/adrianoanschau/erp-lite/blob/develop/docs/frentes/frente-front-cadastros.md)  
- Issues: [R1 · Gerenciar clientes](https://github.com/adrianoanschau/erp-lite/issues/43) · [R2 · Gerenciar produtos](https://github.com/adrianoanschau/erp-lite/issues/44)  
- O que fazer:  
  - Começar a lista de clientes (`/clientes`) e a lista de produtos (`/produtos`) contra a API estática.  
  - Usar como ponto de partida `src/context/CustomersContext.tsx`, que já busca, cria e atualiza clientes. Produtos seguem o mesmo padrão.  
  - Campos, conforme o contrato: cliente (`name`, `email`, `document`, `phone`, `status`) e produto (`name`, `sku`, `price`, `status`).  
  - Montar as telas como páginas próprias e encaixá-las na rota.  
- Na revisão das 21h30: a lista de clientes mostrando os dados da API estática e a lista de produtos iniciada, na sua branch ou em PR.

### Carolini · Frontend · Estoque e financeiro

- Guia: [`docs/frentes/frente-front-estoque-financeiro.md`](https://github.com/adrianoanschau/erp-lite/blob/develop/docs/frentes/frente-front-estoque-financeiro.md)  
- Issues: [I1 · Consultar saldo](https://github.com/adrianoanschau/erp-lite/issues/46) · [F1 · Listar contas a receber](https://github.com/adrianoanschau/erp-lite/issues/52)  
- O que fazer:  
  - Começar a tela de saldo de estoque (`/estoque`, `GET /stocks`) e a lista de contas a receber (`/financeiro`, `GET /receivables`) contra a API estática.  
  - Exemplos: saldos 120, 40 e 15\. A conta do pedido 1041 está `open` e vence em 20/01/2027.  
  - Montar as telas como páginas próprias e encaixá-las na rota.  
- Na revisão das 21h30: as telas de saldo e de contas a receber mostrando os dados da API estática, na sua branch ou em PR.

### Bruno · Frontend · Pedido

- Guia: [`docs/frentes/frente-front-pedido.md`](https://github.com/adrianoanschau/erp-lite/blob/develop/docs/frentes/frente-front-pedido.md)  
- Issue: [S1 · Montar um pedido](https://github.com/adrianoanschau/erp-lite/issues/49)  
- O que fazer:  
  - Começar a lista de pedidos (`/vendas`, `GET /orders`) contra a API estática.  
  - Exemplos: pedido 1042 (rascunho, R\$ 18,00, Maria Souza) e pedido 1041 (confirmado, R\$ 36,00, João Lima).  
  - Hoje a lista só lê os pedidos. Criar rascunho com `POST /orders` ainda falha na API estática (issue [T2](https://github.com/adrianoanschau/erp-lite/issues/64)).  
  - Montar a tela como página própria e encaixá-la na rota.  
- Na revisão das 21h30: a lista de pedidos mostrando 1042 e 1041, na sua branch ou em PR.

### Arthur · Backend · `identity-service`

- Guia: [`docs/frentes/frente-back-identity-service.md`](https://github.com/adrianoanschau/erp-lite/blob/develop/docs/frentes/frente-back-identity-service.md)  
- Issue de hoje: [IMPL-identity · Gerar Spring Boot e primeiras rotas](https://github.com/adrianoanschau/erp-lite/issues/86) (história C2 no Backlog: [#78](https://github.com/adrianoanschau/erp-lite/issues/78))  
- O que fazer:  
  - Gerar o projeto Spring Boot com o springdoc em `services/identity-service/`, como na seção "Backend · gerar o serviço em Java".  
  - Implementar com dados falsos, conforme o contrato: login (`POST /auth/login`), sessão (`GET /auth/me`, a partir de `me.json`) e saída (`POST /auth/logout`).  
  - Ler no contrato o setup zero, o convite e o primeiro acesso ([A0](https://github.com/adrianoanschau/erp-lite/issues/37), [A4](https://github.com/adrianoanschau/erp-lite/issues/41), [A5](https://github.com/adrianoanschau/erp-lite/issues/42)), que são as próximas rotas.  
  - Listar no README do serviço as operações do contrato que ele atende e o comando para rodar.  
- Na revisão das 21h30: o serviço subindo no PC, `POST /auth/login` respondendo como no contrato e a rota aparecendo no Swagger UI.

### Ana Carolina · Backend · `registry-service`

- Guia: [`docs/frentes/frente-back-registry-service.md`](https://github.com/adrianoanschau/erp-lite/blob/develop/docs/frentes/frente-back-registry-service.md)  
- Issue de hoje: [IMPL-registry · Gerar Spring Boot e primeiras rotas](https://github.com/adrianoanschau/erp-lite/issues/87) (história C2 no Backlog: [#79](https://github.com/adrianoanschau/erp-lite/issues/79))  
- O que fazer:  
  - Gerar o projeto Spring Boot com o springdoc em `services/registry-service/`, como na seção "Backend · gerar o serviço em Java".  
  - Implementar `GET /customers`, `GET /products` e `GET /suppliers` com os dados de `customers.json`, `products.json` e `suppliers.json`.  
  - Criar em `model` as classes `Customer`, `Product` e `Supplier`, com os campos do contrato e do schema `registry` do diagrama de [`docs/04-arquitetura.md`](https://github.com/adrianoanschau/erp-lite/blob/develop/docs/04-arquitetura.md).  
  - Listar no README do serviço as operações do contrato que ele atende e o comando para rodar.  
- Na revisão das 21h30: o serviço subindo no PC, as três rotas respondendo como a API estática e o Swagger UI mostrando as rotas.

### Rodrigo · Backend · `inventory-service`

- Guia: [`docs/frentes/frente-back-inventory-service.md`](https://github.com/adrianoanschau/erp-lite/blob/develop/docs/frentes/frente-back-inventory-service.md)  
- Issue de hoje: [IMPL-inventory · Gerar Spring Boot e primeiras rotas](https://github.com/adrianoanschau/erp-lite/issues/88) (história C2 no Backlog: [#80](https://github.com/adrianoanschau/erp-lite/issues/80))  
- O que fazer:  
  - Gerar o projeto Spring Boot com o springdoc em `services/inventory-service/`, como na seção "Backend · gerar o serviço em Java".  
  - Implementar `GET /stocks` com os dados de `stocks.json`, e começar `POST /stock-movements` conforme o contrato.  
  - Criar em `model` as classes `Stock` e `StockMovement`, com os campos do schema `inventory` (`stocks` e `stock_movements`) do diagrama de [`docs/04-arquitetura.md`](https://github.com/adrianoanschau/erp-lite/blob/develop/docs/04-arquitetura.md).  
  - Listar no README do serviço as operações do contrato que ele atende e o comando para rodar.  
- Na revisão das 21h30: o serviço subindo no PC, `GET /stocks` respondendo como a API estática e o Swagger UI mostrando as rotas.

### Luisa · Backend · `sales-service`

- Guia: [`docs/frentes/frente-back-sales-service.md`](https://github.com/adrianoanschau/erp-lite/blob/develop/docs/frentes/frente-back-sales-service.md)  
- Issue de hoje: [IMPL-sales · Gerar Spring Boot e primeiras rotas](https://github.com/adrianoanschau/erp-lite/issues/89) (história C2 no Backlog: [#81](https://github.com/adrianoanschau/erp-lite/issues/81))  
- O que fazer:  
  - Gerar o projeto Spring Boot com o springdoc em `services/sales-service/`, como na seção "Backend · gerar o serviço em Java".  
  - Implementar `GET /orders` e `GET /orders/{id}` com os dados de `orders.json`. `POST /orders` e `POST /orders/{id}/confirm` vêm na sequência, conforme o contrato.  
  - Criar em `model` as classes `Order` e `OrderItem`, com os campos do schema `sales` (`orders` e `order_items`) do diagrama de [`docs/04-arquitetura.md`](https://github.com/adrianoanschau/erp-lite/blob/develop/docs/04-arquitetura.md).  
  - Listar no README do serviço as operações do contrato que ele atende e o comando para rodar.  
- Na revisão das 21h30: o serviço subindo no PC, `GET /orders` respondendo como a API estática e o Swagger UI mostrando as rotas.

### Levi · Backend · `finance-service`

- Guia: [`docs/frentes/frente-back-finance-service.md`](https://github.com/adrianoanschau/erp-lite/blob/develop/docs/frentes/frente-back-finance-service.md)  
- Issue de hoje: [IMPL-finance · Gerar Spring Boot e primeiras rotas](https://github.com/adrianoanschau/erp-lite/issues/90) (história C2 no Backlog: [#82](https://github.com/adrianoanschau/erp-lite/issues/82))  
- O que fazer:  
  - Gerar o projeto Spring Boot com o springdoc em `services/finance-service/`, como na seção "Backend · gerar o serviço em Java".  
  - Implementar `GET /receivables` com os dados de `receivables.json`, e começar `POST /receivables/{id}/pay` conforme o contrato.  
  - Criar em `model` a classe `Receivable`, com os campos do schema `finance` (`receivables`) do diagrama de [`docs/04-arquitetura.md`](https://github.com/adrianoanschau/erp-lite/blob/develop/docs/04-arquitetura.md).  
  - Listar no README do serviço as operações do contrato que ele atende e o comando para rodar.  
- Na revisão das 21h30: o serviço subindo no PC, `GET /receivables` respondendo como a API estática e o Swagger UI mostrando as rotas.

### Giovana · QA

- Guia: [`docs/frentes/frente-qa.md`](https://github.com/adrianoanschau/erp-lite/blob/develop/docs/frentes/frente-qa.md)  
- Issue: [Q1 · Plano de teste do fluxo principal](https://github.com/adrianoanschau/erp-lite/issues/57)  
- O que fazer:  
  - Mover o Q1 para o status "Em andamento" no projeto.  
  - Começar o plano de teste a partir do contrato: login, cadastros, entrada de estoque, venda com saldo, venda sem saldo, lançamento financeiro e pagamento.  
  - Para cada caso, escrever passo, esperado e ambiente (desktop, PWA ou API).  
  - Conferir as respostas da API estática no projeto rodando no seu PC.  
- Na revisão das 21h30: o plano de teste iniciado, com os primeiros casos escritos.

## 4\. Revisão da noite, 21h30

Cada pessoa mostra:

- O projeto rodando no próprio PC, em `http://localhost:5173`, e, no backend, o serviço respondendo e o Swagger UI em `/swagger-ui.html`.  
- A branch criada a partir de `develop` e o que foi feito nela.  
- O PR aberto para `develop`, quando houver, com a issue do projeto citada.  
- A issue atualizada no projeto: status certo e bloqueio em comentário, se houver.

Ao final:

- Atualizamos o status das issues no projeto.  
- Registramos o próximo passo objetivo de cada issue que não terminou.  
- Vejo com o time o estado em relação ao marco mais próximo, o M2 (17/12): os serviços respondem ao contrato com dados falsos e o login encaminhado.