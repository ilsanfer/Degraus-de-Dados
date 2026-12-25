export const PAPEIS_INDICADOR = new Set([
  "pv-trilha",
  "pv-arco",
  "pm-trilha",
  "pm-arco",
  "pa-arco",
  "par-arco",
  "morte-filtro",
  "iniciativa-chevron",
]);

export interface MarcaIndicador {
  tokenId: string;
  papel: string;
  assinatura: string;
}

/**
 * Item nosso (tem nossa chave de metadados) mas com papel desconhecido,
 * antigo (ex.: "morte-caveira", removido na v0.1.4) ou marca malformada:
 * é lixo de versão anterior e deve ser apagado na reconciliação, nunca
 * entrar no mapa de existentes (onde poderia escapar da limpeza).
 */
export function marcaObsoleta(marca: unknown): boolean {
  if (!marca || typeof marca !== "object") return true;
  const m = marca as Partial<MarcaIndicador>;
  if (typeof m.tokenId !== "string" || !m.tokenId) return true;
  if (typeof m.papel !== "string" || !PAPEIS_INDICADOR.has(m.papel)) return true;
  if (typeof m.assinatura !== "string" || !m.assinatura) return true;
  return false;
}

/**
 * Combinador de impressão em hash (auditoria de leveza v0.11.3):
 * antes as partes eram ordenadas e juntadas numa string longa a
 * cada evento, em cada contexto aberto (fundo, painel, 3 editores)
 * a cada evento. Agora cada parte vira dois
 * hashes de 32 bits (FNV-1a e djb2) combinados sem ordem (soma +
 * xor + contagem: duplicata conta, ordem não importa), sem guardar
 * nem ordenar string nenhuma. Igualdade continua significando
 * "nada relevante mudou" com a mesma semântica de campos; colisão
 * exigiria bater nos dois hashes e nas duas combinações.
 */
export function criarCombinadorImpressao(): {
  adicionar: (parte: string) => void;
  resultado: () => string;
} {
  let somaA = 0; let xorA = 0; let somaB = 0; let xorB = 0; let n = 0;
  return {
    adicionar(parte: string) {
      let a = 0x811c9dc5;
      let b = 5381;
      for (let i = 0; i < parte.length; i++) {
        const c = parte.charCodeAt(i);
        a = Math.imul(a ^ c, 0x01000193);
        b = (Math.imul(b, 33) ^ c) | 0;
      }
      somaA = (somaA + a) | 0; xorA ^= a;
      somaB = (somaB + b) | 0; xorB ^= b;
      n += 1;
    },
    resultado() {
      return [n, somaA, xorA, somaB, xorB]
        .map((v) => (v >>> 0).toString(36)).join(".");
    },
  };
}

/**
 * Impressão digital barata dos itens (leveza v0.11.0): só os campos
 * que mudam desenho/decisão, sem JSON.stringify dos metadados
 * inteiros (a ficha com textos de talentos/notas/RP era serializada
 * a cada evento, em cada contexto aberto).
 *
 * - Indicador nosso: id + token/papel/assinatura. O anexo acompanha
 *   o token ao mover (posição fora) — mover não dispara loop.
 *   Apagar um indicador na mão muda a impressão e a reconciliação
 *   o recria.
 * - Balão de talento: fora (consequência; órfão é limpo na próxima
 *   passagem relevante, ex.: apagar o token).
 * - Token Character (ou com recursos/ficha em qualquer camada):
 *   id, camada, nome, visível, escala, rotação, retrato, recursos
 *   (números + dono) e os campos pequenos da ficha que aparecem
 *   fora dela (identidade, tipo/categoria, N/XP, identidade
 *   ancestralidade/origem/profissão, atributos, exaustão).
 *   POSIÇÃO fica fora de propósito: mover/arrastar token não muda
 *   desenho nenhum (anexo acompanha; pílulas do editor são
 *   reancoradas por checagem própria no fundo) e era o que fazia
 *   cada quadro do arrasto reconciliar/redesenhar tudo.
 * - Textos da ficha (talentos, equipamentos, notas, RP, riquezas)
 *   ficam fora: editar texto não reconcilia indicadores nem
 *   redesenha iniciativa/editor. Quem precisa ver edição de outro
 *   cliente é a ficha ABERTA — o painel passa `tokenFichaId` e só
 *   a ficha desse token entra inteira na impressão.
 * - Item irrelevante (prop do mapa, desenho, luz do Owlbear...):
 *   só id+camada. Mover/renomear/estilizar prop não muda a
 *   impressão e a passagem inteira é pulada; apagar ou mudar de
 *   camada muda (participante sumido/camada continuam detectados).
 */
