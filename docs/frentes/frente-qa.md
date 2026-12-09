# Frente · QA · Plano, execução e evidência

> Guia da frente para quem vai escolher a cadeira. ERP Lite · Senac Software · turma 6570. Índice de todas as frentes: `13-frentes-do-time.md`.

**Resumo.** O QA testa o fluxo como um usuário da Rede Pedrini testaria e registra o resultado de cada marco. Não escreve o código do produto, mas é a pessoa que diz se o que foi entregue funciona. Carga média, com pico de 15 a 20/01.

## 1. O que esta frente entrega para a Rede Pedrini

A Rede Pedrini só vai considerar a primeira entrega bem-sucedida se o fluxo do atacado **funcionar de ponta a ponta**, no computador e no celular. O QA é quem verifica isso antes da demonstração.

- Testa o que o **Marcio, a Jéssica, o Tiago e a Sandra** vão fazer: entrar por convite, cadastrar, dar entrada no estoque, vender com saldo, vender sem saldo, ver a conta a receber e marcar como paga.
- Dá o parecer de cada marco (M3, M4 e M5) com evidência: lista de casos, resultado, data.
- Guarda a evidência da apresentação de 29/01.

## 2. O que é seu: telas, rotas e chamadas

**O que é seu:**
- O **plano de teste do fluxo principal** (Q1), com passo, esperado e ambiente (desktop, PWA ou API) em cada caso.
- A **execução do plano nos marcos** (Q2), com registro de passou, falhou ou bloqueado, e a data.
- Os **defeitos**, abertos como cartões `bug` no Trello ou no GitHub, com passo, esperado e obtido. Reexecução depois da correção também fica registrada.

**Casos do plano (do cartão Q1):** login, cadastros, entrada de estoque, venda com saldo, venda sem saldo, lançamento financeiro e pagamento.

**Chamadas que você exercita** (contrato `contracts/api.html`): `/auth/login`, `/customers`, `/products`, `/suppliers`, `/stocks`, `/stock-movements`, `/orders` e `/orders/{id}/confirm`, `/receivables` e `/receivables/{id}/pay`. A API estática traz casos prontos: `rcv_falha`, `sem-saldo`, `convite-valido`.

**Ferramentas:** Trello, o próprio app (navegador, celular e instalador desktop), o contrato, e uma ferramenta de teste de API (Bruno, Insomnia ou Postman).

**O que não é seu:** os **testes unitários** de cada serviço ficam com quem desenvolve o serviço. O QA não os substitui.

## 3. Cartões do backlog que esta frente cobre

| Cartão | O que é |
|---|---|
| Q1 | Plano de teste do fluxo principal |
| Q2 | Executar o plano nos marcos (M3, M4 e M5) |
| Cartões `bug` | Defeitos com passo, esperado e obtido |
| Todos os cartões funcionais | O QA registra o resultado antes de o cartão ir para Concluído |
| D2 | Pacote de evidências da síntese (apoio ou acúmulo, se o Adriano combinar) |

## 4. De quem você depende e quem depende de você

**Você depende de:**
- **Contrato v1 e API estática:** base do plano em dezembro.
- **Todas as frentes:** você só testa o que já responde. Login, cadastros e estoque em 16 e 17/12. Pedido, confirmação e financeiro entre 12 e 14/01. O fluxo inteiro, a PWA e o instalador entre 15 e 20/01.
- **Casca:** PWA e instalador para testar no celular e no desktop.

**Dependem de você:**
- **Todas as frentes:** o parecer de cada marco e os defeitos reportados.
- **Adriano:** a evidência do M3, do M4 e do M5 para decidir se o marco fechou.
- **A apresentação:** o registro das rodadas alimenta o pacote de evidências.

## 5. Tecnologias e o que você pratica

**Usa:** Trello, GitHub (issues ou cartões de bug), navegador, celular, instalador desktop, uma ferramenta de teste de API (Bruno, Insomnia ou Postman), o contrato em HTML, planilha ou arquivo Markdown para registrar execuções.

**Você pratica e aprende:**
- **Planejar teste** a partir de um contrato e de critérios de aceite.
- **Escrever bom relato de defeito:** passo, esperado e obtido.
- **Testar APIs** sem depender da tela e **testar telas** sem depender do código.
- **Reteste e regressão:** repetir o caso depois da correção.
- Ler PR e critério de aceite com olhar de quem não desenvolveu aquele trecho.

**Perfil que combina:** quem tem atenção a detalhe, escreve claro e gosta de ver o produto inteiro, de ponta a ponta. Não exige programar muito, mas ajuda saber ler o contrato e as respostas da API.

## 6. Demanda ao longo das 19 noites

O calendário tem 19 noites, das 19:00 às 22:00, na sala 206, com o Adriano. Em dezembro as noites são 08, 09, 10, 16 e 17. De 21/12 a 08/01 há recesso, sem aula. Em janeiro as noites vão de 12 a 29, de segunda a sexta. Os marcos são M1 em 08/12, M2 em 17/12, M3 em 13/01, M4 em 18/01, M5 em 20/01 e M6 em 29/01.

