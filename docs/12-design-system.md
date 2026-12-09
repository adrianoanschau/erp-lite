# 12 · Design system do ERP

Estado: **revisão de 03/12/2026, desenhada no protótipo nos temas claro e escuro**. O item 17 de `decisoes-em-aberto.md` segue fechado.

Este arquivo cobre só o design system. As telas do fluxo, o arquivo no FigCraft e o app React não fazem parte dele. Nome do produto: **ERP Lite** (item 11).

A marca é um quadrado de 32 px, raio 8, com a letra E em Lato Black. O nome ERP Lite ao lado da marca usa a mesma fonte. O resto da interface continua em Inter. Sobre fundo claro (a barra superior do celular) o quadrado é `action` e o E é `on-action`. Sobre fundo azul (a lateral do desktop, o painel de entrar e o de criar senha) o quadrado é branco e o E é azul, como no celular nessas telas. No celular ela aparece a 24 px, à esquerda do nome. No desktop ela fica no topo da lateral, sem o nome. A marca abre Início.

Um único sistema atende dois shells do mesmo cliente React (Vite e Tailwind):

| Shell | Onde roda | Quadro de referência |
|---|---|---|
| Desktop | Janela Electron | 1280 × 800 |
| Celular | PWA | 375 × 812 |

Marcações deste arquivo: **recomendação** é sugestão que o Adriano aceita ou troca. **em aberto** aponta pendência já registrada em `decisoes-em-aberto.md` ou listada na seção 6.

## 1. Princípios

1. **Clareza antes de decoração.** Cada elemento existe para o usuário ler, escolher ou confirmar algo.
2. **Cartões sobre fundo neutro.** A aplicação, as listas e os formulários são cartões na cor `surface` (branco no tema claro, grafite no escuro). Uma borda de 1 px e uma única sombra leve os separam do fundo.
3. **Uma ação principal por tela.** Só um botão primário visível por vez. O resto é secundário.
4. **Azul é ação.** O azul marca o que se clica ou onde se está. Sucesso e alerta aparecem somente dentro de selos.
5. **Espaço generoso, texto legível.** Corpo em 16 px, alvos de toque de 44 px, contraste mínimo de 4,5:1 no texto.
6. **Cor nunca sozinha.** Toda situação e todo erro trazem texto, não só cor.

**Fica de fora:**

| Item | Regra |
|---|---|
| Gradiente | Nenhum, em fundo, botão, texto ou gráfico. |
| Sombra | Só `shadow-card`. Nada mais forte, nada colorido, nada em botão, campo ou selo. |
| Ilustração | Nenhuma. Estados vazios e o bloco escuro usam só texto e número. |
| Terceiro tema ou tema por cliente | Só existem claro e escuro. Sem tema por módulo, por empresa ou por cor de marca. |
| Segundo bloco de destaque | Só existe um, o bloco escuro (4.8). Aparece em Vendas e no Início, nos dois temas. |
| Paleta extra | Nenhuma cor além da tabela da seção 2.1. |
| Animação decorativa | Nenhuma. Transição de cor de 150 ms e nada mais. Respeitar `prefers-reduced-motion`. |
| Vidro, textura, cantos além de 16 px | Nenhum. |

## 2. Tokens

Os nomes são em inglês e viram classes do Tailwind (`bg-canvas`, `text-ink`, `border-line`). Os valores são os mesmos nos dois shells. Cada token de cor tem um valor no tema claro e outro no escuro, com o mesmo nome: o componente usa o nome e não sabe qual tema está ativo. Por isso o cliente não usa a variante `dark:` do Tailwind.

### 2.1 Cor

| Token | Claro | Escuro | Função |
|---|---|---|---|
| `canvas` | `#F4F5F8` | `#0E1218` | Fundo da página e cabeçalho de colunas de lista. |
| `surface` | `#FFFFFF` | `#171C25` | Cartão da aplicação, cartões, campos, barras de navegação. |
| `hover` | `#F4F5F8` | `#1E2531` | Fundo de linha, botão e item de navegação com ponteiro em cima. |
| `ink` | `#111827` | `#F3F4F6` | Texto principal. |
| `ink-muted` | `#4B5563` | `#A1A9B6` | Texto secundário, linha de apoio, ícone inativo. |
| `line` | `#E5E7EB` | `#2A3140` | Divisor, borda de cartão e fundo de item pressionado. |
| `line-strong` | `#838C99` | `#6B7688` | Borda de campo e de botão secundário, trilho do alternador desligado. Atinge 3:1 contra `surface`. |
| `action` | `#2563EB` | `#2563EB` | Botão primário, foco, ícone ativo da lateral, traço de navegação, quadrado de ícone de seção, trilho do alternador ligado. |
| `action-hover` | `#1D4ED8` | `#1D4ED8` | `action` com ponteiro em cima. |
| `action-pressed` | `#1E40AF` | `#1E40AF` | `action` pressionado. |
| `on-action` | `#FFFFFF` | `#FFFFFF` | Texto e glifo sobre `action`, e polegar do alternador. |
| `action-text` | `#1E40AF` | `#93C5FD` | Texto e ícone azul sobre `action-subtle` (selos, item ativo da navegação inferior). |
| `alert` | `#B91C1C` | `#F87171` | **Só dentro de selo** (selo de erro). |
| `success` | `#15803D` | `#4ADE80` | **Só dentro de selo** (`active` e `paid`). |

O `action` e a sua escada de hover e pressionado são iguais nos dois temas, para o botão primário manter texto branco com contraste.

Tons de apoio, usados só como fundo de selo, de item selecionado e de estado desabilitado:

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `action-subtle` | `#EFF6FF` | `#172554` | Item selecionado, item ativo da navegação inferior, selos `confirmed` e `open`. |
| `alert-subtle` | `#FEF2F2` | `#2A1316` | Fundo do selo de erro. |
| `success-subtle` | `#F0FDF4` | `#10261A` | Fundo dos selos `active` e `paid`. |
| `neutral-subtle` | `#F3F4F6` | `#222937` | Selo neutro, campo e botão desabilitados, esqueleto de carregamento. |

Tokens do bloco escuro de Vendas (4.8):

| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `inverse` | `#111827` | `#080B10` | Fundo do bloco. No escuro, é o tom mais fundo da tela. |
| `on-inverse` | `#FFFFFF` | `#FFFFFF` | Frase e total. |
| `on-inverse-muted` | `#838C99` | `#9AA3B2` | Texto de apoio, se houver. |

**Contraste verificado, tema claro (WCAG, calculado):**

