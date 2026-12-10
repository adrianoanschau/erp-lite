# identity-service

Microsserviço de autenticação do ERP Lite. Implementa setup zero, convites sem senha, primeiro acesso, login, sessão e saída, conforme o contrato em [`contracts/api.html`](../../contracts/api.html).

## Stack

- Java 21
- Spring Boot 4.2.0
- Maven Wrapper
- OpenAPI e Swagger UI por Springdoc

## Executar

Requer JDK 21 configurado no `JAVA_HOME`.

Para ambiente local, o serviço usa um segredo JWT somente de desenvolvimento
e expiração de 3600 segundos. Em outro ambiente, configure:

```powershell
$env:JWT_SECRET="um-segredo-proprio-com-pelo-menos-32-bytes"
$env:JWT_EXPIRATION_SECONDS="3600"
```

O segredo real não deve ser commitado.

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
| `POST /auth/login` | Implementada com validação do pedido, BCrypt e JWT HS256. |
| `GET /auth/me` | Protegida por `Authorization: Bearer <token>`. Retorna o usuário do token. |
| `POST /auth/logout` | Protegida por `Authorization: Bearer <token>` e responde `204`. |

## Fixture local

| Campo | Valor |
|---|---|
| E-mail | `maria@comercio.local` |
| Senha somente local | `password123` |
| ID | `usr_maria` |

Esses dados são previsíveis para curl e testes locais. Não representam uma
conta real e não devem ser usados fora do ambiente de desenvolvimento.

Exemplo:

```powershell
curl.exe -X POST http://localhost:8080/auth/login `
  -H "Content-Type: application/json" `
  -d '{\"email\":\"maria@comercio.local\",\"password\":\"password123\"}'
```

O gateway ainda não está integrado neste fluxo isolado. Até a integração, o
serviço valida diretamente o header Bearer. A extração foi isolada em
`BearerTokenExtractor` para permitir que o gateway encaminhe a identidade em
uma etapa futura sem reimplementar as regras de login.

## Testes

```powershell
.\mvnw.cmd test
```
