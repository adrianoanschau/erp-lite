# inventory-service

Serviço de saldo e movimentação de estoque, em Java 21, Spring Boot 4.2.0, Maven e PostgreSQL. O serviço usa o schema `inventory`; o Hibernate cria o schema e as tabelas quando necessário. Os dados iniciais vêm de `src/main/resources/stocks.json` e são inseridos apenas quando o produto ainda não existe.

## Configurar e executar em desenvolvimento

O profile `memory` é ativado por padrão e permite iniciar o serviço sem credenciais de banco. Os dados ficam somente na memória e são reiniciados quando o processo termina.

No Linux ou macOS, execute na raiz do repositório:

```bash
cd services/inventory-service
./mvnw spring-boot:run
```

No Windows, execute no PowerShell a partir da raiz do repositório:

```powershell
Set-Location .\services\inventory-service
.\mvnw.cmd spring-boot:run
```

O serviço inicia em `http://localhost:8083`. A porta padrão é definida por `server.port=${PORT:8083}`, podendo ser sobrescrita pela variável de ambiente `PORT`. Essa é a porta esperada pelo `api-gateway`.

Para usar o PostgreSQL, configure as credenciais e ative um profile diferente de `memory`, conforme a seção [Configuração do banco](#configuração-do-banco).

## Implementação inicial do serviço

O projeto base foi criado com Spring Initializr usando Maven, Java 21 e Spring Boot 4.2.0. A etapa inicial incluiu Spring Web MVC, Validation e springdoc OpenAPI. Spring Data JPA e o driver PostgreSQL foram acrescentados na etapa de persistência documentada abaixo.

O código fica organizado por responsabilidade:

- `controller` · endpoints HTTP do contrato.
- `service` · regras de negócio de estoque.
- `model` · modelos `Stock` e `StockMovement`.
- `dto` · formatos de entrada e saída da API, com validação.
- `repository` · interface de persistência e adaptadores.
- `persistence` · entidades JPA e repositórios Spring Data.

As operações implementadas são `GET /stocks` e `POST /stock-movements`. A API mantém os caminhos e formatos definidos em `contracts/api.html`; os saldos iniciais de referência estão em `contracts/mock/data/stocks.json`. O profile `memory` usa o adaptador em memória; outro profile usa o banco. O seed carrega os saldos de referência sem sobrescrever produtos já existentes.

A documentação das rotas é gerada pelo serviço:

- Swagger UI · `http://localhost:8083/swagger-ui.html`
- OpenAPI JSON · `http://localhost:8083/v3/api-docs`

Execute os testes na pasta do serviço. No Linux ou macOS, use `./mvnw test`; no Windows, use `.\mvnw.cmd test`.

## Configuração do banco

Para usar o PostgreSQL do projeto, configure `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME` e `SPRING_DATASOURCE_PASSWORD`. Use uma URL no formato `jdbc:postgresql://<host>:5432/<database>?sslmode=require`; não inclua usuário ou senha na URL. O arquivo `application.properties` importa `.env` quando o serviço é iniciado com a pasta do serviço como diretório atual. Crie o `.env` localmente, não versione esse arquivo e não coloque credenciais reais em `.env.example`. O modelo `.env.example` contém apenas nomes de variáveis e valores fictícios.

Ative um profile diferente de `memory` antes de iniciar. No Linux ou macOS:

```bash
export SPRING_PROFILES_ACTIVE=postgres
./mvnw spring-boot:run
```

No Windows PowerShell:

```powershell
$env:SPRING_PROFILES_ACTIVE = "postgres"
.\mvnw.cmd spring-boot:run
```

O Hibernate usa `inventory` como schema e `ddl-auto=update` para criar ou atualizar as tabelas sem apagar os dados existentes. Essa configuração é provisória até a adoção de migrações. O usuário do banco precisa ter permissão para criar o schema e as tabelas.

As tabelas `stocks` e `stock_movements` são mapeadas pelo serviço. Os movimentos referenciam o saldo pelo `product_id`, sem dependência de `registry.products`.

## Operações atendidas

| Método | Caminho            | Comportamento                                                                                                                           |
| ------ | ------------------ | --------------------------------------------------------------------------------------------------------------------------------------- |
| `GET`  | `/stocks`          | Lista os saldos no formato `{ "items": [...] }`.                                                                                        |
| `POST` | `/stock-movements` | Recebe `type`, `productId`, `quantity` e `origin`; entrada aumenta o saldo e saída só é aceita quando há saldo suficiente. Retorna 201. |

`quantity` deve ser positiva; `type` aceita `in` ou `out`; `origin` aceita `manual`, `sale` ou `purchase`.

Um produto fora das fixtures começa com saldo zero. Uma entrada (`type: "in"`) para um `productId` desconhecido cria o saldo em `stocks`; esse comportamento é esperado, pois o inventory não tem chave estrangeira para o catálogo do serviço `registry`.

Erros de validação retornam 400 `validation`; saída sem saldo retorna 409 `insufficient_stock`; caminhos inexistentes retornam 404 `not_found`.

O serviço não valida JWT localmente: a autenticação Bearer das rotas protegidas é responsabilidade do `api-gateway`.

### Entrada de estoque

A entrada de estoque é registrada por meio de `POST /stock-movements`, utilizando `type: "in"`.

Exemplo de requisição:

```json
{
  "type": "in",
  "productId": "prd_leite",
  "quantity": 20,
  "origin": "purchase"
}
```

Resposta esperada: HTTP 201 Created.

```json
{
  "id": "mov_1",
  "type": "in",
  "productId": "prd_leite",
  "quantity": 20,
  "origin": "purchase"
}
```

O identificador da movimentação é gerado pelo serviço.

A entrada aumenta o saldo imediatamente. Considerando o saldo inicial de 15 unidades para `prd_leite`, uma entrada de 20 unidades resulta em 35 unidades.

As origens `manual` e `purchase` são utilizadas nas entradas de estoque. A origem `sale` continua aceita para as movimentações relacionadas às vendas.

### Validação da quantidade

A quantidade é obrigatória e deve ser maior que zero.

| Situação                | HTTP | Mensagem                           |
| ----------------------- | ---- | ---------------------------------- |
| Quantidade ausente      | 400  | `Informe a quantidade.`            |
| Quantidade igual a zero | 400  | `Informe uma quantidade positiva.` |
| Quantidade negativa     | 400  | `Informe uma quantidade positiva.` |

As respostas seguem o formato de erro definido no contrato:

```json
{
  "error": {
    "code": "validation",
    "message": "Informe uma quantidade positiva.",
    "field": "quantity"
  }
}
```

Uma movimentação inválida não deve alterar o saldo do produto.

## Testes automatizados

Os testes do serviço verificam a criação de movimentações, atualização dos saldos, validação de quantidades e formato das respostas de erro.

A cobertura da entrada de estoque inclui:

- Entrada de 20 unidades para `prd_leite`, verificando a atualização do saldo de 15 para 35.
- Rejeição de requisições sem quantidade.
- Rejeição de quantidades iguais a zero.
- Rejeição de quantidades negativas.
- Verificação de que tentativas inválidas não modificam o saldo.
- Verificação do código HTTP 400 e dos campos `code`, `message` e `field` nas respostas de validação.

### Executar os testes

No Windows, dentro da pasta `services/inventory-service`:

```powershell
.\mvnw.cmd clean test
```

No Linux ou macOS:

```bash
./mvnw clean test
```

O resultado esperado é `BUILD SUCCESS`, indicando que a compilação e os testes automatizados foram concluídos com sucesso.

## Como testar manualmente

1. Inicie o serviço utilizando o profile `memory`.
2. Abra o Swagger UI em `http://localhost:8083/swagger-ui.html`.
3. Execute `GET /stocks` e confirme que `prd_leite` possui 15 unidades.
4. Execute `POST /stock-movements` com uma entrada de 20 unidades e origem `purchase`.
5. Confirme que a resposta é HTTP 201.
6. Execute novamente `GET /stocks` e confirme que `prd_leite` possui 35 unidades.
7. Envie outra entrada com quantidade zero.
8. Confirme que a resposta é HTTP 400, com `code: validation` e `field: quantity`.
9. Consulte novamente `GET /stocks` e confirme que o saldo continua em 35 unidades.

O mesmo comportamento de rejeição e preservação do saldo deve ocorrer para quantidade ausente ou negativa.

**Observação:** o profile `memory` não persiste os dados após o encerramento do processo. A API estática (`contracts/mock`) também não grava as movimentações; quem realiza a atualização do saldo é o `inventory-service`.
