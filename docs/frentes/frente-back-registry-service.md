# Frente · Back · `registry-service` (cadastros)

> Guia da frente para quem vai escolher a cadeira. ERP Lite · Senac Software · turma 6570. Índice de todas as frentes: `13-frentes-do-time.md`.

**Resumo.** Cadastros de clientes, produtos (com SKU) e fornecedores. Três recursos parecidos, regras de validação e documento duplicado. Carga média em dezembro e leve depois.

## 1. O que esta frente entrega para a Rede Pedrini

A Rede Pedrini tem uma planilha por loja e **nenhum cadastro único de produto**. Este serviço é onde o cadastro passa a ser único.

- **Produtos com SKU:** a **Jéssica** e o **Tiago** passam a enxergar o mesmo item com o mesmo nome e o mesmo código.
- **Clientes do atacado:** restaurantes, lancherias e mercadinhos que compram a prazo. O **Marcio** e a equipe os cadastram. Eles não usam o sistema.
- **Fornecedores:** origem das entradas de estoque.
- Critério de sucesso do cliente: "Existe um único cadastro de produtos, com SKU, usado pelo atacado".
- Inativar é a forma de tirar um cliente ou produto de circulação sem apagar o histórico: o pedido novo não aceita inativo.

## 2. O que é seu: telas, rotas e chamadas

**Chamadas do contrato (prefixos `/customers`, `/products`, `/suppliers`):**

| Chamada | O que faz | Respostas |
|---|---|---|
| `GET /customers`, `/products`, `/suppliers` | Lista, no formato `{ "items": [ ... ] }` | 401 sem token |
| `POST` nos três | Cria | 400 `validation` com `field`, por exemplo `name` vazio |
| `GET /{id}` | Detalhe | 404 `not_found` |
| `PATCH /{id}` | Edita ou inativa (`{ "status": "inactive" }`) | 400 `validation`, 404 |

**Campos:** cliente (`id`, `name`, `email`, `document`, `phone`, `status`), produto (`id`, `name`, `sku`, `price`, `status`), fornecedor (`id`, `name`, `email`, `phone`, `status`). `status` é `active` ou `inactive`. Preço é número em reais.

**Regras dos cartões:** campos obrigatórios e documento (CPF ou CNPJ, no recorte combinado) validados, documento duplicado recusado com erro previsível, produto e cliente inativos não entram em pedido novo.

**Tabelas (schema `registry`):** `customers`, `products`, `suppliers`.

## 3. Cartões do backlog que esta frente cobre

| Cartão | O que é |
|---|---|
| R1 | Gerenciar clientes (parte do serviço) |
| R2 | Gerenciar produtos (parte do serviço) |
| R3 | Gerenciar fornecedores (parte do serviço) |
| C2 | Subir cada serviço com dados falsos (parte do `registry-service`) |

## 4. De quem você depende e quem depende de você

**Você depende de:**
- **Adriano:** contrato v1 e o gateway.
- **`identity-service`:** o token que o gateway valida.
- **Supabase:** schema `registry`.

**Dependem de você:**
- **Cadastros (front):** as três telas consomem estas rotas.
- **`sales-service`:** precisa consultar cliente e produto (`GET /{id}`) para recusar inativo e para pegar o preço. Mantenha a resposta de detalhe estável.
- **`inventory-service`:** o `productId` aponta para o seu produto, sem chave estrangeira entre schemas.
- **QA:** cadastros são testados em 16 e 17/12.

## 5. Tecnologias e o que você pratica

**Usa:** a linguagem combinada para o serviço (Java, Python, Node ou PHP), um ORM, PostgreSQL (Supabase, um schema por serviço, tabelas criadas pelo ORM do próprio serviço), a ferramenta de teste unitário da linguagem, uma ferramenta de teste de API (Bruno, Insomnia ou Postman), GitHub (PR para `develop`, Conventional Commits em inglês), Render (deploy do serviço) e variáveis de ambiente em `.env.example`, sem segredo.

A linguagem do serviço (Java, Python, Node ou PHP) fecha na alocação. Este guia vale para qualquer uma delas. O que muda é a ferramenta de teste e o ORM, não o contrato.

**Você pratica e aprende:**
- **CRUD completo** com validação por campo e erro padronizado do contrato.
- **Unicidade** (documento, e SKU se a regra for fixada) e como o banco ajuda a garantir.
- **Modelagem simples** de três entidades no schema `registry`.
- Teste unitário de validação e de regra de inativo.
- Evitar repetição: três recursos com o mesmo formato pedem uma estrutura reaproveitável.

**Perfil que combina:** quem gosta de modelagem, validação e de entregar um serviço limpo cedo.

**Ciclo de trabalho do serviço (valem para todos os serviços):**
1. O serviço sobe com **dados falsos** e responde o contrato (até o M2, em 17/12).
2. A **persistência real** troca o adaptador interno sem mudar rota nem esquema (entre o M2 e o M4).
3. A **integração** entre serviços entra no fluxo de confirmação da venda.
4. **Testes unitários** das regras do próprio serviço acompanham tudo isso, escritos por quem desenvolve o serviço. O QA não os substitui.
5. **Documentação das rotas** no estilo OpenAPI, gerada pelo serviço. Se divergir do HTML do contrato, vale o HTML até o Adriano publicar versão nova.

## 6. Demanda ao longo das 19 noites

