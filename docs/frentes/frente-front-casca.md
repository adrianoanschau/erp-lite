# Frente · Front · Casca do app (navegação, acesso, PWA e Electron)

> Guia da frente para quem vai escolher a cadeira. ERP Lite · Senac Software · turma 6570. Índice de todas as frentes: `13-frentes-do-time.md`.

**Resumo.** A casca é a base visual e técnica do cliente: layout, rotas, acesso, sessão e as duas formas de distribuir o app (PWA e instalador Electron). É a cadeira com dois picos de trabalho: abertura das telas em dezembro e distribuição em janeiro.

## 1. O que esta frente entrega para a Rede Pedrini

Na Rede Pedrini, o atacarejo de Sapucaia do Sul precisa de um sistema que funcione **no computador e no celular**. Quem entrega isso é a casca.

- **Marcio Pedrini** (gerente do atacarejo e usuário número 1) abre o ERP Lite pelo link do convite, cria a senha e entra. Depois convida a equipe. As telas de **Entrar**, **Criar senha** e **Conta (Convidar, tema e Sair)** são da casca.
- **Jéssica, Tiago e Sandra** usam o mesmo app no balcão (desktop) e no celular. A navegação lateral no desktop e a barra inferior no celular fazem com que cada um chegue rápido a Vendas, Estoque e Financeiro.
- A **PWA instalável** deixa o ERP Lite no celular da equipe. O **instalador Electron** coloca o app no computador do atacado.
- Critério de sucesso do cliente que passa por aqui: "O fluxo funciona no computador e no celular" e "A equipe do atacado entra no sistema por convite, cada pessoa com a própria senha".

## 2. O que é seu: telas, rotas e chamadas

**Rotas e telas do `erp-client` (arquivo `src/App.tsx`):**

| Rota | Tela | Observação |
|---|---|---|
| `/login` | Entrar | Pública. Chama `POST /auth/login` e guarda o token. |
| `/acesso/:token` | Criar senha (primeiro acesso) | Pública. `GET` e `POST /auth/invitations/{token}`. Na API estática, `convite-valido` responde 200. |
| `/` | Início | Bloco escuro de vendas e quatro indicadores, montados com dados de vendas, estoque e financeiro. Não há endpoint novo de painel. |
| `/conta` | Conta | Tema claro e escuro, Convidar (`POST /auth/invitations`) e Sair (`POST /auth/logout`). No celular abre pelo botão de pessoa na barra superior. |
| todas as rotas protegidas | Guarda de rota | Sem sessão válida, redireciona para `/login` (A3). |

**Estrutura que a casca entrega aos outros:** `Shell` (desktop com lateral de 72 px e celular com barra inferior de 5 itens), tokens de tema, componentes base em `src/components/ui/` (Botão, Campo, Cartão, Lista, Selo de situação, Estados vazio, carregando e erro, Alternador de tema) e o cliente de API (`src/api/client.ts`, que envia `Authorization: Bearer`).

**Distribuição:** PWA (`manifest.webmanifest`, service worker, HTTPS no ambiente publicado) e Electron (janela com largura mínima de 1024 px, instalador para o sistema usado na demonstração, build apontando para o gateway e não para a API estática do Vite).

**Tabelas:** nenhuma. A casca não toca em banco.

*Divisão proposta neste guia.* O backlog diz "dev do cliente para a tela de acesso e a sessão", sem dizer de qual cadeira. Este guia propõe que as telas de acesso, a sessão e a Conta fiquem com a casca, porque a guarda de rotas é parte da navegação. Se o Adriano mover alguma delas na noite de 08/12, a carga da casca em dezembro muda.

## 3. Cartões do backlog que esta frente cobre

| Cartão | O que é | Parte da casca |
|---|---|---|
| U1 | Navegação e casca do app | Tudo |
| U2 | Publicar a PWA | Tudo |
| U3 | Empacotar o Electron com instalador | Tudo |
| T4 | Completar a casca do cliente (botão de Conta no celular, alternador de tema, componentes base) | Tudo |
| T5 | Configurar Electron e PWA | Tudo |
| A1, A2, A3, A4, A5 | Autenticação | Telas de acesso, sessão, rotas protegidas, Convidar e Criar senha (proposta). O serviço é do `identity-service`. |
| D1 | Ambiente de demonstração (release) | Distribuição e passo a passo, como acúmulo da casca |