| Par | Razão |
|---|---|
| `ink` sobre `surface` · `canvas` · `line` | 17,74 · 16,27 · 14,33 |
| `ink-muted` sobre `surface` · `canvas` · `neutral-subtle` · `line` | 7,56 · 6,93 · 6,87 · 6,10 |
| `on-action` sobre `action` · `action-hover` · `action-pressed` | 5,17 · 6,70 · 8,72 |
| `action` sobre `surface` · `canvas` | 5,17 · 4,74 |
| `action-text` sobre `action-subtle` | 8,01 |
| `alert` sobre `alert-subtle` (selo) | 5,91 |
| `success` sobre `success-subtle` (selo) | 4,79 |
| `line-strong` sobre `surface` · `canvas` | 3,40 · 3,12 |
| `on-inverse` sobre `inverse` · `on-inverse-muted` sobre `inverse` | 17,74 · 5,22 |
| `action` sobre `inverse` (anel de foco no bloco) | 3,43 |

**Contraste verificado, tema escuro (WCAG, calculado):**

| Par | Razão |
|---|---|
| `ink` sobre `surface` · `canvas` · `line` | 15,52 · 17,06 · 11,84 |
| `ink-muted` sobre `surface` · `canvas` · `neutral-subtle` · `hover` · `line` | 7,21 · 7,93 · 6,16 · 6,50 · 5,50 |
| `on-action` sobre `action` · `action-hover` · `action-pressed` | 5,17 · 6,70 · 8,72 |
| `action` sobre `surface` · `canvas` (ícone ativo e anel de foco, mínimo de 3:1) | 3,31 · 3,63 |
| `action-text` sobre `action-subtle` | 8,15 |
| `alert` sobre `alert-subtle` (selo) | 6,31 |
| `success` sobre `success-subtle` (selo) | 9,17 |
| `line-strong` sobre `surface` · `canvas` · `hover` | 3,72 · 4,09 · 3,35 |
| `on-inverse` sobre `inverse` · `on-inverse-muted` sobre `inverse` | 19,71 · 7,75 |
| `action` sobre `inverse` (anel de foco no bloco) | 3,81 |

### 2.2 Tipografia

Uma família só, em pesos 400, 500 e 600.

| Token | Valor |
|---|---|
| `font-sans` | `"Inter Variable", ui-sans-serif, system-ui, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif` |

**Recomendação:** instalar a Inter pelo pacote `@fontsource-variable/inter`, servida junto com o app. Assim o Electron e a PWA funcionam sem internet e sem pedir fonte a terceiros. Se o Adriano preferir não adicionar dependência, a pilha de fontes do sistema acima já funciona.

Números de dinheiro e de quantidade usam `tabular-nums`. Dinheiro em reais, formato pt-BR (`R$ 1.234,56`), por `Intl.NumberFormat`.

| Papel | Tamanho / linha | Peso | Classe |
|---|---|---|---|
| Título de tela | 28 / 36 | 600 | `text-title font-semibold` |
| Linha de apoio do título | 14 / 20 | 400 | `text-sm`, cor `ink-muted` |
| Título de seção (dentro de cartão) | 18 / 28 | 600 | `text-lg font-semibold` |
| Total do bloco escuro | 28 / 36 | 600 | `text-title font-semibold tabular-nums` |
| Corpo e valor de campo | 16 / 24 | 400 | `text-base` |
| Texto principal de linha de lista, rótulo de botão | 16 / 24 | 500 | `text-base font-medium` |
| Rótulo de campo, texto de apoio, texto secundário de lista | 14 / 20 | 500 ou 400 | `text-sm font-medium` · `text-sm` |
| Selo, legenda, rótulo da navegação inferior | 12 / 16 | 500 | `text-xs font-medium` |

Valor de campo fica sempre em 16 px, inclusive no celular, para o navegador não ampliar a tela ao focar.

### 2.3 Raio, borda e sombra

| Token | Valor | Uso |
|---|---|---|
| `radius-sm` | 6 px | Esqueleto de carregamento. |
| `radius-md` | 8 px | Botão, campo, item de navegação, faixa de erro, quadrado de ícone de seção. |
| `radius-lg` | 12 px | Cartões (lista, formulário, bloco de estado), bloco escuro, menu e diálogo. |
| `radius-xl` | 16 px | Cartão da aplicação (desktop). |
| `radius-full` | 9999 px | Selo. |
| Borda padrão | 1 px | Cor `line`, ou `line-strong` em campo e botão secundário. |
| Anel de foco | 2 px, deslocado 2 px | Cor `action`. Em todo elemento interativo, com `focus-visible`. |
| `shadow-card` | Claro: `0 12px 40px rgb(17 24 39 / 0.06)`. Escuro: `0 12px 40px rgb(0 0 0 / 0.35)`. | Cartão da aplicação, cartões internos, menu e diálogo. Única sombra do sistema. |

### 2.4 Escala de espaçamento

Base de 4 px. Só estes degraus entram no cliente.

| Degrau | px | Classe | Uso típico |
|---|---|---|---|
| 1 | 4 | `p-1` | Título e linha de apoio, rótulo e ícone pequeno. |
| 2 | 8 | `p-2` | Ícone e texto, rótulo e campo, espaço entre itens da lateral. |
| 3 | 12 | `p-3` | Padding interno de campo e de faixa, ícone de seção e título. |
| 4 | 16 | `p-4` | Padding de cartão e margem da página no celular, linha de lista. |
| 6 | 24 | `p-6` | Padding de cartão no desktop, margem do cartão da aplicação, espaço entre cartões e entre blocos de formulário. |
| 8 | 32 | `p-8` | Margem do conteúdo no desktop. |
| 12 | 48 | `p-12` | Espaço entre seções. |
| 16 | 64 | `p-16` | Respiro de estado vazio. |

### 2.5 Medidas fixas

| Medida | Valor | Classe |
|---|---|---|
| Altura de controle (botão, campo, item de navegação) | 44 px | `h-11` |
| Altura mínima de linha de lista | 56 px | `min-h-14` |
| Altura do selo | 24 px | `h-6` |
| Largura da barra lateral (desktop) | 72 px | `w-18` |
| Margem do cartão da aplicação (desktop) | 24 px | `m-6` |
| Altura da barra superior (celular) | 56 px | `h-14` |
| Altura da navegação inferior (celular) | 64 px, mais a área segura | `h-16` |
| Ícone funcional (navegação, botão) | 20 px, traço único, `currentColor` | `size-5` |
| Quadrado de ícone de seção | 32 px, glifo de 16 px | `size-8` |
| Altura mínima do bloco escuro | 104 px | `min-h-26` |
| Alternador de tema | Trilho 40 × 24, polegar de 20 | `w-10 h-6` |

As classes de medida assumem Tailwind 4. No Tailwind 3, use valores entre colchetes (`min-h-[56px]`).

### 2.6 Bloco de tema para o Tailwind

**Recomendação** para o arquivo de tema do cliente. Os valores ficam em variáveis CSS, uma lista para cada tema, e o Tailwind lê as variáveis. As classes (`bg-surface`, `text-ink`) acompanham o tema sozinhas. Zerar a paleta e a sombra padrão impede cor e sombra fora do sistema.

