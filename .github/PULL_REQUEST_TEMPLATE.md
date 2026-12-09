## Resumo

<!-- 2 a 5 bullets do que mudou e por quê. Em inglês nos commits; aqui pode ser pt-BR. -->

-

## Issue

<!-- Obrigatório: ligue a issue do Project. Use Closes só quando este PR completa o aceite do cartão. -->

- Issue: #
- Fecha a issue neste merge? `Closes #` / `Fixes #` / só referencia (`Refs #`)

## Como testar

<!-- Passos que o revisor consegue repetir no PC. -->

1.
2.
3. Resultado esperado:

## Checklist (obrigatório)

- [ ] Base do PR é `develop` (feature) ou este PR é a release `develop` → `main`
- [ ] Branch em inglês no padrão do repo (`feature/...`, `fix/...`, `docs/...`, `chore/...`)
- [ ] Commits em Conventional Commits **em inglês** (sem acento / palavra de português na mensagem)
- [ ] Título do PR no mesmo espírito (`feat: ...`, `fix: ...`, `docs: ...`), não o nome cru da branch
- [ ] Issue citada no corpo (`Closes #N`, `Fixes #N` ou `Refs #N`)
- [ ] Um único dono na issue; este PR é da sua frente/cadeira
- [ ] Sem segredos (`.env`, tokens, senhas, chaves)
- [ ] Contrato (`contracts/api.html` / `mock/`) **não** foi alterado, ou a mudança foi combinada com o Adriano (C3 + `contracts/CHANGELOG.md`)
- [ ] `Como testar` preenchido com passos reais

### Se for frontend (`apps/erp-client`)

- [ ] Segue o design system (`docs/12-design-system.md` / tokens), sem cor ou espaçamento inventado “no olho”
- [ ] Telas em página própria e rota atualizada quando couber
- [ ] Contra a API estática enquanto o gateway/serviço daquele módulo não estiver no ar
- [ ] Estados de carregamento / vazio / erro tratados no recorte desta entrega

### Se for backend (`services/...`)

- [ ] Honra o contrato (`contracts/api.html`): caminho, verbos, campos e erros
- [ ] README do serviço com como rodar e quais rotas atende
- [ ] OpenAPI/Swagger do serviço atualizado (ou nota explícita do que ainda falta)
- [ ] Fixtures/dados falsos previsíveis; sem depender de banco se o cartão for stub/C2/IMPL
- [ ] Teste(s) do que você implementou nesta entrega (mesmo que mínimos)

### Se for QA / docs

- [ ] Arquivo ou link da evidência indicado (plano, parecer, print)
- [ ] Passo, esperado e ambiente claros quando for caso de teste

## Pontos de atenção

<!-- Marque o que se aplica. Não apague a lista: use [x] ou deixe [ ]. -->

- [ ] Há limitação consciente nesta entrega (ex.: sem guard de rota, sem POST ainda, só scaffold). Descreva abaixo.
- [ ] Dependência de outro PR ou issue ainda aberta. Qual?
- [ ] Mudança que afeta outra frente (contrato, casca, gateway). Quem precisa saber?

**Limitação / dependência (se houver):**

-

## Revisores

O merge em `develop` pede aprovação do Adriano e mais uma pessoa com escrita. O autor não aprova o próprio PR.