interface ChavesImpressao {
  indicador: string;
  recursos: string;
  ficha: string;
  balao: string;
}

const chavesImpressao = (chaveIndicador: string): ChavesImpressao => {
  const base = chaveIndicador.replace(/\/indicador$/, "");
  return {
    indicador: chaveIndicador,
    recursos: `${base}/recursos`,
    ficha: `${base}/ficha`,
    balao: `${base}/balao-talento`,
  };
};

/** Parte de um item na impressão; null = item fora (balão). */
function parteImpressaoItem(
  item: Record<string, unknown>,
  chaves: ChavesImpressao,
  tokenFichaId: string | null | undefined,
): string | null {
  const metadados = (item.metadata ?? {}) as Record<string, unknown>;
  const marca = metadados[chaves.indicador] as
    Partial<MarcaIndicador> | undefined;
  if (marca) {
    return ["i", String(item.id), String(marca.tokenId ?? ""),
      String(marca.papel ?? ""), String(marca.assinatura ?? "")].join("|");
  }
  // Balão de talento: fora (consequência). Chave direta, sem
  // Object.keys().some() alocando a lista de chaves por item.
  if (metadados[chaves.balao]) return null;
  const recursos = metadados[chaves.recursos] as
    Record<string, unknown> | undefined;
  const ficha = metadados[chaves.ficha] as
    Record<string, unknown> | undefined;
  if (item.layer !== "CHARACTER" && !recursos && !ficha) {
    return ["x", String(item.id), String(item.layer)].join("|");
  }
  const escala = item.scale as { x?: number; y?: number } | undefined;
  const imagem = item.image as { url?: string } | undefined;
  const atributos = (ficha?.atributos ?? {}) as Record<string, unknown>;
  return [
    "t", String(item.id), String(item.layer), String(item.name ?? ""),
    item.visible ? "1" : "0",
    escala ? `${escala.x},${escala.y}` : "",
    String(item.rotation ?? 0),
    String(item.createdUserId ?? ""),
    imagem?.url ?? "",
    recursos
      ? [recursos.pv, recursos.pvMax, recursos.pm, recursos.pmMax,
         recursos.pa, recursos.paMax, recursos.par, recursos.parMax,
         recursos.donoId ?? ""].join(",")
      : "",
    ficha
      ? [ficha.id ?? "", ficha.tokenId ?? "", ficha.tipo ?? "",
         ficha.categoria ?? "", ficha.nivel ?? "", ficha.xp ?? "",
         ficha.ancestralidade ?? "", ficha.origem ?? "",
         ficha.profissao ?? "", atributos.FOR ?? "", atributos.DES ?? "",
         atributos.INT ?? "", atributos.VON ?? "",
         ficha.exaustao ?? ""].join(",")
      : "",
    // Ficha aberta no painel: só ela entra inteira, para edição
    // de texto de outro cliente aparecer sem serializar todas.
    tokenFichaId && item.id === tokenFichaId && ficha
      ? JSON.stringify(ficha) : "",
  ].join("|");
}

export function impressaoItens(
  itens: readonly Record<string, unknown>[],
  chaveIndicador: string,
  opcoes: { tokenFichaId?: string | null } = {},
): string {
  const chaves = chavesImpressao(chaveIndicador);
  const combinador = criarCombinadorImpressao();
  for (const item of itens) {
    const parte = parteImpressaoItem(item, chaves, opcoes.tokenFichaId);
    if (parte !== null) combinador.adicionar(parte);
  }
  return combinador.resultado();
}

/**
 * Cache da parte de impressão por item (varredura P1, v0.12.4):
 * fundo e painel recebiam a cena inteira a cada evento e remontavam
 * a string de TODOS os itens (mapa, props, tokens) para hashear —
 * arrastar um token pagava isso em rajada, em cada contexto. Agora
 * a parte de cada item é cacheada por `id + lastModified` (o host
 * carimba lastModified a cada escrita do item) e só o item que
 * mudou remonta a string; a combinação de hashes continua
 * O(itens), mas sem montar strings nem reler metadados de quem não
 * mudou. Item sem lastModified não entra no cache (remonta sempre,
 * como antes). A ficha aberta muda a parte do token dela, então
 * "é a ficha aberta" entra na chave do cache. Cache podado quando
 * cresce além do dobro da cena (itens apagados não acumulam).
 */
