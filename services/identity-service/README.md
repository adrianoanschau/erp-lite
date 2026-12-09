# identity-service

Microsserviço de autenticação do ERP Lite. Implementa setup zero, convites sem senha, primeiro acesso, login, sessão e saída, conforme o contrato em [`contracts/api.html`](../../contracts/api.html).

## Stack

- Java 21
- Spring Boot 4.2.0
- Maven Wrapper
- OpenAPI e Swagger UI por Springdoc

## Executar

Requer JDK 21 configurado no `JAVA_HOME`.

No PowerShell, nesta pasta:

```powershell
.\mvnw.cmd spring-boot:run
```

O serviço inicia em `http://localhost:8080`.

## Documentação da API

- Swagger UI: `http://localhost:8080/swagger-ui.html`
- OpenAPI JSON: `http://localhost:8080/v3/api-docs`

## Operações

| Operação | Estado |
|---|---|
| `POST /auth/login` | Implementada com validação do pedido e erros no formato do contrato. O login responde `401 invalid_credentials` até o primeiro acesso criar uma senha. |
| `GET /auth/me` | Pendente da definição de validação do JWT e da identidade encaminhada pelo gateway. |
| `POST /auth/logout` | Pendente da definição de como proteger chamadas diretas ao serviço e do comportamento de encerramento do JWT. |

O serviço não deve ser exposto com rotas protegidas antes de se definir como o gateway valida e encaminha a identidade e como o acesso direto ao serviço é bloqueado.

## Testes

```powershell
.\mvnw.cmd test
```
