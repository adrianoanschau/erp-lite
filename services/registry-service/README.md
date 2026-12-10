# registry-service

Serviço responsável pelos cadastros de clientes, produtos e fornecedores do ERP Lite.

## Tecnologias

- Java 21
- Spring Boot 4.2.0
- Maven
- Spring Web
- SpringDoc OpenAPI / Swagger
- Jackson

## Como executar

Na raiz do repositório, entre na pasta do serviço:

```bash
cd services/registry-service
```

Execute a aplicação:

```bash
./mvnw spring-boot:run
```

O serviço estará disponível em:

`http://localhost:8080`

## Endpoints disponíveis

| Método | Rota | Descrição |
|---|---|---|
| GET | `/customers` | Lista os clientes |
| GET | `/products` | Lista os produtos |
| GET | `/suppliers` | Lista os fornecedores |

Os dados são fictícios e carregados de arquivos JSON localizados em `src/main/resources/`.

## Documentação da API

Com o serviço em execução, acesse:

- Swagger UI: http://localhost:8080/swagger-ui.html
- OpenAPI JSON: http://localhost:8080/v3/api-docs

## Compilação

Para verificar se o projeto compila:

```bash
./mvnw clean compile
```
