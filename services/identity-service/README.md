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

As rotas serão implementadas em conformidade com o contrato publicado. O serviço ainda não possui endpoints implementados.

## Testes

```powershell
.\mvnw.cmd test
```
