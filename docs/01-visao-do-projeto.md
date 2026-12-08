# 01 · Visão do projeto

## Tema

Desenvolvimento do ERP Lite, sistema de gestão para uso comercial, com arquitetura cliente-servidor, disponível como aplicativo desktop e como PWA no celular.

A temática continua a da fase 1 da UC17, na qual a turma começou um ERP em Electron. A fase 2 começa do zero: novo planejamento, novo contrato de API, novo código. A fase 1 permanece como experiência de referência, não como base obrigatória de código.

O tema gerador do plano de curso é o desenvolvimento de um software comercial com arquitetura cliente-servidor, nas plataformas desktop, dispositivos móveis e web. Este projeto cobre as três frentes com um único cliente React: a interface web é o próprio app, o desktop sai pelo empacotamento em Electron e o mobile sai pela PWA.

## Problema

Pequenos comércios e operações de venda precisam registrar clientes, produtos e fornecedores, controlar estoque, registrar vendas e acompanhar valores a receber. Sem um sistema integrado, esses dados se perdem entre planilhas e anotações, o estoque não fecha com a venda e o financeiro não reflete o que foi vendido.

O desafio da turma é entregar um ERP que cubra esse fluxo principal, com autenticação, serviços desacoplados e um cliente único que rode no computador e no celular.

## Escopo

O produto, para ser considerado pronto, precisa cobrir:

1. Autenticação de usuários, com acesso protegido às funções do sistema. A conta nasce sem senha. No setup zero, o usuário número 1 recebe um e-mail com token e cria a senha no primeiro acesso. Os convites seguintes usam o mesmo primeiro acesso.
2. Cadastros de clientes, produtos e fornecedores (criar, listar, editar, inativar ou excluir, com validação).
3. Estoque: saldo por produto, entrada, saída e bloqueio de venda sem saldo suficiente.
4. Vendas: pedido com itens, totalização e confirmação, gerando baixa no estoque e lançamento no financeiro.
5. Financeiro: contas a receber originadas das vendas, com situação em aberto ou pago.
6. Cliente React (Vite e Tailwind) usado em duas distribuições:
   - app desktop empacotado em Electron, com instalador;
   - PWA instalável, adequada ao uso no celular.
7. Backend em microsserviços (Java, Python, Node ou PHP, à escolha), integrados pelo contrato em HTML definido pelo gerente de projetos. Cada serviço gera a documentação das próprias rotas no estilo OpenAPI. O cliente entra por um API Gateway. A sessão é JWT. Enquanto o serviço não existe, o cliente chama a API estática em JSON.
8. Cada serviço sobe primeiro com dados falsos, para a integração não depender do banco desde o primeiro dia.
9. Evidências de qualidade (plano de teste e execução) e documentação de uso, de API e de distribuição.

## Fora de escopo

Não entra nesta fase 2:

- emissão de nota fiscal, NF-e, NFC-e ou integração com SEFAZ;
- módulo completo de contabilidade, folha, fiscal ou compras avançadas;
- multiempresa, filiais e marketplace;
- aplicativo nativo iOS ou Android (a via mobile é a PWA);
- gateway de pagamento real (cartão, Pix ou boleto registrado);
- BI avançado, dashboards analíticos complexos ou relatórios fiscais;
- reaproveitamento obrigatório do código da fase 1.

Itens desta lista só entram se o professor reabrir o escopo por escrito, depois da entrega do fluxo principal.

## O que conta como pronto

O projeto está pronto para a síntese quando todos os itens abaixo forem verdadeiros:

- Existe um contrato em HTML publicado pelo gerente de projetos, e os serviços o respeitam. A documentação de rotas que cada serviço gera fica alinhada a esse HTML.
- É possível autenticar, manter a sessão e acessar apenas rotas protegidas.
- Os cadastros de clientes, produtos e fornecedores funcionam no cliente.
- Uma venda confirmada baixa o estoque e gera uma conta a receber.
- Não é possível confirmar venda sem saldo suficiente.
- Uma conta a receber pode ser marcada como paga e consultada por situação.
- O mesmo cliente React roda como app desktop (Electron, com instalador) e como PWA instalável (incluindo uso em tela de celular).
- Os serviços estão acessíveis em um ambiente combinado (local de demonstração e, se a hospedagem tiver sido fechada, também publicados).
- Há evidências de teste do fluxo principal e um documento curto de uso (como instalar, como subir, como autenticar e como percorrer o fluxo).
- Cada serviço, inclusive o `api-gateway`, tem testes unitários com boa cobertura das próprias regras.
- A síntese consegue demonstrar o fluxo completo e articular o que foi feito com o tema gerador.

Pronto não significa que todos os caminhos secundários estejam perfeitos. Significa que o fluxo principal (cadastrar · vender · baixar estoque · lançar e quitar financeiro) está demonstrável, com autenticação, nas duas formas de distribuição do cliente.

## Premissas

- O Adriano é o gerente de projetos: organiza o trabalho, cria as tarefas no Trello e define o contrato das APIs. Pode desenvolver um trecho quando uma lacuna impedir o fluxo principal.
- A turma tem 10 alunos. O professor separa a turma em equipes, em um único projeto.
- Os cargos são distribuídos por preferência dos alunos, com ajuste do professor para cobrir os cargos necessários no projeto.
- A linguagem de cada microsserviço pode variar (Java, Python, Node ou PHP), desde que o contrato da API seja o ponto de integração.
- A turma já pratica React com Vite e Tailwind, GitHub com pull request e publicação no Netlify (UC15). Banco e backend estão em andamento na UC13, com Evandro Pastorini, até 11 jan 2027.

## Restrições

- O recorte das equipes (quantas e qual frente cada uma assume) é apresentado já definido em 08/12/2026. Até lá, a arquitetura permanece a do desenho-alvo.
- O calendário desta fase 2 tem 19 noites, listadas em `03-cronograma.md`. A última é 29/01/2027.
