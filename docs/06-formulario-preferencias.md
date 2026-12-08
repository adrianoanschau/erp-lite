# 06 · Formulário de preferências

Perguntas prontas para um Google Forms. O formulário apoia a conversa de formação e a alocação de cargos. Ele **não** substitui a conversa e **não** é uma votação: o professor usa as respostas, cobre os cargos necessários e fecha a alocação com a turma.

Sugestão de título do Forms: `UC17 · Preferências de cargo · TDS-6570`.

Configurações sugeridas: coletar o nome da conta (ou o e-mail institucional, se a turma usar), uma resposta por pessoa, e avisar que as preferências serão consideradas, mas a alocação final é feita pelo professor para cobrir os cargos necessários.

## Textos de abertura (colar na descrição do Forms)

Fase 2 do Projeto Integrador: um ERP começando do zero, com cliente React (Electron e PWA) e microsserviços no backend.

Este formulário serve para eu conhecer sua preferência de cargo, sua confiança em cada escolha e a linguagem de backend com a qual você mais se sente à vontade. O projeto é um só: um ERP, com a turma separada em equipes. Eu defino o contrato das APIs. Até 8/12 fecho a divisão das equipes e a alocação dos cargos. Na abertura, apresento o resultado.

Há cargos necessários (que precisam estar cobertos) e cargos que agregam. Você escolhe três preferências, em ordem. As telas de referência saem do protótipo navegável no FigCraft. A estrutura do banco também já está definida: um PostgreSQL, com um schema por serviço. Quem for para o cliente liga as telas à API. Quem for para backend cria as tabelas do próprio serviço pelo ORM.

## Perguntas

### 1. Nome completo

- Tipo: resposta curta.
- Obrigatória.

### 2. E-mail de contato

- Tipo: resposta curta, validação de e-mail.
- Obrigatória.
- Texto de ajuda: o mesmo e-mail que você usa no GitHub e no Classroom, se possível.

### 3. Primeira preferência de cargo

- Tipo: múltipla escolha, uma opção.
- Obrigatória.
- Opções (nesta ordem, com os necessários primeiro):
  1. Dev de microsserviço (backend)
  2. Dev do cliente (frontend React)
  3. QA ou tester
  4. Tech lead
  5. Integração e API
  6. Analista de requisitos ou PO
  7. Empacotamento e distribuição (Electron, PWA e deploy)
  8. Documentação

### 4. Confiança na primeira preferência

- Tipo: escala linear, 1 a 5.
- Obrigatória.
- Rótulo 1: pouca confiança.
- Rótulo 5: muita confiança.
- Texto de ajuda: 1 significa que você ainda está começando nesse papel; 5 significa que você se sente pronto para assumir o cargo com autonomia.

### 5. Segunda preferência de cargo

- Tipo: múltipla escolha, uma opção.
- Obrigatória.
- Mesmas opções da pergunta 3.
- Texto de ajuda: escolha um cargo diferente da primeira preferência.

### 6. Confiança na segunda preferência

- Tipo: escala linear, 1 a 5.
- Obrigatória.
- Mesmos rótulos da pergunta 4.

### 7. Terceira preferência de cargo

- Tipo: múltipla escolha, uma opção.
- Obrigatória.
- Mesmas opções da pergunta 3.
- Texto de ajuda: escolha um cargo diferente das duas preferências anteriores.

### 8. Confiança na terceira preferência

- Tipo: escala linear, 1 a 5.
- Obrigatória.
- Mesmos rótulos da pergunta 4.

### 9. Linguagem de backend preferida

- Tipo: múltipla escolha, uma opção.
- Obrigatória.
- Opções:
  1. Node
  2. Python
  3. Java
  4. PHP
  5. Sem preferência
  6. Outra (descreva na pergunta 10)
- Texto de ajuda: essa resposta vale principalmente se você for para backend, integração e API ou tech lead. Mesmo em outro cargo, ela ajuda a montar as frentes.

### 10. Se escolheu "Outra" na linguagem, qual é?

- Tipo: resposta curta.
- Opcional.

### 11. Experiência que você quer que eu considere (fase 1 do PI, UC15, UC13 ou outra)

- Tipo: parágrafo.
- Opcional.
- Texto de ajuda: por exemplo, se você já trabalhou no Electron da fase 1, no React da UC15, em banco ou em API na UC13, no FigCraft ou em testes.

### 12. Observações para a conversa de formação e de cargos

- Tipo: parágrafo.
- Opcional.
- Texto de ajuda: restrições, interesse em algum módulo do ERP (cadastros, estoque, vendas, financeiro) ou qualquer informação que ajude a alocação. A formação já está definida: equipes em um único ERP.

## Depois das respostas

O professor:

1. exporta as respostas (planilha);
2. confere se cada pessoa enviou três cargos distintos e, se houver duplicata, esclarece na aula;
3. leva o mapa de preferências para a conversa de formação;
4. aloca os cargos e registra a alocação no Trello;
5. guarda a planilha junto à documentação do professor, não no repositório público do produto, se houver dados de contato.

A alocação final não precisa coincidir com a primeira preferência de todo mundo. Precisa ser explicável pela cobertura dos cargos necessários, pelas preferências e pela conversa.
