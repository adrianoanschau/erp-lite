# Frente · Back · `identity-service` (autenticação)

> Guia da frente de **Arthur**. ERP Lite · Senac Software · turma 6570. Índice de todas as frentes: `13-frentes-do-time.md`.

**Resumo.** O serviço de entrada: setup zero, convite sem senha, primeiro acesso, login e sessão. É o serviço de que todo mundo depende primeiro e o que mais mexe com segurança. Carga alta cedo e média depois.

## 1. O que esta frente entrega para a Rede Pedrini

Na Rede Pedrini **não existe cadastro público**. A equipe do atacarejo entra por convite.

- O **Marcio Pedrini** (gerente do atacarejo) é o **usuário número 1**, criado no **setup zero** do serviço: o nome e o e-mail vêm da configuração, a conta nasce **sem senha** e o link com token é devolvido pela rota protegida com chave de setup. O envio por e-mail está adiado nesta etapa.
- O Marcio abre o link, **cria a própria senha** e entra. Depois convida a **Jéssica, o Tiago e a Sandra**: cada convite devolve um link com token, e cada pessoa cria a própria senha no primeiro acesso.
- Critério de sucesso do cliente: "A equipe do atacado entra no sistema por convite, cada pessoa com a própria senha".
- Sem este serviço funcionando, nenhuma rota protegida do ERP Lite pode ser demonstrada.

## 2. O que é seu: telas, rotas e chamadas

**Chamadas do contrato (prefixo `/auth`):**

| Chamada | O que faz | Respostas |
|---|---|---|
| `POST /auth/setup` | Com `X-Setup-Key`, lê nome e e-mail da configuração, cria o primeiro usuário sem senha e devolve o link | 201; 400 `validation`; 401 `unauthorized`; 409 `setup_already_completed`; 500 `setup_configuration_error` |
| `POST /auth/login` | Recebe `email` e `password`. Devolve `accessToken` (JWT) e `tokenType` Bearer | 401 `invalid_credentials`. Usuário sem senha criada é recusado |
| `GET /auth/me` | Devolve `id`, `name`, `email` do usuário autenticado | 401 sem credencial válida |
| `POST /auth/logout` | Encerra a sessão | 204 |
| `POST /auth/invitations` | Autenticado, recebe `name` e `email`, cria o usuário **sem senha** e devolve o link com token. **Não envia e-mail** | 401 sem sessão |
| `GET /auth/invitations/{token}` | Diz se o token ainda serve | 404 se não serve (na API estática, `convite-valido` responde 200) |
| `POST /auth/invitations/{token}` | Recebe `{ "password": "..." }`, grava a senha e **invalida o token** | 204 |

**Setup zero:** `POST /auth/setup` usa `INITIAL_ADMIN_NAME`, `INITIAL_ADMIN_EMAIL` e `INITIAL_ADMIN_SETUP_KEY`. Com a chave válida e nenhum usuário, cria a conta sem senha e devolve o link. Depois de criada a primeira conta, responde 409 `setup_already_completed`. O e-mail do Resend fica adiado; quando entrar, o remetente planejado é `noreply@mail.aanschau.tech` e o Brevo é o plano B se o envio passar de 100 e-mails por dia.

**Tabela (schema `identity`):** `users` (`id`, `name`, `email`, `password_hash`). `password_hash` fica **vazio até o primeiro acesso**. O token do convite não é senha e não vai para esse campo: o serviço guarda o token até o uso.

**Erros do contrato usados aqui:** `validation`, `invalid_credentials`, `invalid_token`.

## 3. Cartões do backlog que esta frente cobre

| Cartão | O que é |
|---|---|
| A0 | Setup zero do usuário número 1 |
| A1 | Autenticar usuário |
| A2 | Consultar a sessão e encerrar |
| A3 | Proteger as rotas do cliente e dos serviços (parte do serviço: 401 sem credencial) |
| A4 | Convidar usuário |
| A5 | Criar a senha no primeiro acesso |
| C2 | Subir cada serviço com dados falsos (parte do `identity-service`) |

## 4. De quem você depende e quem depende de você

**Você depende de:**
- **Adriano:** contrato v1, gateway (valida o JWT que você emite) e **como o JWT é assinado e validado** (algoritmo e chave em variável de ambiente, nunca no repositório).
- Variáveis de ambiente do setup zero: `INITIAL_ADMIN_NAME`, `INITIAL_ADMIN_EMAIL` e `INITIAL_ADMIN_SETUP_KEY`. O Resend não é necessário nesta etapa.
- **Supabase:** schema `identity`.

**Dependem de você:**
- **Casca (front):** telas Entrar, Criar senha, Conta (Convidar e Sair). Começa na API estática e troca pelo seu serviço.
- **Gateway e todos os serviços:** rotas protegidas só funcionam com o token que você emite.
- **QA:** o login é o primeiro teste do fluxo.
- **A demonstração:** a Rede Pedrini entra no sistema por aqui.

## 5. Tecnologias e o que você pratica

**Usa:** Java 21, Spring Boot 4.2.0, Maven, um ORM, PostgreSQL (Supabase, schema `identity`, tabelas criadas pelo ORM do próprio serviço), a ferramenta de teste unitário da stack, uma ferramenta de teste de API (Bruno, Insomnia ou Postman), GitHub (PR para `develop`, Conventional Commits em inglês), Render (deploy do serviço) e variáveis de ambiente em `.env.example`, sem segredo.

