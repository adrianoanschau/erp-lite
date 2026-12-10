# inventory-service

Serviço de saldo e movimentação de estoque, em Java 21, Spring Boot 4.2.0, Maven e PostgreSQL. O serviço usa o schema `inventory`; o Hibernate cria o schema e as tabelas quando necessário. Os dados iniciais vêm de `src/main/resources/stocks.json` e são inseridos apenas quando o produto ainda não existe.

## Configurar e executar no Windows

1. Peça ao Adriano os dados de conexão do PostgreSQL do projeto Supabase. Não crie outro projeto.
2. Abra o PowerShell na raiz do repositório e entre na pasta do serviço:

```powershell
Set-Location .\services\inventory-service
```

3. Crie `services/inventory-service/.env` a partir de `.env.example` e preencha localmente as três variáveis. Use uma URL no formato `jdbc:postgresql://<host>:5432/<database>?sslmode=require`; não inclua usuário ou senha na URL. O `application.properties` importa `.env` quando o serviço é iniciado com essa pasta como diretório atual. O arquivo `.env` já está no `.gitignore`; não o versione nem coloque credenciais reais em `.env.example`.

4. Inicie o serviço:

```powershell
.\mvnw.cmd spring-boot:run
```

O serviço inicia em `http://localhost:8080`. `.env.example` é somente um modelo com nomes de variáveis e valores fictícios; o Spring Boot carrega `.env`, não `.env.example`. Não coloque credenciais no modelo nem no repositório.

## Implementação inicial do serviço

O projeto base foi criado com Spring Initializr usando Maven, Java 21 e Spring Boot 4.2.0. A etapa inicial incluiu Spring Web MVC, Validation e springdoc OpenAPI. Spring Data JPA e o driver PostgreSQL foram acrescentados na etapa de persistência documentada abaixo.

O código fica organizado por responsabilidade:

- `controller` · endpoints HTTP do contrato.
- `service` · regras de negócio de estoque.
- `model` · modelos `Stock` e `StockMovement`.
- `dto` · formatos de entrada e saída da API, com validação.
- `repository` · interface de persistência e adaptadores.
- `persistence` · entidades JPA e repositórios Spring Data.

As operações implementadas são `GET /stocks` e `POST /stock-movements`. A API mantém os caminhos e formatos definidos em `contracts/api.html`; os saldos iniciais de referência estão em `contracts/mock/data/stocks.json`. A persistência atual usa o banco, e o seed carrega os saldos de referência sem sobrescrever produtos já existentes.

A documentação das rotas é gerada pelo serviço:

- Swagger UI · `http://localhost:8080/swagger-ui.html`
- OpenAPI JSON · `http://localhost:8080/v3/api-docs`

Os testes das regras e dos endpoints podem ser executados com `.\mvnw.cmd test` na pasta do serviço.

## Configuração do banco

O arquivo `src/main/resources/application.properties` lê `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME` e `SPRING_DATASOURCE_PASSWORD`. O Hibernate usa `inventory` como schema e `ddl-auto=update` para criar/atualizar as tabelas sem apagar os dados existentes. O usuário do banco precisa ter permissão para criar o schema e as tabelas.

As tabelas `stocks` e `stock_movements` são mapeadas pelo serviço. Os movimentos referenciam o saldo pelo `product_id`, sem dependência de `registry.products`.

## Operações atendidas

| Método | Caminho | Comportamento |
|---|---|---|
| `GET` | `/stocks` | Lista os saldos no formato `{ "items": [...] }`. |
| `POST` | `/stock-movements` | Recebe `type`, `productId`, `quantity` e `origin`; entrada aumenta o saldo e saída só é aceita quando há saldo suficiente. Retorna 201. |

`quantity` deve ser positiva; `type` aceita `in` ou `out`; `origin` aceita `manual`, `sale` ou `purchase`. Um produto fora das fixtures começa com saldo zero. Erros de validação retornam 400 `validation`; saída sem saldo retorna 409 `insufficient_stock`; caminhos inexistentes retornam 404 `not_found`.

O serviço não valida JWT localmente: a autenticação Bearer das rotas protegidas é responsabilidade do `api-gateway`.

## Documentação e testes

- Swagger UI: `http://localhost:8080/swagger-ui.html`
- OpenAPI JSON: `http://localhost:8080/v3/api-docs`
- Testes · execute na pasta `services\inventory-service`: `.\mvnw.cmd test`