export function criarCacheImpressao(): {
  impressao: (
    itens: readonly Record<string, unknown>[],
    chaveIndicador: string,
    opcoes?: { tokenFichaId?: string | null },
  ) => string;
  tamanho: () => number;
  limpar: () => void;
} {
  const cache = new Map<string, { chave: string; parte: string | null }>();
  return {
    impressao(itens, chaveIndicador, opcoes = {}) {
      const chaves = chavesImpressao(chaveIndicador);
      const combinador = criarCombinadorImpressao();
      for (const item of itens) {
        const id = String(item.id);
        const modificado = item.lastModified;
        if (typeof modificado !== "string" || !modificado) {
          const parte = parteImpressaoItem(item, chaves, opcoes.tokenFichaId);
          if (parte !== null) combinador.adicionar(parte);
          continue;
        }
        const chave = `${modificado}|${opcoes.tokenFichaId === id ? 1 : 0}`;
        const emCache = cache.get(id);
        if (emCache && emCache.chave === chave) {
          if (emCache.parte !== null) combinador.adicionar(emCache.parte);
          continue;
        }
        const parte = parteImpressaoItem(item, chaves, opcoes.tokenFichaId);
        cache.set(id, { chave, parte });
        if (parte !== null) combinador.adicionar(parte);
      }
      if (cache.size > itens.length * 2 + 16) {
        const vivos = new Set(itens.map((i) => String(i.id)));
        for (const id of cache.keys()) {
          if (!vivos.has(id)) cache.delete(id);
        }
      }
      return combinador.resultado();
    },
    tamanho: () => cache.size,
    limpar: () => cache.clear(),
  };
}

/**
 * Impressão do editor (varredura P1, v0.12.4): cada barrinha só
 * desenha o token selecionado, então a guarda dela olha SÓ esse
 * token (recursos + dono + visibilidade) em vez de varrer a cena
 * inteira como fundo/painel. Mudança em outro token, prop do mapa
 * ou indicador não redesenha a barrinha; apagar o token, trocar
 * dono ou editar recurso muda a impressão. Seleção nova chega
 * pelo player.onChange, que redesenha direto.
 */
export function impressaoEditor(
  itens: readonly Record<string, unknown>[],
  tokenId: string | null,
  chaveRecursos: string,
): string {
  if (!tokenId) return "";
  const token = itens.find((i) => i.id === tokenId);
  if (!token) return `ausente|${tokenId}`;
  const metadados = (token.metadata ?? {}) as Record<string, unknown>;
  const recursos = metadados[chaveRecursos] as
    Record<string, unknown> | undefined;
  return [
    "e", tokenId, String(token.layer), token.visible ? "1" : "0",
    recursos
      ? [recursos.pv, recursos.pvMax, recursos.pm, recursos.pmMax,
         recursos.pa, recursos.paMax, recursos.par, recursos.parMax,
         recursos.donoId ?? ""].join(",")
      : "",
  ].join("|");
}

/**
 * Chave dos limites (getItemBounds) de um token (v0.11.3): tudo o
 * que pode mudar a caixa — posição, rotação, escala e a imagem
 * (url/dimensões/grid). Igual à da última busca = limites em cache
 * continuam exatos (inclusive cx,cy, porque a posição é a mesma) e
 * a reconciliação não refaz a ida-e-volta de token intocado quando
 * outro token/log/indicação disparou a passagem. Mover o token muda a
 * chave: na próxima passagem os limites são buscados de novo, então
 * geometria escrita nunca nasce no lugar antigo.
 */
export function chaveLimitesToken(item: Record<string, unknown>): string {
  const pos = item.position as { x?: number; y?: number } | undefined;
  const escala = item.scale as { x?: number; y?: number } | undefined;
  const imagem = item.image as
    { url?: string; width?: number; height?: number } | undefined;
  const grid = item.grid as
    { dpi?: number; offset?: { x?: number; y?: number } } | undefined;
  return [
    pos?.x ?? "", pos?.y ?? "", item.rotation ?? 0,
    escala?.x ?? "", escala?.y ?? "",
    imagem?.url ?? "", imagem?.width ?? "", imagem?.height ?? "",
    grid?.dpi ?? "", grid?.offset?.x ?? "", grid?.offset?.y ?? "",
  ].join("|");
}

/** Guarda do player.onChange: só seleção/papel/id redesenham. */
export function impressaoJogador(jogador: {
  id?: string; role?: string; selection?: string[];
} | null | undefined): string {
  if (!jogador) return "";
  return [jogador.id ?? "", jogador.role ?? "",
    (jogador.selection ?? []).join(",")].join("|");
}

