# identity-service

Microsserviço de autenticação do ERP Lite. Implementa login, sessão, convite sem
senha e primeiro acesso, conforme o contrato em
[`contracts/api.html`](../../contracts/api.html).

## Stack

- Java 21
- Spring Boot 4.2.0
- Maven Wrapper
- OpenAPI e Swagger UI por Springdoc

## Executar

Requer JDK 21 configurado no `JAVA_HOME`.

O serviço inicia em `http://localhost:8081`, a porta configurada no gateway.

Para validar os tokens emitidos pelo identity, o gateway e este serviço precisam
usar exatamente o mesmo `JWT_SECRET`, com pelo menos 32 bytes. O valor local de
desenvolvimento é o mesmo do `services/api-gateway/.env.example`. A aplicação
Java não carrega arquivos `.env`; defina as variáveis no ambiente antes de
iniciá-la. Não use o segredo de exemplo em produção.

```powershell
$env:JWT_SECRET="dev-only-jwt-secret-change-me-at-least-32-bytes"
$env:JWT_EXPIRATION_SECONDS="3600"
```

No PowerShell, nesta pasta:

```powershell
.\mvnw.cmd spring-boot:run
```

No Linux ou macOS:

```bash
./mvnw spring-boot:run
```

## Documentação da API

- Swagger UI: `http://localhost:8081/swagger-ui.html`
- OpenAPI JSON: `http://localhost:8081/v3/api-docs`

## Operações

| Operação | Estado |
|---|---|
| `POST /auth/login` | Implementada com validação do pedido, BCrypt e JWT HS256. |
| `GET /auth/me` | Protegida por `Authorization: Bearer <token>`. Retorna o usuário do token. |
| `POST /auth/logout` | Protegida por `Authorization: Bearer <token>` e responde `204`. |
| `POST /auth/invitations` | Protegida. Cria o usuário sem senha e retorna o link de primeiro acesso. |
| `GET /auth/invitations/{token}` | Pública. Informa nome, e-mail e validade do convite. |
| `POST /auth/invitations/{token}` | Pública. Grava a senha e consome o token em uma única utilização. |

O convite expira após 24 horas. Nesta etapa, usuários e convites ficam em
memória e são perdidos ao reiniciar o serviço. O convite não envia e-mail; a
pessoa que o criou compartilha o link retornado.

## Fixture local

| Campo | Valor |
|---|---|
| E-mail | `maria@comercio.local` |
| Senha somente local | `password123` |
| ID | `usr_maria` |

Esses dados são uma fixture temporária, previsível para curl e testes locais.
O contrato do serviço real não inclui usuário de demonstração. Não representa
uma conta real e não deve ser usada fora do ambiente de desenvolvimento.

Exemplo de login:

```powershell
curl.exe -X POST http://localhost:8081/auth/login `
  -H "Content-Type: application/json" `
  -d '{\"email\":\"maria@comercio.local\",\"password\":\"password123\"}'
```

Exemplo de convite (troque `TOKEN` pelo `accessToken` do login):

```powershell
curl.exe -X POST http://localhost:8081/auth/invitations `
  -H "Authorization: Bearer TOKEN" `
  -H "Content-Type: application/json" `
  -d '{\"name\":\"João Lima\",\"email\":\"joao@comercio.local\"}'
```

O gateway ainda não está integrado neste fluxo isolado. Até a integração, o
serviço valida diretamente o header Bearer. A extração foi isolada em
`BearerTokenExtractor` para permitir que o gateway encaminhe a identidade em
uma etapa futura sem reimplementar as regras de login.

## Testes

```powershell
.\mvnw.cmd test
```

```bash
./mvnw test
```