```css
@import "tailwindcss";

:root {
  color-scheme: light;
  --canvas: #F4F5F8;
  --surface: #FFFFFF;
  --hover: #F4F5F8;
  --ink: #111827;
  --ink-muted: #4B5563;
  --line: #E5E7EB;
  --line-strong: #838C99;
  --action: #2563EB;
  --action-hover: #1D4ED8;
  --action-pressed: #1E40AF;
  --on-action: #FFFFFF;
  --action-text: #1E40AF;
  --alert: #B91C1C;
  --success: #15803D;
  --action-subtle: #EFF6FF;
  --alert-subtle: #FEF2F2;
  --success-subtle: #F0FDF4;
  --neutral-subtle: #F3F4F6;
  --inverse: #111827;
  --on-inverse: #FFFFFF;
  --on-inverse-muted: #838C99;
  --elevation-card: 0 12px 40px rgb(17 24 39 / 0.06);
}

:root[data-theme="dark"] {
  color-scheme: dark;
  --canvas: #0E1218;
  --surface: #171C25;
  --hover: #1E2531;
  --ink: #F3F4F6;
  --ink-muted: #A1A9B6;
  --line: #2A3140;
  --line-strong: #6B7688;
  --action-text: #93C5FD;
  --alert: #F87171;
  --success: #4ADE80;
  --action-subtle: #172554;
  --alert-subtle: #2A1316;
  --success-subtle: #10261A;
  --neutral-subtle: #222937;
  --inverse: #080B10;
  --on-inverse-muted: #9AA3B2;
  --elevation-card: 0 12px 40px rgb(0 0 0 / 0.35);
}

@theme inline {
  --color-*: initial;
  --color-canvas: var(--canvas);
  --color-surface: var(--surface);
  --color-hover: var(--hover);
  --color-ink: var(--ink);
  --color-ink-muted: var(--ink-muted);
  --color-line: var(--line);
  --color-line-strong: var(--line-strong);
  --color-action: var(--action);
  --color-action-hover: var(--action-hover);
  --color-action-pressed: var(--action-pressed);
  --color-on-action: var(--on-action);
  --color-action-text: var(--action-text);
  --color-alert: var(--alert);
  --color-success: var(--success);
  --color-action-subtle: var(--action-subtle);
  --color-alert-subtle: var(--alert-subtle);
  --color-success-subtle: var(--success-subtle);
  --color-neutral-subtle: var(--neutral-subtle);
  --color-inverse: var(--inverse);
  --color-on-inverse: var(--on-inverse);
  --color-on-inverse-muted: var(--on-inverse-muted);

  --font-sans: "Inter Variable", ui-sans-serif, system-ui, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;

  --text-title: 1.75rem;
  --text-title--line-height: 2.25rem;

  --radius-sm: 6px;
  --radius-md: 8px;
  --radius-lg: 12px;
  --radius-xl: 16px;

  --shadow-*: initial;
  --shadow-card: var(--elevation-card);
}
```

No escuro, só mudam as variáveis que têm valor diferente. As que não aparecem no bloco escuro (`action`, `action-hover`, `action-pressed`, `on-action`, `on-inverse`) valem as do claro. No Tailwind 3, as mesmas variáveis entram em `theme.colors` como `var(--nome)`, e as demais em `theme.fontSize`, `theme.borderRadius` e `theme.boxShadow`, sem `extend` nas cores.

### 2.7 Troca de tema

O tema é o atributo `data-theme` (`light` ou `dark`) no elemento `<html>`. A regra de escolha:

1. Sem escolha salva, vale a preferência do sistema (`prefers-color-scheme`), e o app acompanha o sistema se ela mudar.
2. Quando a pessoa usa o alternador (4.10), a escolha é salva no `localStorage` com a chave `erp-theme` (`light` ou `dark`) e passa a valer sobre o sistema.
3. O tema é aplicado antes da primeira pintura, para a tela não piscar no tema errado.

**Recomendação:** um script pequeno no `<head>` do `index.html`, antes do CSS. É um exemplo pontual, não código do produto.

```html
<script>
  (function () {
    var saved = null;
    try { saved = localStorage.getItem("erp-theme"); } catch (e) {}
    var dark = saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.dataset.theme = dark ? "dark" : "light";
  })();
</script>
```

- A troca é imediata, sem recarregar. A transição de cor de 150 ms continua valendo e respeita `prefers-reduced-motion`.
- PWA: a metatag `theme-color` acompanha o tema (`#FFFFFF` no claro, `#171C25` no escuro). O `theme_color` do `manifest.webmanifest` tem um valor só, então usa `#FFFFFF`.
- A janela do Electron lê o mesmo `data-theme`. A tela de login não tem alternador e usa a escolha salva ou o sistema.

## 3. Um sistema, dois shells

Os tokens da seção 2 são idênticos nos dois shells. O que muda é só o layout.

O shell é escolhido pela largura da janela, nunca pelo tipo de aparelho: de 768 px para cima (`md:`) vale o desktop, abaixo vale o celular. A tela de desktop não passa de 1280 px. Essa é a medida do frame, sem a margem antiga de 24 px que deixava o cartão em 1232. Uma janela mais larga não estica a tela. Em 1400 px a tela de 1280 fica alinhada à esquerda e a faixa da direita fica em branco. A página Desktop (e a escura) mostra essa situação ao lado da variação de 768, cujo frame mede 768. **Recomendação:** a janela Electron tem largura mínima de 1024 px, então ela sempre cai no shell de desktop.

O Início também está desenhado em 768 px, na própria página Desktop (e na página escura), para o tablet. A lateral de ícones continua. Abaixo de 960 px o menu não pode ficar fixo expandido, e o chevron não aparece. Os quatro indicadores passam a duas colunas, e os cartões Pedidos de hoje e Para resolver ficam um sobre o outro.