/** Guarda do party.onChange: id/nome/papel de cada jogador. */
export function impressaoGrupo(jogadores: readonly {
  id?: string; name?: string; role?: string;
}[] | null | undefined): string {
  const combinador = criarCombinadorImpressao();
  for (const j of jogadores ?? []) {
    combinador.adicionar([j.id ?? "", j.name ?? "", j.role ?? ""].join("|"));
  }
  return combinador.resultado();
}

/**
 * Guarda do scene.onMetadataChange: só o estado da iniciativa
 * interessa ao painel; metadado de outro plugin na cena não
 * redesenha nada.
 *
 * Velocidade (v0.11.2): com `incluirHistorico: false` (guia fora
 * da Iniciativa, ou log fechado), `historico` e `revisao` ficam
 * fora da impressão — gravar uma entrada de log (rolagem de
 * atributo, talento) não redesenha a ficha/bastidores inteiros
 * em cada cliente. Com o log visível, o histórico entra e a
 * entrada nova aparece. A revisão sai junto porque ela muda em
 * TODA escrita, inclusive só-de-log; os campos que desenham
 * (fase, rodada, detentor, agindo, participantes, pilha, sessão
 * do log) continuam todos na impressão.
 */
export function impressaoMetadadosCena(
  metadados: Record<string, unknown> | null | undefined,
  chaveIniciativa: string,
  opcoes: { incluirHistorico?: boolean } = {},
): string {
  const valor = metadados?.[chaveIniciativa];
  if (valor === undefined) return "";
  if (opcoes.incluirHistorico !== false) {
    return typeof valor === "string" ? valor : JSON.stringify(valor);
  }
  let estado: unknown = valor;
  if (typeof valor === "string") {
    try { estado = JSON.parse(valor); } catch { return valor; }
  }
  if (!estado || typeof estado !== "object") return JSON.stringify(estado);
  const { historico: _historico, revisao: _revisao, ...resto } =
    estado as Record<string, unknown>;
  return JSON.stringify(resto);
}

/**
 * Impressão só do que marca indicação/define participantes
 * (v0.11.2): o fundo reconcilia indicadores quando ISTO muda —
 * escrita só-de-log (historico/revisao) não reconcilia a cena
 * inteira nem sincroniza foco à toa. Rodada sozinha também não
 * muda a indicação
 * (quem muda é o "agiu" dos participantes, que está aqui).
 */
export function impressaoIndicacaoCombate(combate: {
  fase?: string;
  detentor?: string | null;
  agindoId?: string | null;
  participantes?: readonly { tokenId: string; grupo: string; agiu: boolean }[];
} | null | undefined): string {
  if (!combate) return "";
  return [
    combate.fase ?? "", combate.detentor ?? "", combate.agindoId ?? "",
    ...(combate.participantes ?? [])
      .map((p) => `${p.tokenId}:${p.grupo}:${p.agiu ? 1 : 0}`),
  ].join("|");
}

/**
 * Coalescência de redesenho (leveza v0.11.0): eventos em rajada
 * (itens/player/party/metadados chegando juntos) viram UM desenho,
 * após uma janela curta; evento que chega DURANTE um desenho marca
 * pendente e redesenha ao terminar — nenhuma atualização se perde.
 * Pedido imediato (clique/ação do usuário) não espera a janela,
 * mas também coalesce se já houver desenho em andamento.
 */
export function criarDesenhoCoalescido(
  executar: () => Promise<void>,
  atrasoMs = 50,
): (imediato?: boolean) => void {
  let temporizador: ReturnType<typeof setTimeout> | null = null;
  let executando = false;
  let pendente = false;
  let pendenteImediato = false;

  const disparar = () => {
    if (temporizador !== null) {
      clearTimeout(temporizador);
      temporizador = null;
    }
    executando = true;
    executar()
      .catch(() => undefined)
      .finally(() => {
        executando = false;
        if (pendente) {
          const imediato = pendenteImediato;
          pendente = false;
          pendenteImediato = false;
          pedir(imediato);
        }
      });
  };
  const pedir = (imediato = false) => {
    if (executando) {
      pendente = true;
      pendenteImediato = pendenteImediato || imediato;
      return;
    }
    if (imediato) { disparar(); return; }
    if (temporizador !== null) return; // já há desenho agendado
    temporizador = setTimeout(disparar, atrasoMs);
  };
  return pedir;
}