A escala **Alta**, **Média**, **Baixa** e **Sem demanda** é uma **estimativa** feita a partir do backlog (`10-backlog-inicial.md`), do contrato (`contracts/api.html`) e do cronograma. Não é medição. O ritmo real aparece nas primeiras noites, e o Adriano ajusta o recorte no Trello. Uma noite com carga Baixa não é noite livre: é a hora de preparar a próxima etapa, revisar PR de colega e apoiar outra frente (seção final deste guia).

### Resumo por fase

| Fase | Quando | Carga | O que acontece |
|---|---|---|---|
| Fase 1 · até o M2 | noites 1 a 5 (08, 09, 10, 16 e 17/12) | Média | Noites 1 a 3 (08 a 10/12): plano do fluxo a partir do contrato. Noites 4 e 5 (16 e 17/12): testa o que já responder, ou seja, login, cadastros e estoque. |
| Fase 2 · rumo ao M3 | noites 6 a 8 (12, 13 e 14/01) | Alta | Alta nas noites 7 e 8. Noites 6 a 8 (12 a 14/01): testa pedido, confirmação e financeiro e registra o M3. |
| Fase 3 · fluxo e distribuição | noites 9 a 12 (15, 18, 19 e 20/01), com M4 e M5 | Alta | Noites 9 a 12 (15 a 20/01): rodada do fluxo inteiro, depois a PWA e o instalador. Registra o M4 e o M5. |
| Fase 4 · correções e ensaio | noites 13 a 16 (21, 22, 25 e 26/01), escopo congelado | Média | Reteste do que voltou e acompanhamento do ensaio. |
| Fase 5 · síntese | noites 17 a 19 (27, 28 e 29/01), com o M6 | Média | Acompanha o ensaio e guarda a evidência da apresentação. |

Recesso de 21/12 a 08/01: sem aula e sem demanda prevista. O Trello, o contrato e o repositório continuam como referência para quem quiser adiantar algo.

### Noite a noite (estimativa)

| Noite | Data | Marco | Carga | O que pesa nessa noite (estimativa) |
|---|---|---|---|---|
| 1 | 08/12 (terça) | M1 | Média | Leitura do contrato. |
| 2 | 09/12 (quarta) |  | Média | Plano de teste (Q1) a partir do contrato. |
| 3 | 10/12 (quinta) |  | Média | Plano: login, cadastros e entrada de estoque. |
| 4 | 16/12 (quarta) |  | Média | Testa login e cadastros no que já responder. |
| 5 | 17/12 (quinta) | M2 | Média | M2. Testa estoque. Parecer curto. |
| 6 | 12/01 (terça) |  | Média | Casos de pedido (pedido, itens, total). |
| 7 | 13/01 (quarta) | M3 | Alta | M3. Testa pedido e confirmação. Registra o M3. |
| 8 | 14/01 (quinta) |  | Alta | Testa financeiro. |
| 9 | 15/01 (sexta) |  | Média | Primeira rodada da PWA e do pacote Electron. |
| 10 | 18/01 (segunda) | M4 | Alta | M4. Rodada formal do fluxo inteiro. Registra o M4. |
| 11 | 19/01 (terça) |  | Alta | Reteste das correções. |
| 12 | 20/01 (quarta) | M5 | Alta | M5. PWA e instalador. Registra o M5. |
| 13 | 21/01 (quinta) |  | Média | Reteste do que voltou. |
| 14 | 22/01 (sexta) |  | Média | Ensaio nas duas distribuições. |
| 15 | 25/01 (segunda) |  | Média |  |
| 16 | 26/01 (terça) |  | Média |  |
| 17 | 27/01 (quarta) |  | Média | Roteiro da demonstração. |
| 18 | 28/01 (quinta) |  | Média | Ensaio da apresentação. Evidências. |
| 19 | 29/01 (sexta) | M6 | Média | M6. Evidência da apresentação. |

**Leitura honesta da curva.** Pesa de forma desigual: o QA **depende do que as outras frentes entregam**. Em dezembro a carga vem do plano, que não espera ninguém. Entre 12 e 14/01 cresce. O pico real é de **15 a 20/01**, quando todos os fluxos, a PWA e o instalador precisam de teste. Quando uma frente atrasa, a espera é sua, e a recomendação é usar essa janela para preparar o caso seguinte ou apoiar outra frente.

## 7. Quando sobrar fôlego

O QA tem janelas sem demanda, geralmente quando o que seria testado ainda não responde. O apoio mais natural:

- **Backend:** montar a coleção de chamadas na ferramenta de teste de API e ajudar a escrever casos de teste unitário a partir dos critérios de aceite.
- **Front:** testar a tela no celular e no desktop, e apontar estados de vazio, carregando e erro que faltam.
- **Documentação:** README do produto, roteiro da demonstração e pacote de evidências (D2), se o Adriano combinar o acúmulo.
- **Revisão de PR:** conferir o PR contra o critério de aceite do cartão.

Apoio é prática normal de software house: a entrega é do time. Antes de assumir um cartão de outra frente, combine com o Adriano (tech lead). O apoio fica registrado no cartão, e o dono da frente continua sendo o dono dela.

## 8. Pontos a fechar com o Adriano

- Ferramenta de teste de API que a turma adota (Bruno, Insomnia ou Postman).
- Onde o plano de teste fica (repositório ou anexo do Trello). O cartão Q1 aceita os dois.
- Se o QA acumula a documentação (D2) ou se ela fica com o tech lead.
