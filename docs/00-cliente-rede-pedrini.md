# 00 · Cliente: Rede Pedrini Supermercados & Atacado

Briefing do cliente do projeto ERP Lite (fase 2 da UC17, TDS-6570). A Rede Pedrini é um cliente fictício, criado para a simulação de fábrica de software da Senac Software. Nomes, pessoas e falas deste documento são fictícios.

## Perfil da empresa

- **Nome:** Rede Pedrini Supermercados & Atacado.
- **Origem:** empresa familiar de Canoas/RS.
- **Unidades:**
  - 4 supermercados de bairro em Canoas;
  - 1 atacarejo (cash & carry) em Sapucaia do Sul, que vende a prazo para restaurantes, lancherias e mercadinhos.
- **Fundador:** seu Valdir Pedrini.
- **Contato do projeto:** Camila Pedrini, diretora de operações. Foi ela quem contratou a Senac Software e acompanha o projeto.

## Pessoas

| Pessoa | Papel na Rede Pedrini | Relação com o ERP Lite |
|---|---|---|
| Seu Valdir Pedrini | Fundador | Dono da rede. Acompanha o resultado no fim do projeto. |
| Camila Pedrini | Diretora de operações | Contato do cliente. Contratou e acompanha o projeto, e é a referência para dúvidas de negócio. |
| Marcio Pedrini | Gerente do atacarejo de Sapucaia do Sul | Usuário. Organiza a equipe do atacado e convida as pessoas para o sistema. É o usuário número 1, criado no setup zero. |
| Jéssica Moraes | Vendedora interna do atacado | Usuária. Recebe o pedido do cliente do atacado, monta o pedido e confirma a venda. |
| Tiago Ferraz | Estoquista do atacado | Usuário. Dá entrada de mercadoria e confere o saldo por produto. |
| Sandra Luz | Financeiro do atacado | Usuária. Acompanha as contas a receber com vencimento e marca como pagas. |

Os clientes do atacado (restaurantes, lancherias e mercadinhos) não usam o sistema. Eles são cadastrados pela equipe do atacado.

## Dores atuais

1. **Cada loja, uma planilha.** Cada supermercado controla o estoque numa planilha diferente.
2. **Sem cadastro único de produto.** Não existe um SKU comum: o mesmo produto aparece com nomes diferentes.
3. **Pedidos pelo WhatsApp.** Os pedidos do atacado chegam por mensagem e precisam ser redigitados.
4. **Vencimentos que passam.** As contas a receber dos clientes do atacado vencem sem ninguém perceber.

## O que a cliente pediu

Fala fictícia, escrita para a simulação:

> "Os pedidos do atacado chegam pelo WhatsApp, cada loja tem a sua planilha de estoque e a gente só descobre que um cliente atrasou quando já passou do prazo. Preciso de um sistema único para o atacado: um cadastro de produtos, o estoque, os pedidos e as contas a receber com vencimento."
>
> Camila Pedrini, diretora de operações, Rede Pedrini

## Escopo da fase 1 do ERP Lite: o atacado

A primeira entrega do ERP Lite atende o atacarejo de Sapucaia do Sul:

- **Produtos com SKU:** um cadastro único de produtos, com código SKU.
- **Estoque:** saldo por produto, entrada, saída e bloqueio de venda sem saldo suficiente.
- **Clientes do atacado:** cadastro dos restaurantes, lancherias e mercadinhos que compram a prazo.
- **Pedidos:** pedido com itens, quantidades e total, com confirmação que baixa o estoque e gera a conta a receber.
- **Contas a receber com vencimento:** contas originadas das vendas, com data de vencimento, em aberto ou pagas.
- **Acesso por convite para a equipe do cliente:** sem cadastro público. O usuário número 1 nasce no setup zero e convida a equipe, que cria a própria senha no primeiro acesso.
- **Duas formas de uso:** app desktop em Electron, com instalador, e PWA instalável no celular.

## Fora de escopo por enquanto

- As frentes de loja dos 4 supermercados de bairro e o PDV (frente de caixa).
- Os itens já listados como fora de escopo na visão do projeto: nota fiscal, contabilidade, multiempresa e filiais, aplicativo nativo, gateway de pagamento real e BI avançado.

Esses itens só entram se a gestão do projeto reabrir o escopo por escrito, depois da entrega do fluxo principal.

## Critérios de sucesso na visão do cliente

A Rede Pedrini considera a primeira entrega bem-sucedida quando:

- [ ] Existe um único cadastro de produtos, com SKU, usado pelo atacado.
- [ ] O estoque do atacado fica num só lugar, e o pedido sem saldo suficiente é recusado.
- [ ] O pedido do cliente do atacado é registrado no sistema, sem depender do WhatsApp.
- [ ] A confirmação do pedido baixa o estoque e gera a conta a receber com vencimento.
- [ ] O financeiro consulta as contas a receber por situação e por vencimento, e marca como pagas.
- [ ] A equipe do atacado entra no sistema por convite, cada pessoa com a própria senha.
- [ ] O fluxo funciona no computador e no celular.