/**
 * Sincronização do HTML guardado do painel (v0.11.1): abrir/fechar
 * "☰ Opções", o log ou colapsar a lista é mudança só de estado
 * visual nativo (<details>/hidden) — NÃO pode redesenhar a guia,
 * porque reconstruir a lista recria todos os <img class="retrato">
 * e eles piscam (bug que voltou: o toggle zerava ultimoHtmlPainel
 * e chamava desenhar(), derrotando a guarda de HTML idêntico da
 * v0.8). Em vez disso, o HTML guardado é atualizado na string, no
 * formato EXATO que o template gera (inclusive o espaço antes de
 * ">" quando fechado), para o próximo desenho idêntico continuar
 * sendo ignorado. Funções puras e idempotentes.
 */
export function sincronizarOpenDetalhes(
  html: string, opcoesAbertas: boolean, logAberto: boolean,
): string {
  return html
    .replace(/<details class="opcoes"(?: open)? >|<details class="opcoes" open>/,
      `<details class="opcoes"${opcoesAbertas ? " open" : " "}>`)
    .replace(/<details class="log-interno"(?: open)? >|<details class="log-interno" open>/,
      `<details class="log-interno"${logAberto ? " open" : " "}>`);
}

/**
 * Segmento interno da <ul class="log-lista"> no formato exato do
 * template do painel (quebra e indentação incluídas). Entradas já
 * escapadas; vazio vira o placeholder. Usado no desenho e ao abrir
 * o log sem redesenhar (só o nó da lista é atualizado).
 */
export function segmentoEntradasLog(entradasEscapadas: string[]): string {
  const itens = entradasEscapadas.length
    ? entradasEscapadas.map((h) => `<li>${h}</li>`).join("")
    : `<li class="log-vazio">Nada nesta rodada ainda.</li>`;
  return `\n            ${itens}\n          `;
}

export function sincronizarEntradasLog(html: string, segmento: string): string {
  return html.replace(
    /(<ul class="log-lista">)[\s\S]*?(<\/ul>)/,
    (_todo, abre: string, fecha: string) => `${abre}${segmento}${fecha}`,
  );
}

/** Mesmo cuidado no colapso da lista (divisor): sincroniza a string
 *  guardada em vez de zerá-la e forçar reconstrução com retratos. */
export function sincronizarColapsoLista(html: string, colapsada: boolean): string {
  return html
    .replace(/<div class="painel(?: lista-colapsada)?">/,
      `<div class="painel${colapsada ? " lista-colapsada" : ""}">`)
    .replace(/aria-expanded="(?:true|false)"/,
      `aria-expanded="${!colapsada}"`)
    .replace(/title="(?:Mostrar a lista da iniciativa|Minimizar a lista, mantendo só o topo)"/,
      `title="${colapsada
        ? "Mostrar a lista da iniciativa"
        : "Minimizar a lista, mantendo só o topo"}"`)
    .replace(/<span class="divisor-seta">[▸▾]<\/span>/,
      `<span class="divisor-seta">${colapsada ? "▸" : "▾"}</span>`)
    .replace(/<main class="lista-combate"(?: hidden)? >|<main class="lista-combate" hidden>/,
      `<main class="lista-combate"${colapsada ? " hidden" : " "}>`);
}

/**
 * Pergunta do conjunto da rolagem de atributo (v0.11.2): clicar no
 * atributo abre/fecha a pergunta mexendo só nesse nó no DOM, sem
 * redesenhar a ficha inteira (5 leituras do SDK + innerHTML) para
 * mostrar um campinho. O HTML guardado da ficha é sincronizado na
 * string, no formato EXATO do template (inclusive espaços), para
 * o próximo desenho idêntico continuar ignorado — mesmo padrão
 * da v0.11.1. `segmento` é o HTML da pergunta gerado pelo mesmo
 * template do desenho; atributo null = pergunta fechada.
 * Função pura: abrir e fechar volta à string original.
 */
export function sincronizarPerguntaRolagem(
  html: string, atributo: string | null, segmento = "",
): string {
  // Primeiro fecha qualquer pergunta/sel existente na string.
  let saida = html
    .replace(/(\n        )\n        <div class="rolagem-atributo">[\s\S]*?\n        <\/div>/,
      "$1")
    .replace(/class="ficha-atributo sel"(\s+data-atributo-rolar=")/,
      'class="ficha-atributo "$1');
  if (!atributo || !segmento) return saida;
  saida = saida.replace(
    new RegExp(`class="ficha-atributo "(\\s+data-atributo-rolar="${atributo}")`),
    'class="ficha-atributo sel"$1');
  saida = saida.replace(
    "\n        \n      </div>\n      <div class=\"exaustao-linha\">",
    `\n        ${segmento}\n      </div>\n      <div class="exaustao-linha">`);
  return saida;
}