| Aspecto | Desktop (1280 × 800) | Celular (375 × 812) |
|---|---|---|
| Moldura | Página em `canvas`. O cartão `surface` ocupa a janela inteira, 1280 × 800, com `radius-xl` e `shadow-card`. A lateral continua `surface`. A área de conteúdo, à direita da lateral, é `canvas` em todas as telas, e os cartões internos são `surface` por cima. A janela não rola, o conteúdo rola dentro do cartão. | A tela inteira é a aplicação. Sem cartão externo, sem margem, sem raio. O fundo entre a barra superior e a inferior é `canvas` na tela inteira, não só na folga entre os cartões. Os cartões são `surface`. |
| Tema | Claro ou escuro pelo `data-theme`, com o alternador no menu Conta (4.10). | Igual ao desktop. |
| Navegação | Barra lateral de 72 px, só ícones, dentro do cartão da aplicação. | Navegação inferior de 64 px, com ícone e rótulo, fixa. |
| Cabeçalho da tela | Bloco de título no conteúdo: título 28 px e linha de apoio à esquerda, ação principal à direita. | Barra superior fixa de 56 px: botão de voltar (44 × 44) quando não for tela raiz, ou o texto "ERP Lite" em `text-lg font-semibold` na tela raiz, e ação opcional à direita (44 × 44). Abaixo, no conteúdo, o mesmo bloco de título (28 px e linha de apoio). A ação principal vem logo abaixo desse bloco, em largura total. |
| Margem do conteúdo | 32 px (degrau 8). | 16 px (degrau 4). |
| Área de conteúdo | 1207 × 800 (1280 menos a lateral de 72 e o fio de 1), com 1143 × 736 úteis depois da margem de 32. | 375 de largura por 692 de altura, entre as duas barras, mais as áreas seguras. |
| Padding de cartão | 24 px. | 16 px. |
| Espaço entre cartões | 24 px. | 16 px. |
| Lista | Linha com até 4 colunas e cabeçalho de colunas de 40 px. | Linha com texto principal, texto secundário e um valor ou selo à direita. Sem cabeçalho de colunas. |
| Bloco escuro (Vendas) | Em linha: frase à esquerda, total à direita. | Empilhado: frase, depois total. |
| Botões em formulário | Largura do conteúdo, alinhados à direita, primário por último. | Largura total, empilhados, primário em cima. |
| Telas sem navegação (login e criar senha) | O cartão da aplicação se divide ao meio, na vertical. A metade esquerda é um painel azul, com degradê leve de `#1D4ED8` para `#3B82F6`. Círculos em tons próximos, também com degradê leve, passam da borda e são cortados pelo painel. A marca nesse painel fica com o quadrado branco e o E azul, para não sumir no fundo. A frase é "Vendas, estoque e recebimentos." Sem foto e sem pessoa. O degradê fica só neste painel. A metade direita centraliza o cartão do formulário, largura máxima de 400. O mesmo painel entra no login, na criação de senha e nos desvios dessas telas. | O mesmo azul ocupa a tela inteira. A marca, a frase e os círculos ficam em cima. O cartão do formulário fica embaixo, por cima dos círculos. No tema escuro o azul é um pouco mais fundo (`#1E3A8A` para `#2563EB`). |
| Área segura | Não se aplica. | A navegação inferior soma `env(safe-area-inset-bottom)`. A barra superior soma `env(safe-area-inset-top)`. |

Medidas, cores, tipografia, estados e textos dos componentes da seção 4 valem sem alteração nos dois, com uma exceção: a navegação (4.6) tem um desenho para cada shell.

## 4. Componentes

Toda medida está em px e vale nos dois shells, salvo onde a seção 3 diz o contrário. Todo componente interativo tem anel de foco visível e alvo de pelo menos 44 px.

### 4.1 Botão

Medida: altura 44, padding horizontal 16, raio `radius-md`, rótulo `text-base font-medium`, largura mínima 88, espaço de 8 entre ícone e rótulo.

| Variante | Fundo | Texto | Borda | Hover | Pressionado | Desabilitado |
|---|---|---|---|---|---|---|
| Primário | `action` | `on-action` | nenhuma | `action-hover` | `action-pressed` | Fundo `neutral-subtle`, texto `line-strong` |
| Secundário | `surface` | `ink` | 1 px `line-strong` | Fundo `hover` | Fundo `line` | Fundo `neutral-subtle`, texto `line-strong`, sem borda |
| Perigo | `surface` | `ink` | 1 px `ink` | Fundo `hover` | Fundo `line` | Fundo `neutral-subtle`, texto `line-strong`, sem borda |

- **Foco:** anel de 2 px em `action`, deslocado 2 px, em todas as variantes.
- **Carregando:** mantém a largura, troca o rótulo por um círculo giratório de 20 px e fica com `aria-busy="true"`. O clique fica bloqueado.
- **Regra:** um primário por tela. O bloco escuro de Vendas não leva primário.
- **Perigo:** a cor de alerta não aparece em botão. O perigo se distingue do secundário pelo contorno `ink`, pelo rótulo explícito ("Inativar cliente") e porque sempre abre uma confirmação. O botão que confirma, dentro do diálogo, é o primário daquele diálogo.
- **Sobre o bloco escuro:** só a variante secundária, que mantém `surface` como fundo e `ink` como texto.
- **Rótulo:** verbo no infinitivo (Salvar, Cadastrar cliente, Cancelar). Sem ponto final.

### 4.2 Campo

Medida: altura 44 (área de texto: mínimo de 3 linhas), padding horizontal 12, raio `radius-md`, borda de 1 px `line-strong`, fundo `surface`, valor `text-base` em `ink`. Rótulo acima, `text-sm font-medium` em `ink`, a 8 do campo. Texto de apoio e mensagem de erro abaixo, `text-sm`, a 4 do campo.

| Estado | Aparência |
|---|---|
| Padrão | Borda `line-strong`. Marcador de texto (placeholder) em `ink-muted`, só como exemplo de formato. O rótulo nunca vira placeholder. |
| Hover | Borda `ink-muted`. |
| Foco | Borda `action` e anel de 2 px em `action`. |
| Preenchido | Igual ao padrão, com valor em `ink`. |
| Desabilitado | Fundo `neutral-subtle`, texto `ink-muted`, borda `line`. |
| Erro | Borda `alert` de 2 px, por dentro, sem mexer no layout. Abaixo, o ícone `circle-alert` do `lucide-react`, 16 px, traço `alert`, e a mensagem em `text-sm` na cor `alert`, dizendo o que corrigir ("Informe o nome do cliente."). O campo leva `aria-invalid` e a mensagem entra em `aria-describedby`. Com foco, o anel volta a `action`. |

- Campo obrigatório leva um asterisco `*` em `alert`, 4 px à esquerda do rótulo. O rótulo em si continua em `ink`, sem a palavra "obrigatório". O nome acessível do campo inclui "obrigatório".
- Campo de dinheiro e de quantidade alinha à direita e usa `tabular-nums`.
- O mesmo vale para seleção (`select`), com seta de abertura de 20 px à direita.
- Erro de envio do formulário inteiro usa a faixa descrita em 4.9.

### 4.3 Cartão

Superfície base de listas, formulários e blocos de estado.

| Propriedade | Valor |
|---|---|
| Fundo | `surface` |
| Borda | 1 px `line` |
| Raio | `radius-lg` (12) |
| Sombra | `shadow-card` |
| Padding | 24 no desktop, 16 no celular. Cartão de lista não tem padding: as linhas têm o próprio. |
| Espaço entre cartões | 24 no desktop, 16 no celular |

- Cartão não entra dentro de cartão.
- A borda fica nos dois shells. No desktop o cartão da aplicação tem a mesma cor dos cartões internos (`surface`), e cor igual com sombra leve quase não se separa sem a borda.
- **Cartão de formulário:** título de seção opcional (`text-lg font-semibold`, com ícone de seção, 4.7), campos com 24 entre blocos, ações no rodapé a 24 do último campo.
- Menu e diálogo usam a mesma receita: `surface`, borda `line`, `radius-lg`, `shadow-card`.

### 4.4 Lista