O padrão vale para os cinco serviços dos alunos (item 9 fechado em 09/12/2026). O roteiro de 09/12 indica Spring Boot 4.2.0 como a versão estável e usa o Maven Wrapper para executar o serviço. O `api-gateway` permanece em Node · Fastify · TypeScript.

**Você pratica e aprende:**
- **JWT:** emissão, expiração e o que o gateway precisa para validar.
- **Senha:** hash seguro, por que o token do convite não é senha, e por que não existe usuário com senha pronta.
- **Fluxo de convite** com token de uso único.
- **Envio de e-mail transacional** (Resend) e variáveis de ambiente.
- Testes unitários de regra de segurança (login recusado sem senha, token que não serve mais).

**Perfil que combina:** quem gosta de segurança, de fluxo bem definido e de regras que precisam estar certas.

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
| Fase 1 · até o M2 | noites 1 a 5 (08, 09, 10, 16 e 17/12) | Média a alta | Pico. Noite 2: stub do login com dados falsos. Noite 3 (10/12): autenticação e primeiro fluxo de login. Noite 5 (M2): login encaminhado e serviço respondendo o contrato com fixtures. |
| Fase 2 · rumo ao M3 | noites 6 a 8 (12, 13 e 14/01) | Média | Persistência real em `identity.users`, setup zero com envio de e-mail, convite e primeiro acesso. |
| Fase 3 · fluxo e distribuição | noites 9 a 12 (15, 18, 19 e 20/01), com M4 e M5 | Média | Média, com uma noite alta (19/01). Integração pelo gateway. Noite 11 (19/01): fechar a autenticação. Noite 12: serviço publicado no Render. |
| Fase 4 · correções e ensaio | noites 13 a 16 (21, 22, 25 e 26/01), escopo congelado | Baixa | Correções pontuais. |
| Fase 5 · síntese | noites 17 a 19 (27, 28 e 29/01), com o M6 | Baixa | Apoio à demonstração. |

Recesso de 21/12 a 08/01: sem aula e sem demanda prevista. O Trello, o contrato e o repositório continuam como referência para quem quiser adiantar algo.

### Noite a noite (estimativa)

| Noite | Data | Marco | Carga | O que pesa nessa noite (estimativa) |
|---|---|---|---|---|
| 1 | 08/12 (terça) | M1 | Baixa | Leitura do guia e do contrato. |
| 2 | 09/12 (quarta) |  | Média | Stub: login, `/auth/me` e logout com dados falsos. |
| 3 | 10/12 (quinta) |  | Alta | Autenticação: contrato, primeiro fluxo de login e rotas protegidas. |
| 4 | 16/12 (quarta) |  | Média | Convite e primeiro acesso com fixtures. Testes unitários. |
| 5 | 17/12 (quinta) | M2 | Alta | M2. Serviço responde o contrato com dados falsos. Login encaminhado. |
| 6 | 12/01 (terça) |  | Média | Persistência: tabela `users`. |
| 7 | 13/01 (quarta) | M3 | Média | M3. Autenticação no fluxo ponta a ponta. |
| 8 | 14/01 (quinta) |  | Média | Setup zero e e-mail do usuário número 1. |
| 9 | 15/01 (sexta) |  | Baixa |  |
| 10 | 18/01 (segunda) | M4 | Média | M4. Fluxo principal integrado. |
| 11 | 19/01 (terça) |  | Alta | Fechar autenticação e consistência. |
| 12 | 20/01 (quarta) | M5 | Média | M5. Serviço no ambiente de demonstração. |
| 13 | 21/01 (quinta) |  | Baixa |  |
| 14 | 22/01 (sexta) |  | Baixa |  |
| 15 | 25/01 (segunda) |  | Baixa |  |
| 16 | 26/01 (terça) |  | Baixa |  |
| 17 | 27/01 (quarta) |  | Baixa |  |
| 18 | 28/01 (quinta) |  | Baixa |  |
| 19 | 29/01 (sexta) | M6 | Baixa | M6. |

**Leitura honesta da curva.** Pesa cedo e pesa no fechamento. Dezembro (09 a 17/12) é a parte mais urgente, porque todos esperam o login. Depois a carga fica média e alta de novo em 19/01. O número de tabelas é pequeno (uma), mas as regras de segurança exigem cuidado.

## 7. Quando sobrar fôlego

Passado o M2 e, de novo, depois do fechamento da autenticação (19/01), o identity-service tem fôlego. O apoio mais natural:

- **Casca (front):** tela Criar senha e Convidar, ligando ao seu serviço real. Você conhece o contrato melhor que ninguém.
- **Outros serviços:** revisar PR e escrever o teste de "401 sem credencial" nas rotas protegidas.
- **Gateway:** conversar com o Adriano sobre validação do JWT e casos de erro.
- **QA:** casos de login (senha criada, senha não criada, token usado).
- **Documentação:** passo a passo de primeiro acesso para a demonstração.

Apoio é prática normal de software house: a entrega é do time. Antes de assumir um cartão de outra frente, combine com o Adriano (tech lead). O apoio fica registrado no cartão, e o dono da frente continua sendo o dono dela.

## 8. Pontos a fechar com o Adriano

- Como o JWT é assinado e validado entre `identity-service` e gateway (combinar com o Adriano antes de 10/12).
- Prazo de validade do token e se há renovação.
- Conta e chave do serviço de e-mail.
