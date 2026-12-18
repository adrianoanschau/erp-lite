# registry-service

Cadastros de clientes, produtos e fornecedores do ERP Lite. Java 21, Spring Boot 4.2.0, Maven e springdoc. Nesta etapa as listas respondem com fixtures em memória.

## Como executar

Na pasta do serviço:

```bash
./mvnw spring-boot:run
```

No Windows PowerShell:

```powershell
.\mvnw.cmd spring-boot:run
```

O serviço sobe em `http://localhost:8082`.

## Rotas

| Método | Caminho | Comportamento |
|---|---|---|
| `GET` | `/customers` | Lista clientes no formato `{ "items": [...] }`. |
| `GET` | `/products` | Lista produtos no formato `{ "items": [...] }`. |
| `GET` | `/suppliers` | Lista fornecedores no formato `{ "items": [...] }`. |

Fixtures em `src/main/resources/` (`customers.json`, `products.json`, `suppliers.json`). A persistência fica atrás das interfaces `CustomerRepository`, `ProductRepository` e `SupplierRepository`, com implementação em memória.

Rota inexistente: 404 `not_found` no envelope `{ "error": { ... } }`.

## Documentação

- Swagger UI · `http://localhost:8082/swagger-ui.html`
- OpenAPI JSON · `http://localhost:8082/v3/api-docs`

## Testes

```bash
./mvnw test
```

No Windows:

```powershell
.\mvnw.cmd test
```

## Fora desta entrega

`POST`/`PATCH`, autenticação JWT e banco de dados ficam para cartões seguintes.