Contêiner: um cartão (4.3) sem padding, com linhas separadas por divisor de 1 px `line`. Linha: altura mínima 56, padding 16 na horizontal e 12 na vertical.

| Parte da linha | Estilo |
|---|---|
| Texto principal | `text-base font-medium`, `ink`. |
| Texto secundário | `text-sm`, `ink-muted`, abaixo do principal. |
| Valor à direita | `text-base`, `ink`, `tabular-nums`, alinhado à direita. |
| Selo | Ver 4.5, à direita do valor ou no lugar dele. |
| Seta de navegação | Seta de 20 px em `ink-muted`, só quando a linha abre outra tela. |
| Cabeçalho de colunas (só desktop) | Altura 40, fundo `canvas`, `text-sm font-medium` em `ink-muted`. |

| Estado da linha | Aparência |
|---|---|
| Padrão | Fundo `surface`. |
| Hover (só ponteiro) | Fundo `hover`. |
| Pressionada | Fundo `line`. |
| Selecionada | Fundo `action-subtle` e barra de 2 px em `action` na borda esquerda. |
| Foco | Anel de 2 px em `action`, por dentro da linha. |

Linha clicável é um elemento único e focável. Linha sem destino não mostra seta nem hover.

### 4.5 Selo de situação

Medida: altura 24, padding horizontal 8, raio `radius-full`, `text-xs font-medium`. Sem borda. Sempre com texto. É o único lugar onde `success` e `alert` aparecem.

Há quatro variantes de cor: neutra, de ação, de sucesso e de alerta. O selo recebe o valor do contrato (`status`) e o cliente traduz para rótulo e variante.

| Valor do contrato | Rótulo em pt-BR | Domínio | Fundo | Texto |
|---|---|---|---|---|
| `active` | Ativo | Cadastros | `success-subtle` | `success` |
| `inactive` | Inativo | Cadastros | `neutral-subtle` | `ink-muted` |
| `draft` | Rascunho | Vendas | `neutral-subtle` | `ink-muted` |
| `confirmed` | Confirmada | Vendas | `action-subtle` | `action-text` |
| `open` | Aberto | Financeiro | `action-subtle` | `action-text` |
| `paid` | Pago | Financeiro | `success-subtle` | `success` |

Selo de interface, fora do contrato:

| Uso | Rótulo | Fundo | Texto |
|---|---|---|---|
| Início de faixa ou bloco de erro (4.9) | Erro | `alert-subtle` | `alert` |

- Valor fora destas tabelas mostra selo neutro com o texto recebido. A tela não quebra.
- Os valores de situação seguem o item 17 de `decisoes-em-aberto.md`. Se o contrato v1 trouxer outros, o Adriano atualiza esta tabela junto com a OpenAPI.
- O rótulo é do cliente (texto de interface). O valor é do contrato.

### 4.6 Navegação

O desenho muda de um shell para o outro. No desktop, a marca fica no topo da lateral e Início é o primeiro ícone, abaixo dela. No celular, Início é o primeiro item da barra inferior.

**Itens, nesta ordem:**

| Shell | Itens |
|---|---|
| Desktop | Marca, depois Início · Clientes · Produtos · Fornecedores · Estoque · Vendas · Financeiro, e Conta ancorada na base da lateral |
| Celular | Início · Vendas · Estoque · Financeiro · Cadastros. Conta é o botão à direita da barra superior |

A navegação inferior comporta no máximo 5 itens. Histórico: a primeira redação deixava Início fora dessa barra e incluía Conta (Vendas · Estoque · Financeiro · Cadastros · Conta). Em 03/12/2026 Início entrou no lugar de Conta. No celular, Cadastros abre a escolha entre Clientes, Produtos e Fornecedores. A marca e o texto ERP Lite da barra superior também abrem Início. Na tela Início, o item Início fica ativo. Conta abre um menu (4.10) com o nome da pessoa (`/auth/me`), o alternador de tema, a ação Convidar e a ação Sair (`/auth/logout`). No desktop, Conta continua o ícone da base da lateral. No celular, o menu abre pelo botão de pessoa da barra superior.

**Desktop · barra lateral de 72 px, só ícones, e abre para 240 px.** Fundo em degradê azul, sem círculos: no claro, `#1D4ED8` para `#3B82F6`; no escuro, `#0F1F4D` para `#1E3A8A`. Fechada, não tem texto fixo. A marca ocupa o topo, numa área de 72 × 40, com quadrado branco e E azul. Cada item ocupa 72 × 44, na largura toda da lateral, com o ícone de 20 px centralizado. Itens empilhados com 8 de espaço, a partir de 24 do topo. Conta fica a 24 da base. Recolhida, a lateral não mostra chevron. Com o ponteiro sobre ela, abre em 240 px por cima do conteúdo, sem empurrar a página: a marca fica ao lado de "ERP Lite" e cada item mostra o ícone e o nome em 16 px. Nessa expansão flutuante aparece um chevron branco e estreito, perto da borda direita da lateral e inteiro dentro dela, longe da marca. Ele aponta para a direita e fixa a expansão: a lateral passa a ocupar 240 px no fluxo e o conteúdo corre ao lado. Fixo, o mesmo chevron continua perto dessa borda, aponta para a esquerda e recolhe de volta para os ícones. Sair do menu flutuante, sem fixar, volta à lateral recolhida. Abaixo de 960 px essa fixação não existe: o menu não pode ficar expandido preso, e o chevron não é mostrado. A lateral permanece só com ícones, como na variação de 768. De 960 px para cima o chevron volta na expansão flutuante, para fixar. No protótipo a abertura vale no Início dos dois temas, nas larguras a partir de 960. As outras telas ficam na lateral de ícones. O item ativo continua com a faixa branca, o ícone e o nome em azul, e a barrinha 4 px à direita da lateral. Ao lado do Início, o quadro Estados do menu mostra repouso, hover e ativo, e o ativo inclui a barrinha.

| Estado do item (lateral) | Aparência |
|---|---|
| Padrão | Sem fundo. Ícone claro (`#DBEAFE` no claro, `#BFDBFE` no escuro). |
| Hover (só ponteiro) | Faixa branca com pouca opacidade (`#FFFFFF38`) na largura toda do item. O ícone continua claro. |
| Pressionado | A mesma faixa do hover, um pouco mais opaca. |
| Ativo | Faixa branca na largura toda. O ícone fica azul (`#1D4ED8`), nunca branco. Uma barrinha azul (`#2563EB`, 4 × 32, raio 2) fica à direita da lateral, 4 px afastada, alinhada ao item. `aria-current="page"`. |
| Foco | Anel de 2 px em `action` ao redor da área de toque. |

Na lateral recolhida, sem texto, cada item precisa de nome acessível: `aria-label` com o rótulo do módulo, obrigatório. **Recomendação:** ao passar o ponteiro ou focar o item, aparece uma dica ao lado com o nome (`surface`, borda `line`, `radius-md`, `text-sm`, `shadow-card`), sem fundo escuro.

