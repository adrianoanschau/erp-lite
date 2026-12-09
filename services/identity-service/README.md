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
| `GET /auth/me` | Stub com o usuário de fixture `usr_maria`, conforme `contracts/mock/data/me.json`. A validação do JWT fica para a etapa de autenticação. |
| `POST /auth/logout` | Stub que responde `204`. A validação do JWT e o comportamento da sessão ficam para a etapa de autenticação. |

Os stubs de sessão ainda não validam o JWT e não devem ser expostos fora do desenvolvimento. A proteção e o encaminhamento da identidade pelo gateway precisam ser definidos antes da etapa de autenticação.

## Testes

```powershell
.\mvnw.cmd test
```