## 4. De quem você depende e quem depende de você

**Você depende de:**
- **Adriano:** contrato v1, protótipo no FigCraft (`erp-design-system.figcraft`), design system, e o **endereço do gateway antes de 15/01**, porque o build empacotado não usa a API estática.
- **`identity-service`:** para trocar o token falso por login real. Até lá, a API estática (`maria@comercio.local` com qualquer senha não vazia) atende.
- **T1 (Adriano):** a API estática passa a exigir token. Isso afeta como você testa a guarda de rotas.
- **Telas das outras cadeiras:** a PWA e o instalador só mostram o fluxo se Cadastros, Estoque e Financeiro e Pedido estiverem em `develop`.

**Dependem de você:**
- **As três outras cadeiras de front:** precisam do layout e das rotas cedo e dos componentes base (`ui/`). Por isso a casca abre um PR **cedo, só com layout e rotas**, ainda na noite de 09/12.
- **QA:** testa PWA e instalador entre 15 e 20/01.
- **A demonstração de 29/01:** roda no instalador e na PWA.

## 5. Tecnologias e o que você pratica

**Usa:** React 18, TypeScript, Vite, Tailwind 4, `react-router-dom` 6, `lucide-react`, pnpm (monorepo), Conventional Commits em inglês, GitHub (PR para `develop`).

**Ferramenta de design:** FigCraft, onde está o protótipo navegável `erp-design-system.figcraft` (referência das telas, não substituição da tela implementada). Baixar o FigCraft em https://getartcraft.com/apps/figcraft. O arquivo do protótipo está na pasta de documentos do projeto, no Drive.

**Você pratica e aprende:**
- Arquitetura de um front: layouts responsivos por largura (768 px), rotas públicas e protegidas, sessão e tratamento de 401.
- Design system aplicado: tokens, tema claro e escuro, componentes reutilizáveis.
- **PWA:** manifesto, service worker, instalação, HTTPS.
- **Electron:** processo principal, janela, empacotamento e instalador.
- Publicação (Netlify para a PWA) e variáveis de ambiente entre cliente e API.
- Revisão de PR de três colegas, porque todos usam o que você entrega.

**Perfil que combina:** quem gosta de ver o app inteiro funcionando, de CSS e responsividade, e de ferramenta de build. Pede disposição para destravar os colegas cedo.

## 6. Demanda ao longo das 19 noites

O calendário tem 19 noites, das 19:00 às 22:00, na sala 206, com o Adriano. Em dezembro as noites são 08, 09, 10, 16 e 17. De 21/12 a 08/01 há recesso, sem aula. Em janeiro as noites vão de 12 a 29, de segunda a sexta. Os marcos são M1 em 08/12, M2 em 17/12, M3 em 13/01, M4 em 18/01, M5 em 20/01 e M6 em 29/01.

A escala **Alta**, **Média**, **Baixa** e **Sem demanda** é uma **estimativa** feita a partir do backlog (`10-backlog-inicial.md`), do contrato (`contracts/api.html`) e do cronograma. Não é medição. O ritmo real aparece nas primeiras noites, e o Adriano ajusta o recorte no Trello. Uma noite com carga Baixa não é noite livre: é a hora de preparar a próxima etapa, revisar PR de colega e apoiar outra frente (seção final deste guia).

### Resumo por fase

| Fase | Quando | Carga | O que acontece |
|---|---|---|---|
| Fase 1 · até o M2 | noites 1 a 5 (08, 09, 10, 16 e 17/12) | Média a alta | Pico no começo. Noite 2: PR cedo só com layout e rotas, depois as telas Entrar, Criar senha (primeiro acesso), Início e o menu com as rotas vazias dos módulos, contra a API estática. Noite 3: sessão, guarda de rotas e Conta. Noites 4 e 5: T4 (componentes base, tema, botão de Conta no celular). |
| Fase 2 · rumo ao M3 | noites 6 a 8 (12, 13 e 14/01) | Baixa a média | A4 (Convidar) e ajustes de Início quando Vendas, Estoque e Financeiro já responderem. Bom momento para estudar PWA e Electron antes do pico. |
| Fase 3 · fluxo e distribuição | noites 9 a 12 (15, 18, 19 e 20/01), com M4 e M5 | Média a alta | Pico de distribuição. Noite 9: PWA instalável e primeiro pacote Electron de desenvolvimento. Noite 12: instalador, PWA publicada e apontamento para o gateway. Noites 10 e 11: correções do QA. |
| Fase 4 · correções e ensaio | noites 13 a 16 (21, 22, 25 e 26/01), escopo congelado | Baixa a média | Correções da PWA e do instalador, D1 (README e `.env.example`) e o ensaio nas duas distribuições (22/01). |
| Fase 5 · síntese | noites 17 a 19 (27, 28 e 29/01), com o M6 | Baixa a média | Ensaio, instalação para a demonstração e apoio ao roteiro. |