**Celular · barra superior e navegação inferior.** A barra superior (56) e a inferior (64 mais a área segura) usam fundo `surface` e borda `line` do lado de dentro. Na inferior, cada item ocupa uma fração igual da largura. O ícone fica centralizado numa área de 20 × 20, e o rótulo `text-xs font-medium` fica 4 abaixo dessa área. Assim os rótulos compartilham a mesma linha, mesmo quando o desenho do ícone é mais baixo.

| Estado do item (inferior) | Aparência |
|---|---|
| Padrão | Texto e ícone em `ink-muted`. |
| Pressionado | Fundo `line`. |
| Ativo | Fundo `action-subtle`, texto e ícone em `action-text`, peso 600, `aria-current="page"`. |
| Foco | Anel de 2 px em `action`. |

**Ícones.** O ícone é parte da navegação no desktop, então a biblioteca precisa ser escolhida. Está **em aberto** (**recomendação:** `lucide-react`). Sugestão de ícone funcional por módulo, todos de traço único:

| Módulo | Ícone sugerido (`lucide-react`) |
|---|---|
| Início | `house` |
| Clientes | `users` |
| Produtos | `package` |
| Fornecedores | `truck` |
| Estoque | `layers` |
| Vendas | `shopping-cart` |
| Financeiro | `wallet` |
| Cadastros (celular) | `folder` |
| Conta | `circle-user` |

Estoque usa `layers`, não `warehouse`: a casa do armazém ficava igual ao ícone de Início.

### 4.7 Ícone de seção

Quadrado de destaque que antecede o título de uma seção dentro de um cartão.

| Propriedade | Valor |
|---|---|
| Tamanho | 32 × 32 |
| Raio | `radius-md` (8) |
| Fundo | `action` |
| Glifo | 16 px, traço único, cor `on-action`, centralizado |
| Espaço até o título | 12 |

- Só para ícone de seção. O ícone da lateral, o de botão e o de linha de lista ficam soltos, sem quadrado.
- No máximo um por cartão. Não aparece no título de tela, em linha de lista nem dentro de botão.
- Decorativo: `aria-hidden="true"`. O título é quem informa.
- Sem estados: não é clicável.

### 4.8 Bloco escuro de Vendas

O único bloco de destaque do produto, escuro nos dois temas. Fica no topo da tela de Vendas, acima da lista, com uma frase curta e o total do dia. O Início repete o mesmo bloco, com o total e mais três números: confirmados, em rascunho e a receber.

| Propriedade | Valor |
|---|---|
| Fundo | `inverse` |
| Texto | `on-inverse` (frase e total) e `on-inverse-muted` (apoio, se houver) |
| Raio | `radius-lg` (12) |
| Padding | 24 |
| Altura mínima | 104 |
| Borda | Nenhuma no claro. No escuro, 1 px `line`, para separar o bloco do fundo. |
| Sombra, gradiente, ilustração | Nenhum |

| Parte | Estilo |
|---|---|
| Frase curta | `text-base font-medium`, até 1 linha no desktop e 2 no celular. Exemplo: "Vendas confirmadas hoje". |
| Total do dia | `text-title font-semibold tabular-nums`, em reais. Exemplo: `R$ 0,00`. |

| Estado | Aparência |
|---|---|
| Padrão | Frase e total. |
| Sem vendas no dia | Frase "Nenhuma venda confirmada hoje" e total `R$ 0,00`. |
| Carregando | Dois retângulos `radius-sm` em `on-inverse` com 10% de opacidade, nas alturas da frase e do total. `aria-busy="true"`. |
| Erro | Selo "Erro" (4.5), frase "Não foi possível carregar o total" e botão secundário "Tentar de novo". O anel de foco usa `action` com deslocamento de 2 px na cor do bloco. |

- Não leva botão primário. No desktop, o primário de Vendas fica na linha de título. No celular, logo abaixo do bloco de título e acima deste bloco.
- Fora de Vendas e do Início, resumo de módulo usa cartão comum (4.3). Não criar uma segunda cor de destaque.
- De onde vem o "total do dia" é ponto em aberto de contrato (seção 6).

### 4.9 Estados de interface

Vazio, carregando e erro aparecem dentro da área da lista ou do formulário, sempre sobre cartão. Mesmos textos e medidas nos dois shells.

**Vazio.** Bloco centralizado, padding vertical de 64, sem ilustração.

| Variante | Título (`text-lg font-semibold`) | Apoio (`text-sm`, `ink-muted`) | Botão |
|---|---|---|---|
| Sem registros | Nenhum {item} cadastrado | Cadastre o primeiro para começar. | Primário: Novo {item} |
| Busca ou filtro sem resultado | Nenhum resultado | Ajuste a busca ou os filtros. | Secundário: Limpar filtros |

Em {item}, vai o substantivo da lista (cliente, produto, fornecedor, venda, lançamento). O botão aparece só se a pessoa tem permissão para criar. Se a tela já tem um primário na linha de título, o vazio usa o secundário, para manter um primário por tela.

**Carregando.** Seis linhas de esqueleto com a mesma altura de uma linha real (56), fundo `neutral-subtle`, `radius-sm`, sem brilho em movimento. O contêiner leva `aria-busy="true"`. **Recomendação:** mostrar o esqueleto só se a resposta passar de 200 ms, para não piscar. Botão em carregamento segue a regra de 4.1.

**Erro.** Três formas:

| Forma | Onde aparece | Aparência | Texto de exemplo |
|---|---|---|---|
| Erro de campo | Abaixo do campo | Ver 4.2 | Informe o nome do cliente. |
| Erro de envio | Faixa no topo do formulário, `role="alert"`, e o campo que falhou marcado como em 4.2 | Fundo vermelho pouco saturado no claro (`#FEF2F2`, borda `#FECACA`) e mais saturado no escuro (`#991B1B`). `radius-md`, padding 12 por 16. Abre com o ícone `circle-alert` de 16 px (`alert` no claro, `on-inverse` no escuro) e segue o texto em `text-sm font-medium` na cor `ink`. A frase diz qual campo falhou. | Não foi possível salvar a quantidade. Tente de novo. |
| Erro de carregamento | Bloco no lugar da lista, centralizado, padding vertical de 64 | Selo "Erro", título `text-lg font-semibold` em `ink`, apoio `text-sm` em `ink-muted`, botão secundário | Título: Não foi possível carregar. Apoio: Verifique a conexão e tente de novo. Botão: Tentar de novo |

Mensagem de erro diz o que aconteceu e o que fazer. Não mostra código técnico nem resposta bruta da API.

**Aviso e informação.** A faixa segue a mesma medida da faixa de erro: `radius-md`, padding 12 por 16, ícone de 16 px à esquerda e texto `text-sm font-medium` em `ink`. A cor fica no fundo e no ícone. O texto não muda de cor.

