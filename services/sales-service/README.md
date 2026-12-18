# sales-service

Pedidos e confirmação de venda. Nesta etapa o serviço responde `GET /orders` e `GET /orders/{id}` com fixtures em memória. Java 21, Spring Boot 4.2.0, Maven e springdoc.

## Como executar

Na pasta do serviço:

```bash
./mvnw spring-boot:run
```

No Windows PowerShell:

```powershell
.\mvnw.cmd spring-boot:run
```

O serviço sobe em `http://localhost:8084`.

## Rotas

| Método | Caminho | Comportamento |
|---|---|---|
| `GET` | `/orders` | Lista pedidos no formato `{ "items": [...] }`. |
| `GET` | `/orders/{id}` | Devolve o pedido; inexistente → 404 `not_found`. |

Fixtures em `src/main/resources/orders.json` (1042 draft e 1041 confirmed). A persistência fica atrás de `OrderRepository` com `InMemoryOrderRepository`.

## Documentação

- Swagger UI · `http://localhost:8084/swagger-ui.html`
- OpenAPI JSON · `http://localhost:8084/v3/api-docs`

## Testes

```bash
./mvnw test
```

No Windows:

```powershell
.\mvnw.cmd test
```

## Fora desta entrega

`POST /orders`, confirmação, baixa de estoque e banco ficam para cartões seguintes.