Recesso de 21/12 a 08/01: sem aula e sem demanda prevista. O Trello, o contrato e o repositório continuam como referência para quem quiser adiantar algo.

### Noite a noite (estimativa)

| Noite | Data | Marco | Carga | O que pesa nessa noite (estimativa) |
|---|---|---|---|---|
| 1 | 08/12 (terça) | M1 | Baixa | Escolha da cadeira e leitura do contrato. |
| 2 | 09/12 (quarta) |  | Alta | PR cedo só com layout e rotas. Telas Entrar, Criar senha (primeiro acesso), Início e menu com as rotas vazias dos módulos, contra a API estática. |
| 3 | 10/12 (quinta) |  | Alta | Sessão, guarda de rotas e Conta (A1, A2, A3). |
| 4 | 16/12 (quarta) |  | Média | T4: componentes base em `src/components/ui/`. |
| 5 | 17/12 (quinta) | M2 | Média | M2. Tema, botão de Conta no celular. Login encaminhado. |
| 6 | 12/01 (terça) |  | Baixa |  |
| 7 | 13/01 (quarta) | M3 | Baixa |  |
| 8 | 14/01 (quinta) |  | Média | Preparar PWA e Electron. A4 (Convidar). |
| 9 | 15/01 (sexta) |  | Alta | PWA instalável e primeiro pacote Electron. |
| 10 | 18/01 (segunda) | M4 | Média | M4. Correções apontadas pelo QA. |
| 11 | 19/01 (terça) |  | Média |  |
| 12 | 20/01 (quarta) | M5 | Alta | M5. Instalador, PWA publicada, build apontando ao gateway. |
| 13 | 21/01 (quinta) |  | Média |  |
| 14 | 22/01 (sexta) |  | Média | Ensaio nas duas distribuições. |
| 15 | 25/01 (segunda) |  | Baixa |  |
| 16 | 26/01 (terça) |  | Baixa |  |
| 17 | 27/01 (quarta) |  | Baixa |  |
| 18 | 28/01 (quinta) |  | Média | Ensaio da apresentação. |
| 19 | 29/01 (sexta) | M6 | Média | M6. Demonstração. |

**Leitura honesta da curva.** Dois picos bem definidos: **09 e 10/12** (abrir o app para os outros) e **15 a 20/01** (distribuir). Entre eles, de 12 a 14/01, a carga cai. É a frente de maior risco de calendário, porque o instalador tem data fixa (M5 em 20/01) e depende do gateway.

## 7. Quando sobrar fôlego

Entre os dois picos (12 a 14/01) e depois do M5, a casca tem fôlego. O apoio mais natural:

- **Pedido (front):** é a tela mais pesada de janeiro. A casca pode pegar o bloco escuro `SalesSummary` e o Início, que reaproveitam a lista de pedidos.
- **Cadastros e Estoque e financeiro (front):** revisar PR, ajustar estados de vazio, carregando e erro com os componentes base, e testar no celular.
- **QA:** testar a PWA e o instalador em mais de um aparelho e escrever o passo a passo de instalação.
- **Documentação:** README do produto e `.env.example` (D1).

Apoio é prática normal de software house: a entrega é do time. Antes de assumir um cartão de outra frente, combine com o Adriano (tech lead). O apoio fica registrado no cartão, e o dono da frente continua sendo o dono dela.

## 8. Pontos a fechar com o Adriano

- Quem fica com as telas de acesso, sessão e Conta (proposta acima: casca).
- Endereço do gateway antes de 15/01.
- Sistema operacional do instalador na demonstração (por exemplo, Windows). Combinar com o Adriano.