| Faixa | Quando usar | Fundo e ícone | Texto de exemplo |
|---|---|---|---|
| Aviso | A pessoa pode seguir, mas precisa saber de uma consequência. `role="status"`. | Claro: fundo `#FFFBEB`, borda `#FDE68A`, ícone `triangle-alert` em `#B45309`. Escuro: fundo `#78350F`, sem borda, ícone em `#FDE68A`. | Esta saída deixa o saldo abaixo do mínimo. |
| Informação | Confirma o que aconteceu, sem pedir correção. `role="status"`. | Claro: fundo `#EFF6FF`, borda `#BFDBFE`, ícone `info` em `#1D4ED8`. Escuro: fundo `#1E3A8A`, sem borda, ícone em `#DBEAFE`. | O convite foi enviado. A pessoa cria a senha pelo link. |

Aviso e informação não usam a borda de campo nem o asterisco. Isso continua só no erro.

**Diálogo.** Uma decisão por vez, nos dois shells. O fundo atrás escurece. O cartão usa a receita de 4.3: `surface`, borda `line`, `radius-lg`, `shadow-card`, padding 24. Largura 360 no desktop. No celular, a mesma receita com 16 de margem nas laterais.

| Parte | Conteúdo |
|---|---|
| Título | `text-lg font-semibold` em `ink`. Diz a decisão. |
| Texto | `text-sm` em `ink-muted`, a 16 do título. Diz a consequência. |
| Faixa | Só quando a decisão carrega um aviso. A faixa de aviso entra entre o texto e os botões. |
| Ações | Alinhadas à direita, com 12 entre elas. Cancelar é o botão secundário, à esquerda. O botão que confirma é o primário daquele diálogo, à direita. |

Três usos:

| Uso | Botões | Exemplo |
|---|---|---|
| Confirmação | Cancelar e Confirmar | Confirmar o pedido 1042? O estoque será baixado e a conta a receber será criada. |
| Atenção | Cancelar e o verbo da ação | Inativar a Padaria do Bairro? Ela deixa de aparecer nas vendas novas. O histórico permanece. A faixa avisa que os pedidos já feitos continuam. |
| Informação | Só Entendi | Convite enviado. A pessoa recebe um link para criar a senha. |

O botão que confirma não usa `alert`. Perigo continua no contorno `ink` fora do diálogo. Dentro dele, quem confirma é o primário.

### 4.10 Alternador de tema

Linha dentro do menu Conta (4.6), nos dois shells. Nome no código: `ThemeToggle`. Escolhe entre o tema claro e o escuro (2.7).

O menu Conta tem, de cima para baixo: o nome da pessoa (`text-base font-medium`) e o e-mail (`text-sm`, `ink-muted`), com padding 16, um divisor de 1 px `line`, a linha do alternador, outro divisor, a ação Convidar, outro divisor e a ação Sair. Largura mínima de 240. No celular o menu mede 260 e abre alinhado à direita, logo abaixo da barra superior. O botão que o abre tem 40 × 40, raio 8 e o ícone `circle-user`. Com o menu fechado, o ícone fica em `ink-muted`. Com o menu aberto, o botão usa fundo `action-subtle` e ícone `action-text`. O menu segue a receita de 4.3.

| Parte | Medida e estilo |
|---|---|
| Linha | Altura mínima 44. O rótulo e o interruptor ficam juntos, com 16 entre eles. A linha não ocupa a largura do cartão. |
| Ícone | `moon`, 20 px, `ink-muted`, a 12 do rótulo. |
| Rótulo | "Tema escuro", `text-base`, `ink`. |
| Interruptor | 16 px à direita do rótulo. A linha acompanha o conteúdo e não estica até a borda do cartão. Trilho 40 × 24 com `radius-full`. Polegar circular de 20, cor `on-action`, com 2 de folga em cada lado. |

| Estado | Aparência |
|---|---|
| Desligado (tema claro) | Trilho `line-strong`, polegar à esquerda. |
| Ligado (tema escuro) | Trilho `action`, polegar à direita. |
| Hover (só ponteiro) | Fundo da linha em `hover`. |
| Pressionado | Fundo da linha em `line`. |
| Foco | Anel de 2 px em `action`, por dentro da linha. |

- Acessibilidade: `role="switch"` com `aria-checked`, nome acessível "Tema escuro", Espaço e Enter alternam.
- O polegar desliza em 150 ms e fica parado com `prefers-reduced-motion`.
- O estado inicial reflete o tema ativo, que vem da escolha salva ou do sistema.
- O alternador só existe dentro do menu Conta. A tela de login não tem.
- Não há opção "Sistema" separada. O alternador tem dois estados.

## 5. Quem mantém o quê

### 5.1 O dev do cliente mantém

| Item | O que inclui |
|---|---|
| Tokens e tema | O bloco de tema da seção 2.6, com os dois temas, e a regra de troca da seção 2.7. Nenhuma cor, tamanho, raio ou sombra fora dele. Sem hexadecimal solto em componente e sem `dark:` nas classes. |
| Componentes base | Botão (3 variantes), campo e seleção, cartão, lista, selo de situação, ícone de seção, itens de navegação, alternador de tema. |
| Bloco escuro | O componente de Vendas (4.8), com os quatro estados. |
| Casca da aplicação | Shell de desktop (cartão da aplicação e lateral de ícones) e shell de celular (barra superior e inferior), trocados por largura. |
| Estados de interface | Bloco vazio, esqueleto de carregamento, faixa de erro e bloco de erro. |
| Tradução de situação | A tabela da seção 4.5: valor do contrato para rótulo e variante. |
| Textos de interface | Rótulos, nomes acessíveis da navegação, mensagens de vazio e de erro, em pt-BR. |

**Recomendação de nomes** para o código (identificadores em inglês, caminhos sujeitos à estrutura que a turma adotar): tema em `src/styles/theme.css`, componentes em `src/components/ui/` (`Button`, `Field`, `Select`, `Card`, `List`, `StatusBadge`, `SectionIcon`, `NavItem`, `EmptyState`, `LoadingRows`, `ErrorNotice`, `ThemeToggle`), o bloco de Vendas como `SalesSummary` (nome específico, para não virar componente genérico) e os shells em `src/layouts/` (`DesktopShell` com `SideNav`, `MobileShell` com `TopBar` e `BottomNav`).

Mudança em token ou em componente base passa pelo Adriano e se registra neste arquivo. Componente novo só entra se a seção 4 ganhar a especificação dele.

### 5.2 O dev do cliente liga ao contrato

O cliente não inventa dado. Os campos exatos saem do contrato em HTML, que o Adriano deixa pronto antes de 08/12/2026 e apresenta nessa abertura. A coluna "A lista mostra" é hipótese de trabalho até essa publicação.

