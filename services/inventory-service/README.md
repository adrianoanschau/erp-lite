# inventory-service

Serviço de saldo e movimentação de estoque, em Java 21, Spring Boot 4.2.0 e Maven. Os dados iniciais vêm de `src/main/resources/stocks.json`; alterações ficam em memória e são perdidas ao reiniciar o serviço.

## Executar

Com JDK 21 instalado:

Linux/macOS:

```sh
./mvnw spring-boot:run
```

Windows PowerShell:

```powershell
.\mvnw.cmd spring-boot:run
```

O serviço inicia em `http://localhost:8080`.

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
- Testes · Linux/macOS: `./mvnw test`
- Testes · Windows PowerShell: `.\mvnw.cmd test`
