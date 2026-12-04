const SCREEN_NAMES =
  /\b(clientes|produtos|fornecedores|estoque|vendas|financeiro|in[ií]cio|cadastros|conta)\b/gi

const PORTUGUESE = new Set(
  `
  ao aos da das de dos em na nas nos numa num para pra pro
  pela pelas pelo pelos com sem um uma nao que
  este esta estes estas esse essa isso isto
  tambem ja mais quando onde como porque
  sobre entre apos antes depois ainda somente apenas
  todos todas outro outra outros outras novo nova novos novas
  seu sua seus suas meu minha ele ela eles elas voce
  aqui ali muito pouco bem mal sim entao ate ou mas pois
  cada qualquer algum alguma nenhum nenhuma todo toda
  nessa nesse neste nesta duma dum

  adiciona adicionar adicione corrige corrigir corrija
  remove remover remova atualiza atualizar atualize
  cria criar crie ajusta ajustar ajuste
  implementa implementar implemente configura configurar
  recusa recusar recuse inclui incluir inclua
  altera alterar altere melhora melhorar melhore
  documenta documentar documente formata formatar formate
  evita evitar evite impede impedir permite permitir permita
  usa usar faz fazer faca deixa deixar deixe
  passa passar troca trocar troque renomeia renomear renomeie
  exclui excluir exclua apaga apagar apague
  salva salvar salve valida validar valide
  testa testar teste inicia iniciar inicie
  finaliza finalizar organiza organizar
  definir defina aplica aplicar aplique
  instala instalar instale refatora refatorar refatore
  descreve descrever descreva exige exigir
  mostra mostrar mostre oculta ocultar esconde esconder
  alinha alinhar alinhe centraliza centralizar
  aumenta aumentar diminui diminuir reduz reduzir reduza
  conserta consertar arruma arrumar trata tratar
  resolver resolva bloqueia bloquear libera liberar libere
  habilita habilitar desabilita desabilitar
  conecta conectar separa separar junta juntar
  divide dividir extrai extrair substitui substituir
  reescreve reescrever reverte reverter ignora ignorar
  marca marcar publica publicar envia enviar
  recebe receber busca buscar carrega carregar
  baixa baixar sobe subir clona clonar
  lista listar filtra filtrar ordena ordenar
  commita commitar garante garantir manter mantem
  verifica verificar checa checar confere conferir
  calcula calcular exibe exibir abre abrir fecha fechar
  ler escreve escrever muda mudar coloca colocar
  tira tirar poe retorna retornar devolve devolver
  lanca cadastra cadastrar autentica autenticar
  desloga deslogar loga logar

  tela telas botao usuario senha saldo mensagem codigo
  arquivo arquivos pasta pastas campo campos erro erros
  fluxo venda cliente cadastro cabecalho titulo pagina
  validacao autenticacao descricao acesso primeiro
  `
    .trim()
    .split(/\s+/),
)

function findPortuguese(text) {
  const stripped = text.replace(SCREEN_NAMES, " ")
  const looseAnd = /(?:^|\s)e(?:\s|$)/i.exec(stripped)
  if (looseAnd) return "e"

  const tokens = stripped.toLowerCase().match(/[a-zà-ÿ]{2,}/g) ?? []
  for (const token of tokens) {
    if (!PORTUGUESE.has(token)) continue
    if (token === "com" && !/(?<![\w.])com(?![\w])/i.test(stripped)) continue
    return token
  }

  if (/[áàâãéêíóôõúüç]/i.test(stripped)) return "acento"
  return null
}

const englishOnly = {
  rules: {
    "english-only": (parsed) => {
      const text = [parsed.header, parsed.body].filter(Boolean).join("\n")
      const found = findPortuguese(text)
      if (!found) return [true]
      const detail =
        found === "acento" ? "sem acentos" : `encontrado: "${found}"`
      return [
        false,
        `escreva o commit em inglês, ${detail}. Exemplo: feat: add the customer list`,
      ]
    },
  },
}

export default {
  extends: ["@commitlint/config-conventional"],
  plugins: [englishOnly],
  rules: {
    "english-only": [2, "always"],
  },
}