O calendário tem 19 noites, das 19:00 às 22:00, na sala 206, com o Adriano. Em dezembro as noites são 08, 09, 10, 16 e 17. De 21/12 a 08/01 há recesso, sem aula. Em janeiro as noites vão de 12 a 29, de segunda a sexta. Os marcos são M1 em 08/12, M2 em 17/12, M3 em 13/01, M4 em 18/01, M5 em 20/01 e M6 em 29/01.

A escala **Alta**, **Média**, **Baixa** e **Sem demanda** é uma **estimativa** feita a partir do backlog (`10-backlog-inicial.md`), do contrato (`contracts/api.html`) e do cronograma. Não é medição. O ritmo real aparece nas primeiras noites, e o Adriano ajusta o recorte no Trello. Uma noite com carga Baixa não é noite livre: é a hora de preparar a próxima etapa, revisar PR de colega e apoiar outra frente (seção final deste guia).

### Resumo por fase

| Fase | Quando | Carga | O que acontece |
|---|---|---|---|
| Fase 1 · até o M2 | noites 1 a 5 (08, 09, 10, 16 e 17/12) | Média | Média, com pico em 16/12. Noite 2: stub com as fixtures (Maria Souza, João Lima, Padaria do Bairro, Pão francês, Café 500 g, Leite 1 L). Noite 3: modelagem dos cadastros. Noite 4 (16/12): API dos cadastros. Noite 5: M2. |
| Fase 2 · rumo ao M3 | noites 6 a 8 (12, 13 e 14/01) | Baixa a média | Persistência real nas três tabelas e validação de documento e SKU. |
| Fase 3 · fluxo e distribuição | noites 9 a 12 (15, 18, 19 e 20/01), com M4 e M5 | Baixa | Integração pelo gateway, ajustes pedidos por `sales-service` e correções do QA. |
| Fase 4 · correções e ensaio | noites 13 a 16 (21, 22, 25 e 26/01), escopo congelado | Baixa | Baixa. |
| Fase 5 · síntese | noites 17 a 19 (27, 28 e 29/01), com o M6 | Baixa a sem demanda | Sem demanda prevista nas noites 17 e 18, salvo defeito. Apoio na demonstração. |

Recesso de 21/12 a 08/01: sem aula e sem demanda prevista. O Trello, o contrato e o repositório continuam como referência para quem quiser adiantar algo.

### Noite a noite (estimativa)

| Noite | Data | Marco | Carga | O que pesa nessa noite (estimativa) |
|---|---|---|---|---|
| 1 | 08/12 (terça) | M1 | Baixa | Escolha do serviço e leitura do contrato. |
| 2 | 09/12 (quarta) |  | Média | Stub das três rotas com fixtures. |
| 3 | 10/12 (quinta) |  | Média | Modelagem dos cadastros. |
| 4 | 16/12 (quarta) |  | Alta | API dos cadastros: validação e erros do contrato. Testes unitários. |
| 5 | 17/12 (quinta) | M2 | Média | M2. Serviço responde o contrato com dados falsos. |
| 6 | 12/01 (terça) |  | Média | Persistência: `customers`, `products`, `suppliers`. |
| 7 | 13/01 (quarta) | M3 | Baixa | M3. Cliente e produto consultados pela venda. |
| 8 | 14/01 (quinta) |  | Baixa |  |
| 9 | 15/01 (sexta) |  | Baixa |  |
| 10 | 18/01 (segunda) | M4 | Baixa | M4. |
| 11 | 19/01 (terça) |  | Baixa |  |
| 12 | 20/01 (quarta) | M5 | Baixa |  |
| 13 | 21/01 (quinta) |  | Baixa |  |
| 14 | 22/01 (sexta) |  | Baixa |  |
| 15 | 25/01 (segunda) |  | Baixa |  |
| 16 | 26/01 (terça) |  | Baixa |  |
| 17 | 27/01 (quarta) |  | Sem demanda |  |
| 18 | 28/01 (quinta) |  | Sem demanda |  |
| 19 | 29/01 (sexta) | M6 | Baixa | M6. |

**Leitura honesta da curva.** Pesa **de 10 a 17/12**. Depois do M2 a carga é baixa até o fim. É um dos dois serviços com **mais folga** em janeiro. Se você prefere entregar cedo e depois ajudar quem está no pico, ele combina.

## 7. Quando sobrar fôlego

Passado o M2, o registry-service tem fôlego. O apoio mais natural:

- **`sales-service` e `inventory-service`:** são os serviços mais carregados em janeiro. Você pode pegar um cartão em acordo com o tech lead, por exemplo a consulta a cliente e produto do pedido, ou a regra de saldo.
- **`finance-service`:** o formato de serviço é parecido com o seu.
- **Cadastros (front):** testar a tela contra o serviço real.
- **QA:** montar a coleção de chamadas e os dados de teste.

Apoio é prática normal de software house: a entrega é do time. Antes de assumir um cartão de outra frente, combine com o Adriano (tech lead). O apoio fica registrado no cartão, e o dono da frente continua sendo o dono dela.

## 8. Pontos a fechar com o Adriano

- Linguagem do serviço.
- Código de erro para documento duplicado (o contrato v1 só tem `validation` com `field`). Propor ao Adriano.
- Unicidade do SKU: o cliente quer cadastro único com SKU, e o cartão R2 não fixa a regra.
- Se a entrada de estoque referencia fornecedor (R3).