| Módulo | A lista mostra (hipótese) | Selo de situação | Estados de interface ligados ao contrato |
|---|---|---|---|
| Clientes | Identificação e contato do cliente | `active` · `inactive` | Vazio, carregando e erro da lista. Erros de campo e de envio no cadastro. |
| Produtos | Identificação do produto e preço | `active` · `inactive` | Igual a clientes. |
| Fornecedores | Identificação e contato do fornecedor | `active` · `inactive` | Igual a clientes. |
| Estoque | Produto e saldo, com número alinhado à direita | Nenhum (saldo em número) | Vazio, carregando e erro da lista. Erro de envio na movimentação. |
| Vendas | Número da venda, cliente e valor total. No topo, o bloco escuro com o total do dia. | `draft` · `confirmed` | Vazio, carregando e erro da lista e do bloco escuro. Erros de campo e de envio no pedido. |
| Financeiro | Lançamento, vencimento e valor | `open` · `paid` | Vazio, carregando e erro da lista. Erro de envio na baixa. |
| Autenticação | Não há lista | Nenhum | Erro de campo e de envio no login. Sessão obtida por `/auth/login`, `/auth/logout` e `/auth/me`, conforme o contrato. |

Início não é módulo nem serviço. A área de conteúdo de todas as telas usa `canvas` e os cartões usam `surface`, para o cartão não sentar em outro branco. No Início isso já valia. Em 03/12/2026 passou a valer nas demais. No desktop, a ordem é o bloco escuro, quatro indicadores (vendas de hoje, rascunho, menor saldo, a receber) e dois cartões: Pedidos de hoje e Para resolver. No celular, o bloco escuro e os quatro indicadores. Cada indicador leva um círculo de 32 px em `action` com o ícone em `on-action`. O cliente monta esses números a partir de vendas, estoque e financeiro. Não há gráfico, ilustração, calendário nem endpoint novo de painel. O botão primário é Novo pedido.

Regras da ligação:

1. Cada serviço sobe primeiro com dados falsos. O cliente consome o contrato desde o primeiro dia e não muda de componente quando o serviço real entrar.
2. O cliente guarda o valor do contrato (`active`, `paid`) e só traduz para o rótulo na hora de exibir.
3. O estado de interface (vazio, carregando, erro) vem da resposta da chamada, não de dado inventado no cliente.
4. Campo novo no contrato não vira cor nova nem componente novo. Usa os que já existem.
5. O total do dia do bloco escuro é hipótese: soma das vendas `confirmed` do dia, no fuso America/Sao_Paulo. Se vem pronto do serviço ou se o cliente soma a lista, é decisão do contrato.

## 6. Cobertura do item 17 e pontos em aberto

Este arquivo responde aos cinco pontos do design system do item 17, na ordem:

| Ponto do item 17 | Onde está |
|---|---|
| 1. Nome do produto | Abertura: **ERP Lite** (item 11). |
| 2. Cor de fundo, de ação e de alerta | Seção 2.1. |
| 3. Tipografia | Seção 2.2. |
| 4. Raio, borda e espaçamento | Seções 2.3 e 2.4. |
| 5. Componentes e situações | Seção 4. |

As orientações do protótipo (telas, cliques, desvios e a divisão do dev) fecharam em 03/12/2026, no item 17. A seção 5 é o mapa do que o dev mantém e do que liga ao contrato. No mesmo dia as páginas Desktop e Celular do FigCraft foram refeitas nesta revisão, no tema claro, com o alternador desligado. As páginas Desktop escuro e Celular escuro repetem as mesmas telas e os mesmos fluxos no tema escuro, com o alternador ligado e o bloco de Vendas com borda `line`. No mesmo dia entrou a tela Início nas quatro páginas: é a primeira depois do login, com quatro cartões e sem gráfico.

Para o Adriano decidir ao aceitar ou ajustar:

1. **Fonte:** Inter servida com o app, ou pilha de fontes do sistema.
2. **Ícones:** biblioteca (recomendação: `lucide-react`) e os ícones da tabela de 4.6. Com a lateral só de ícones, deixou de ser opcional.
3. **Dicas na lateral:** nome acessível é obrigatório. A dica visual ao passar o ponteiro é recomendação.
4. **Cinco itens da navegação inferior** do celular: Início · Vendas · Estoque · Financeiro · Cadastros. Cadastros agrupa Clientes, Produtos e Fornecedores. Conta saiu dessa barra em 03/12/2026 e ficou no botão da barra superior.
5. **Janela Electron** com largura mínima de 1024 px.
6. **Controles de 44 px** também no desktop. Se o Adriano preferir 40 px lá, é uma diferença de medida e precisa de nova linha na seção 3.
7. **Sucesso e alerta.** O asterisco de obrigatório, a borda do campo com erro, o ícone `circle-alert` e a frase de erro usam `alert` (4.2). O selo "Erro" também. O botão de perigo continua contorno `ink`. A faixa de erro de envio continua com texto `ink` e o selo "Erro". Se o Adriano quiser vermelho no botão de perigo, reabre a regra e volta `alert-hover` e `alert-pressed`.
8. **Fundo da área de conteúdo.** Decidido em 03/12/2026: a área de conteúdo é `canvas` nas duas cascas e nos dois temas. A lateral e o cartão da aplicação continuam `surface`. Os cartões internos continuam `surface`, com a borda de 1 px. Histórico: a área de conteúdo do desktop era `surface`, igual aos cartões, e o `canvas` ficava só no Início.
9. **Barra superior do celular** sem título de tela, que fica no bloco de 28 px do conteúdo.
10. **Total do dia** no contrato: campo pronto ou soma no cliente (5.2, regra 5).
11. **Tema escuro:** entra nesta revisão, com alternador em Conta. Substitui a decisão anterior de deixá-lo fora desta fase. Registrado no item 17 em 03/12/2026. O protótipo tem as duas versões: claro com o alternador desligado, escuro com o alternador ligado.
12. **Dois estados ou três:** o alternador tem claro e escuro. Uma opção "Sistema" para voltar a seguir o sistema pede um seletor de três estados.
13. **Bloco de Vendas no escuro:** `inverse` fica mais fundo que a tela e ganha borda `line`. Se o Adriano preferir um bloco mais claro que os cartões no tema escuro, muda só o valor de `inverse`.

Revisão de 03/12/2026 sobre a primeira proposta do mesmo dia: fundo `canvas` de `#F7F8FA` para `#F4F5F8`, cartão da aplicação com `radius-xl` e `shadow-card`, lateral do desktop de 240 px com texto para 72 px só com ícones, título de tela de 24 para 28 px com linha de apoio, cartões com sombra, ícone de seção, bloco escuro de Vendas, e `alert` e `success` restritos a selos. A sombra `shadow-overlay` foi substituída por `shadow-card`.

Revisão no mesmo dia, depois da anterior: tema escuro com alternador (2.7 e 4.10), valores claro e escuro por token e seis tokens novos (`hover`, `on-action`, `action-text`, `inverse`, `on-inverse`, `on-inverse-muted`). Antes, o tema escuro estava fora desta fase.

O protótipo no FigCraft usa esta revisão nos temas claro e escuro.
