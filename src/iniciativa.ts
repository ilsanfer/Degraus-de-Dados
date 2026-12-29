/**
 * Etapa 2 — iniciativa dinâmica por grupos (lógica pura, sem Owlbear).
 *
 * A posse da iniciativa é do GRUPO, não uma ordem numérica: várias
 * chevrons vazados = grupo escolhendo quem age; um cheio = agindo;
 * nenhuma = já agiu, grupo sem iniciativa ou fora de combate.
 * Os testes do turno decidem o destino (PDF Beta v1.9 §1.5):
 * todos bem-sucedidos (ou nenhum teste) mantém a iniciativa no
 * grupo; pelo menos uma falha entrega ao outro. Botão único
 * "Passar" encerra o turno quando ainda há PA/PR; PA e PR
 * esgotados passam automaticamente (fundo.ts).
 */

import { FRACAO_DIAMETRO_VISIVEL_TOKEN } from "./recursos";

export type Grupo = "aliados" | "ameacas";
export type FaseCombate = "preparando" | "combate" | "encerrado";
export type ModoConcluir = "passar" | "perder";

export interface Participante {
  tokenId: string;
  grupo: Grupo;
  agiu: boolean;
  /** Ameaça Chefe (Beta v1.9 §5.2): iniciativa especial — PJ
   *  agiu, a vez vai para ele, independente dos testes. */
  chefe?: boolean;
}

/** PA/PR de antes do fôlego, para o voltar turno desfazer a recuperação. */
export interface FolegoAntes { tokenId: string; pa: number; par: number; }

/** Testes já rolados no turno atual (0.0.8): é o que decide para
 *  qual grupo a iniciativa vai ao passar — sem botão analógico. */
export interface TestesTurno { tokenId: string; testes: number; falhas: number; }

/** Foto do núcleo do estado, para o voltar turno desfazer a transição. */
export interface FotoCombate {
  fase: FaseCombate;
  rodada: number;
  detentor: Grupo | null;
  agindoId: string | null;
  participantes: Participante[];
  folegoAntes?: FolegoAntes | null;
  testesTurno?: TestesTurno | null;
  /** Mesa (room) à qual o log pertence; estado copiado de outra mesa
   *  não mostra entradas da mesa anterior. */
  logMesaId: string;
  /** Sessão/combate do log: preparar/iniciar/reiniciar começa outra,
   *  então entradas de sessões anteriores da mesma mesa somem. */
  logSessaoId: string;
}

export interface Combate extends FotoCombate {
  versao: 1;
  /** Revisão monotônica da escrita (quem grava incrementa relendo). */
  revisao: number;
  /** Histórico curto e legível das últimas transições, com motivo. */
  historico: string[];
  /** Pilha de fotos para voltar turno (limitada). */
  pilha: FotoCombate[];
}

export const COMBATE_VAZIO: Combate = {
  versao: 1,
  fase: "preparando",
  rodada: 1,
  detentor: null,
  agindoId: null,
  participantes: [],
  revisao: 0,
  historico: [],
  pilha: [],
  logMesaId: "",
  logSessaoId: "",
};

const MAX_HISTORICO = 40;
const MAX_PILHA = 24;
const MAX_PARTICIPANTES = 200;
const MAX_TEXTO_HISTORICO = 240;
const MAX_ID_LOG = 80;
let sequenciaLog = 0;

/** Identidade de uma sessão de log (não é segredo, só separação). */
export function novoIdLog(): string {
  sequenciaLog += 1;
  return `${Date.now().toString(36)}-${sequenciaLog.toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

const idLogValido = (v: unknown): string =>
  typeof v === "string" ? v.replace(/[^a-zA-Z0-9_-]/g, "").slice(0, MAX_ID_LOG) : "";

export const outroGrupo = (g: Grupo): Grupo => (g === "aliados" ? "ameacas" : "aliados");
export const rotuloGrupo = (g: Grupo) => (g === "aliados" ? "Aliados" : "Ameaças");

const grupoValido = (v: unknown): v is Grupo => v === "aliados" || v === "ameacas";
const faseValida = (v: unknown): v is FaseCombate =>
  v === "preparando" || v === "combate" || v === "encerrado";

function normalizarParticipantes(bruto: unknown): Participante[] {
  if (!Array.isArray(bruto)) return [];
  const vistos = new Set<string>();
  const saida: Participante[] = [];
  for (const item of bruto) {
    if (!item || typeof item !== "object") continue;
    const p = item as Partial<Participante>;
    if (typeof p.tokenId !== "string" || !p.tokenId
        || p.tokenId.length > 200 || vistos.has(p.tokenId)) continue;
    if (!grupoValido(p.grupo)) continue;
    vistos.add(p.tokenId);
    saida.push({ tokenId: p.tokenId, grupo: p.grupo, agiu: p.agiu === true,
      ...(p.chefe === true ? { chefe: true } : {}) });
    if (saida.length >= MAX_PARTICIPANTES) break;
  }
  return saida;
}

function normalizarFoto(bruto: unknown): FotoCombate | null {
  if (!bruto || typeof bruto !== "object") return null;
  const b = bruto as Partial<FotoCombate>;
  const participantes = normalizarParticipantes(b.participantes);
  const detentor = grupoValido(b.detentor) ? b.detentor : null;
  const fase = faseValida(b.fase) ? b.fase : "preparando";
  const rodadaBruta = Math.round(Number(b.rodada));
  const rodada = Number.isFinite(rodadaBruta) ? Math.max(1, Math.min(999, rodadaBruta)) : 1;
  // Agindo só existe em combate, no grupo detentor e sem ter agido.
  const agindo = participantes.find((p) => p.tokenId === b.agindoId);
  const agindoId =
    fase === "combate" && agindo && detentor && agindo.grupo === detentor && !agindo.agiu
      ? agindo.tokenId
      : null;
  const f = b.folegoAntes;
  const folegoAntes = f && typeof f.tokenId === "string" && f.tokenId
    && Number.isFinite(Number(f.pa)) && Number.isFinite(Number(f.par))
    ? { tokenId: f.tokenId,
        pa: Math.min(999, Math.max(0, Math.round(Number(f.pa)))),
        par: Math.min(999, Math.max(0, Math.round(Number(f.par)))) }
    : null;
  // Estado gravado/corrompido sem detentor em combate seria um beco:
  // ninguém tem luz e ninguém conclui. Recupera para o primeiro grupo
  // com elegível, sem inventar turno de ninguém.
  const detentorRecuperado = fase === "combate" && !detentor
    ? (["aliados", "ameacas"] as Grupo[])
      .find((g) => participantes.some((p) => p.grupo === g && !p.agiu)) ?? null
    : detentor;
  const t = b.testesTurno;
  const testesTurno = t && typeof t.tokenId === "string" && t.tokenId
    && participantes.some((p) => p.tokenId === t.tokenId)
    ? { tokenId: t.tokenId,
        testes: Math.min(999, Math.max(0, Math.round(Number(t.testes)) || 0)),
        falhas: Math.min(999, Math.max(0, Math.round(Number(t.falhas)) || 0)) }
    : null;
  return { fase, rodada, detentor: fase === "combate" ? detentorRecuperado : null,
    agindoId, participantes, folegoAntes, testesTurno,
    logMesaId: idLogValido(b.logMesaId), logSessaoId: idLogValido(b.logSessaoId) };
}

/** Aceita objeto, string JSON (forma gravada) ou lixo: sempre devolve válido. */
export function normalizarCombate(bruto: unknown): Combate {
  let valor = bruto;
  if (typeof bruto === "string") {
    try { valor = JSON.parse(bruto); } catch { valor = null; }
  }
  const foto = normalizarFoto(valor) ?? {
    fase: "preparando" as FaseCombate, rodada: 1, detentor: null, agindoId: null,
    participantes: [], logMesaId: "", logSessaoId: "",
  };
  const b = (valor && typeof valor === "object" ? valor : {}) as Partial<Combate>;
  const revisaoBruta = Math.round(Number(b.revisao));
  const historico = Array.isArray(b.historico)
    ? b.historico.filter((h): h is string => typeof h === "string" && !!h)
      .map((h) => h.slice(0, MAX_TEXTO_HISTORICO)).slice(-MAX_HISTORICO)
    : [];
  const pilha = Array.isArray(b.pilha)
    ? b.pilha.map(normalizarFoto).filter((f): f is FotoCombate => f !== null).slice(-MAX_PILHA)
    : [];
  return {
    versao: 1,
    ...foto,
    revisao: Number.isFinite(revisaoBruta) ? Math.max(0, revisaoBruta) : 0,
    historico,
    pilha,
  };
}

export const serializarCombate = (c: Combate) => JSON.stringify(c);

const fotoDe = (c: FotoCombate): FotoCombate => ({
  fase: c.fase,
  rodada: c.rodada,
  detentor: c.detentor,
  agindoId: c.agindoId,
  participantes: c.participantes.map((p) => ({ ...p })),
  folegoAntes: c.folegoAntes ? { ...c.folegoAntes } : null,
  testesTurno: c.testesTurno ? { ...c.testesTurno } : null,
  logMesaId: c.logMesaId ?? "",
  logSessaoId: c.logSessaoId ?? "",
});

const prefixoLog = (mesaId: string, sessaoId: string, rodada: number) =>
  `${mesaId}|${sessaoId}|R${rodada} · `;

/**
 * Log da sessão/combate inteiro (todas as rodadas), para o log
 * colapsável flutuante: barra de rolagem alcança as mensagens
 * mais antigas, mostrando no mínimo as últimas 3 ações. Cada
 * entrada mantém o selo da rodada ("R2 · ..."). Ao encerrar o
 * combate o conteúdo é excluído (encerrarCombate), para não
 * encher o cache.
 */
export function historicoSessao(c: Combate, mesaAtualId = c.logMesaId): string[] {
  if (!c.logSessaoId) return [];
  if (c.logMesaId && mesaAtualId !== c.logMesaId) return [];
  const prefixo = `${c.logMesaId}|${c.logSessaoId}|`;
  const entradas = c.historico.filter((h) => h.startsWith(prefixo))
    .map((h) => h.slice(prefixo.length));
  return entradas.filter((h, i) => h !== entradas[i - 1]);
}

/**
 * Ícone do tipo da entrada do log (notificação só de texto):
 * 🎲 rolagem, 💬 talento, ⚔ combate/iniciativa, • demais.
 * A entrada pode vir com selo de rodada ("R2 · ...").
 */
export function iconeLog(entrada: string): string {
  const texto = entrada.replace(/^R\d+ · /, "");
  if (/ rolou dano/i.test(texto)) return "💥";
  if (/ rolou riqueza/i.test(texto)) return "🪙";
  if (/ rolou (FOR|DES|INT|VON)\b/.test(texto)) return "🎯";
  if (/ rolou[ :]|^.* rolou$/.test(texto) || texto.includes(" rolou ")) return "🎲";
  if (texto.includes("mostrou o talento")) return "💬";
  if (/combate|iniciativa|rodada|agiu|turno|Ameaças|Aliados/i.test(texto)) return "⚔";
  return "•";
}

/** Prefixo de entrada só do mestre (talento de Ameaça/oculto): o
 *  painel esconde dos jogadores — nome e texto não vazam no log. */
export const PREFIXO_LOG_MESTRE = "[mestre] ";

/**
 * Registra uma entrada avulsa no log (ex.: talento mostrado no
 * balão), inclusive FORA de combate — não é transição de turno,
 * então não entra na pilha do voltar. Sem sessão de log ainda,
 * abre uma para a entrada constar; preparar/iniciar/reiniciar
 * começa sessão nova como sempre (log é do combate atual).
 */
export function registrarLog(c: Combate, texto: string, soMestre = false): Combate {
  const sessaoId = c.logSessaoId || novoIdLog();
  const entrada = `${prefixoLog(c.logMesaId, sessaoId, c.rodada)}`
    + `${soMestre ? PREFIXO_LOG_MESTRE : ""}${texto}`;
  return {
    ...c,
    logSessaoId: sessaoId,
    historico: [...c.historico, entrada.slice(0, MAX_TEXTO_HISTORICO)]
      .slice(-MAX_HISTORICO),
  };
}

/** Entradas do log visíveis para o papel: jogador nunca vê as
 *  marcadas só-do-mestre (nem o prefixo). */
export function filtrarLogParaPapel(
  entradas: string[], papel: "GM" | "PLAYER",
): string[] {
  // A marca vem depois do selo de rodada ("R1 · [mestre] ...")
  // ou no início (entrada avulsa antiga): reconhecer as duas,
  // senão a entrada só-do-mestre vaza para o jogador (P0 3).
  const soMestre = (h: string) => h.startsWith(PREFIXO_LOG_MESTRE)
    || /^R\d+ · \[mestre\] /.test(h);
  if (papel === "GM") {
    return entradas.map((h) => h.replace(
      /^(R\d+ · )?\[mestre\] /, "$1"));
  }
  return entradas.filter((h) => !soMestre(h));
}

/**
 * Aplica transição registrando foto anterior e motivo no histórico.
 * `novaSessaoLog` (preparar/iniciar/reiniciar/recomeçar após encerrar)
 * limpa o histórico: log é só do combate atual. Estado legado sem
 * sessão também recomeça limpo na primeira transição.
 */
interface OpcoesLogTransicao {
  /** Motivo inteiro só do mestre (nome/contagem de Ameaça/oculto). */
  soMestre?: boolean;
  /** Token do Chefe lido da ficha fresca (combate montado antes
   *  da marca existir no participante): regra especial §5.2. */
  chefeId?: string | null;
  /** Entrada extra só do mestre, além do motivo público genérico. */
  entradaMestre?: string;
}
function transitar(
  c: Combate, foto: FotoCombate, motivo: string, folegoAntes?: FolegoAntes | null,
  novaSessaoLog = false, opcoesLog: OpcoesLogTransicao = {},
): Combate {
  const anterior = fotoDe(c);
  anterior.folegoAntes = folegoAntes ?? null;
  const sessaoId = novaSessaoLog || !c.logSessaoId ? novoIdLog() : c.logSessaoId;
  const historicoBase = novaSessaoLog || !c.logSessaoId ? [] : c.historico;
  const novaFoto = fotoDe(foto);
  novaFoto.logMesaId = c.logMesaId ?? "";
  novaFoto.logSessaoId = sessaoId;
  return {
    versao: 1,
    ...novaFoto,
    revisao: c.revisao,
    historico: [...historicoBase,
      `${prefixoLog(novaFoto.logMesaId, sessaoId, foto.rodada)}`
        + `${opcoesLog.soMestre ? PREFIXO_LOG_MESTRE : ""}${motivo}`
          .slice(0, MAX_TEXTO_HISTORICO),
      ...(opcoesLog.entradaMestre
        ? [`${prefixoLog(novaFoto.logMesaId, sessaoId, foto.rodada)}`
            + `${PREFIXO_LOG_MESTRE}${opcoesLog.entradaMestre}`
              .slice(0, MAX_TEXTO_HISTORICO)]
        : [])]
      .slice(-MAX_HISTORICO),
    pilha: [...c.pilha, anterior].slice(-MAX_PILHA),
  };
}

export const participanteDe = (c: Combate, tokenId: string) =>
  c.participantes.find((p) => p.tokenId === tokenId);

export function contadores(c: Combate, grupo: Grupo) {
  const doGrupo = c.participantes.filter((p) => p.grupo === grupo);
  return { podemAgir: doGrupo.filter((p) => !p.agiu).length, total: doGrupo.length };
}

/**
 * Roda de bandeiras (0.0.20): iniciativa desconectada do menu, no
 * centro superior. Em combate só aparece o grupo detentor — quem
 * pode agir em força cheia, agindo descido com faixa dourada e
 * quem já agiu semitransparente; ao virar a iniciativa, a roda
 * troca para o outro grupo. Fora de combate aparece o grupo
 * escolhido para abrir, para Preparar/Iniciar terem contexto.
 */
export function grupoBandeiras(c: Combate, escolhido: Grupo): Grupo {
  return c.fase === "combate" && c.detentor ? c.detentor : escolhido;
}

export function participantesBandeiras(
  c: Combate, escolhido: Grupo,
  visivelParaMim: (tokenId: string) => boolean,
): Participante[] {
  const grupo = grupoBandeiras(c, escolhido);
  return c.participantes.filter(
    (p) => p.grupo === grupo && visivelParaMim(p.tokenId));
}

/**
 * Bandeira opção A (mockup aprovado pelo Mestre em
 * 2026-12-29): metade do tamanho anterior, 27×46 px, para
 * TODAS as telas — a queixa original não era só celular.
 * Referências de jogos digitais (BG3, DOS2, Solasta, FEH)
 * validam a faixa fina no topo: identificação pela imagem/
 * letra, cor de borda do lado e posição; nome só do agindo,
 * na frase abaixo da fileira (nome a ~5 px é ilegível).
 * Sistema projetado para 4, no máximo 6 jogadores: ameaças
 * no máximo o dobro (12), fileira cabe sem rolagem.
 */
export const LARGURA_BANDEIRA = 27;
export const ALTURA_BANDEIRA = 46;
export const ESPACO_BANDEIRAS = 10;
/** Margens laterais seguras: largura contida longe do menu de
 *  ferramentas nativo. No topo (0.0.22, pedido do Mestre) as
 *  bandeiras exploram o limite superior: penduradas encostando
 *  no topo da tela, sem corte. */
export const TOPO_BANDEIRAS = 0;
/** Margem mínima do popover da roda (v0.14.4, captura do
 *  Mestre: bandeiras de preparo abaixo do limite superior,
 *  espaço morto acima). O popover do host segue o
 *  marginThreshold do MUI (padrão 16: "how close the popover
 *  is allowed to get to the document borders"); com 0, o
 *  valor falso cai no padrão de 16 e a roda inteira nasce
 *  16 px abaixo do topo em qualquer estado. 1 é o menor
 *  valor que o host respeita: bandeiras, controles e frase
 *  encostados no limite superior, sem espaço morto. */
export const MARGEM_BANDEIRAS = 1;
export const MARGEM_LATERAL_BANDEIRAS = 120;
/** Ferramenta com menu no topo (v0.14.6, tabela confirmada
 *  pelo Mestre em capturas de 2026-12-28): com exceção de
 *  Move, Pointer e Text, TODAS as outras ferramentas da
 *  barra lateral direita abrem menu acima (névoa, desenho,
 *  medida, forma/pincel e ferramenta de plugin na barra) —
 *  a roda desce para abaixo desse menu, que ficaria atrás
 *  das bandeiras, e volta ao limite superior quando nenhuma
 *  interface está lá (Move/Pointer/Text ou nenhuma).
 *  A regra é invertida de propósito: os ids reais das
 *  ferramentas nativas não são documentados (só
 *  rodeo.owlbear.tools/pointer consta no SDK; pesquisa em
 *  docs e código público não revelou os demais), então a
 *  lista de permissão por sufixo chutado da v0.14.3/0.14.5
 *  (drawing/fog/measure) nunca casou com a névoa/desenho
 *  reais e as bandeiras ficaram atrás do menu aberto.
 *  Já a v0.14.2 descia para qualquer ferramenta diferente
 *  do pointer — incluía Move e Text, que não abrem menu,
 *  e descia à toa. Sobram só as três exceções confirmadas,
 *  casadas por palavra inteira no id (move/movement/pan,
 *  pointer, text, com variantes de separador), sem precisar
 *  conhecer o id de quem abre menu. O SDK não diz se há
 *  menu nem a largura dele. 64 px = barra nativa (~56 com
 *  a folga do topo) + respiro. */
export const FERRAMENTA_PADRAO_OWLBAR = "rodeo.owlbear.tools/pointer";
export const FERRAMENTAS_SEM_MENU_TOPO: ReadonlySet<string> =
  new Set(["pointer", "move", "movement", "pan", "text"]);
export const TOPO_BANDEIRAS_FERRAMENTA_ABERTA = 64;
export function ferramentaAbreMenuTopo(
  ferramentaAtiva: string | null | undefined,
): boolean {
  if (!ferramentaAtiva) return false;
  const palavras = ferramentaAtiva.toLowerCase()
    .split(/[^a-z0-9]+/).filter(Boolean);
  return !palavras.some((palavra) =>
    FERRAMENTAS_SEM_MENU_TOPO.has(palavra));
}
export function topoBandeirasParaFerramenta(
  ferramentaAtiva: string | null | undefined,
): number {
  return ferramentaAbreMenuTopo(ferramentaAtiva)
    ? TOPO_BANDEIRAS_FERRAMENTA_ABERTA
    : TOPO_BANDEIRAS;
}
/** Largura mínima do conteúdo: título e controles em ícones
 *  (Passar/Iniciar com texto) cabem sem corte nem rolagem. */
export const LARGURA_MINIMA_CONTEUDO_BANDEIRAS = 190;
export const LARGURA_MINIMA_PREPARO_BANDEIRAS = 230;
/** Opções (☰) na MESMA linha superior dos controles
 *  (v0.13.4, tarefa pendente do Mestre): ícones contidos junto
 *  dos outros botões, sem fileira própria larga invadindo as
 *  outras interfaces — abrir opções não muda a altura. */

export interface TamanhoBarraBandeiras {
  largura: number;
  altura: number;
  larguraBandeira: number;
  alturaBandeira: number;
  espaco: number;
}

/**
 * Tamanho exato do popover da roda (0.0.21): título + bandeiras
 * + controles + mensagem, somando as
 * alturas reais do CSS — sem barra de rolagem nenhuma, nem
 * vertical nem horizontal. Com 1 token a barra encolhe para
 * ele; com muitos, as bandeiras encolhem proporcionalmente
 * para a fileira caber na largura segura da tela, em vez de
 * rolar. Sem timer nem animação: o tamanho só muda quando a
 * quantidade/extras/largura da tela mudam.
 */
export function tamanhoBarraBandeiras(
  quantidade: number, extrasVisiveis: boolean, larguraTela: number,
  larguraMinimaConteudo = LARGURA_MINIMA_CONTEUDO_BANDEIRAS,
  preparo = false,
): TamanhoBarraBandeiras {
  // Largura segura nunca nasce da largura mínima pedida: pedido
  // maior que a tela é cortado pelo teto, não invade as bordas.
  // Celular (<700 px): margem lateral de 120 por lado comeria
  // a fileira inteira — a roda usa quase toda a largura e as
  // bandeiras encolhem só o bastante para caber (12 ameaças).
  const margemLateral = larguraTela >= 700
    ? MARGEM_LATERAL_BANDEIRAS : 8;
  const segura = Math.max(LARGURA_MINIMA_CONTEUDO_BANDEIRAS + 20,
    larguraTela - 2 * margemLateral);
  // Extras moram na linha dos controles (sem submenu desde a
  // v0.14.2): largura mínima estimada de quem desenha, dentro
  // da largura segura — sem alargar para uma fileira própria.
  void extrasVisiveis;
  const teto = segura;
  const conteudoSeguro = Math.min(segura, teto) - 20;
  const fileiraNatural = quantidade > 0
    ? quantidade * LARGURA_BANDEIRA
      + (quantidade - 1) * ESPACO_BANDEIRAS
    : 220;
  const escala = quantidade > 0
    ? Math.min(1, conteudoSeguro / fileiraNatural) : 1;
  const larguraBandeira = Math.floor(LARGURA_BANDEIRA * escala);
  const alturaBandeira = Math.floor(ALTURA_BANDEIRA * escala);
  const espaco = Math.floor(ESPACO_BANDEIRAS * escala);
  const fileira = quantidade > 0
    ? quantidade * larguraBandeira + (quantidade - 1) * espaco
    : 220;
  const largura = Math.min(
    Math.max(larguraMinimaConteudo, fileira) + 20, teto);
  // Bandeiras penduradas do topo (padding superior 0): fileira
  // +6 da descida do agindo, controles à metade 3+16 numa
  // fileira só (0.0.25, opções do ☰ juntas nela desde a
  // v0.13.4), frase das rodadas abaixo dos botões 2+20,
  // mensagem 2+14, padding inferior 8. Estado vazio (v0.14.2,
  // pedido do Mestre): sem mensagem de ninguém aqui e sem a
  // altura da fileira — a barra de controles sobe encostada no
  // limite superior, logo abaixo das ferramentas nativas do
  // topo, como as bandeiras quando entram.
  void preparo;
  const altura = (quantidade > 0 ? alturaBandeira + 6 : 0)
    + 3 + 16 + 2 + 20 + 2 + 14 + 8;
  return { largura, altura, larguraBandeira, alturaBandeira, espaco };
}

/** Indicação visível: elegível do grupo detentor; com agindo, só ele. */
export function indicacaoVisivel(c: Combate, tokenId: string): boolean {
  if (c.fase !== "combate" || !c.detentor) return false;
  const p = participanteDe(c, tokenId);
  if (!p || p.grupo !== c.detentor || p.agiu) return false;
  return c.agindoId === null || c.agindoId === tokenId;
}

/**
 * Indicação de iniciativa (v0.12.3, simplificada na v0.12.5):
 * chevron ▼ ESTÁTICO acima do token, decisão do Mestre de
 * abandonar intermitência/luz/sombra após o custo do anel
 * pulsante e do protótipo em shader. Sem temporizador, sem
 * escrita periódica: 1 item local por token marcado,
 * reconciliado como os arcos. UM chevron só, menor, MESMO
 * tamanho nos dois estados — o duplo/maior da v0.12.3 foi
 * considerado exagero pelo Mestre. Elegível: vazado (contorno
 * amarelo, preenchimento escuro translúcido); agindo: cheio
 * amarelo. A lógica não muda: elegíveis marcados; selecionar
 * um apaga os demais e fica só o agindo; passar devolve aos
 * elegíveis; quem já agiu, sem marca.
 */
export const ESTILO_CHEVRON_INICIATIVA = {
  cor: "#ffd95e",
  preenchimentoElegivel: "#232733",
  opacidadePreenchimentoElegivel: 0.55,
  // Halo escuro atrás do chevron (0.0.16): mesmo princípio do
  // contraste do log/notificação — contorno, sem sombra projetada
  // e sem fundo — para ler sobre mapa claro e à distância.
  halo: "#14161c",
  opacidadeHalo: 0.92,
} as const;

export interface GeometriaChevronIniciativa {
  /** Sempre 1 (v0.12.5): sem chevron duplo. */
  quantidade: number;
  largura: number;
  altura: number;
  espessura: number;
  /** Distância vertical do centro do token até a ponta do
   *  chevron de baixo (negativa: acima do token, sem cobrir
   *  arte nem arcos). */
  deslocamentoPonta: number;
  preenchimento: string;
  opacidadePreenchimento: number;
  contorno: string;
  larguraContorno: number;
  /** Um polígono em pontos relativos à ponta do chevron:
   *  x centrado no token, y para cima negativo. */
  poligonos: { x: number; y: number }[][];
  /** Polígono do halo: mesmo chevron expandido pela margem,
   *  desenhado atrás (item local próprio, camada abaixo). */
  poligonoHalo: { x: number; y: number }[];
  margemHalo: number;
  corHalo: string;
  opacidadeHalo: number;
}

export function geometriaChevronIniciativa(
  larguraToken: number, agindo: boolean,
): GeometriaChevronIniciativa {
  const largura = Math.max(0, larguraToken);
  const escala = Math.max(0.55, Math.min(1.6, largura / 140 || 1));
  const raioVisivel = (largura * FRACAO_DIAMETRO_VISIVEL_TOKEN) / 2;
  const folga = 6 * escala;
  // Mesmo tamanho nos dois estados (v0.12.5), menor que o da
  // v0.12.3 (0,34–0,44 da largura): só o preenchimento muda.
  // 0.0.16: um pouco maior que o 0,27 da v0.12.5 — na captura de
  // combate à distância o chevron sumia; continua UM só, mesmo
  // tamanho nos dois estados, sem voltar ao exagero da v0.12.3.
  const larguraChevron = Math.max(largura * 0.32, 22 * escala);
  const altura = Math.max(largura * 0.19, 13 * escala);
  const espessura = Math.max(largura * 0.09, 6 * escala);
  const margemHalo = Math.max(3 * escala, largura * 0.028);
  const quantidade = 1;
  const poligono = (baseY: number, margem = 0) => [
    { x: -(larguraChevron / 2 + margem), y: baseY - altura - margem },
    { x: 0, y: baseY + margem },
    { x: larguraChevron / 2 + margem, y: baseY - altura - margem },
    { x: larguraChevron / 2 + margem, y: baseY - altura + espessura + margem },
    { x: 0, y: baseY - espessura + margem },
    { x: -(larguraChevron / 2 + margem), y: baseY - altura + espessura + margem },
  ];
  return {
    quantidade,
    largura: larguraChevron,
    altura,
    espessura,
    deslocamentoPonta: -(raioVisivel + folga),
    preenchimento: agindo
      ? ESTILO_CHEVRON_INICIATIVA.cor
      : ESTILO_CHEVRON_INICIATIVA.preenchimentoElegivel,
    opacidadePreenchimento: agindo
      ? 1
      : ESTILO_CHEVRON_INICIATIVA.opacidadePreenchimentoElegivel,
    contorno: ESTILO_CHEVRON_INICIATIVA.cor,
    larguraContorno: Math.max(2, 3 * escala),
    poligonos: [poligono(0)],
    poligonoHalo: poligono(0, margemHalo),
    margemHalo,
    corHalo: ESTILO_CHEVRON_INICIATIVA.halo,
    opacidadeHalo: ESTILO_CHEVRON_INICIATIVA.opacidadeHalo,
  };
}

/** Selo do ícone superior: rodada em combate; fora dele, sem selo. */
export function textoSeloRodada(c: Combate): string | undefined {
  return c.fase === "combate" ? String(c.rodada) : undefined;
}

/**
 * Revisão monotônica: estado relido velho (corrida entre evento de
 * metadados e getMetadata) nunca regride selo/aviso de rodada.
 */
export function revisaoAceita(revisao: number, ultimaRevisao: number): boolean {
  return revisao >= ultimaRevisao;
}

/**
 * Revisão que REGRIDE (desfazer/importar estado, revisão P2 30):
 * leitura avulsa velha continua recusada, mas o payload do evento
 * de metadados é o estado vigente da cena — se ele traz revisão
 * menor, é regressão de verdade e deve ser aceita, senão
 * selo/chevrons congelam até a revisão ultrapassar o máximo antigo.
 */
export function decidirRevisao(
  revisao: number, ultimaRevisao: number, doEvento: boolean,
): boolean {
  return revisaoAceita(revisao, ultimaRevisao) || doEvento;
}

/** Janela em que abrir/fechar o painel não pode desfazer o agindo. */
export const JANELA_PRESERVAR_FOCO_MS = 2500;

export function devePreservarFocoPainel(
  painelAberto: boolean,
  ultimaTransicaoPainelEm: number | null,
  agora: number,
): boolean {
  if (painelAberto) return true;
  return ultimaTransicaoPainelEm !== null
    && agora - ultimaTransicaoPainelEm <= JANELA_PRESERVAR_FOCO_MS;
}

/** Foco limpo há pouco pode ser restaurado se o painel abrir/fechar já. */
export function focoRecenteValido(limpoEm: number | null, agora: number): boolean {
  return limpoEm !== null && agora - limpoEm <= JANELA_PRESERVAR_FOCO_MS;
}

/**
 * Chave da sincronia de foco (auditoria de leveza v0.11.3): tudo o
 * que pode mudar o resultado de sincronizarFocoIniciativa sem ler o
 * SDK — seleção, impressão de luz do combate (fase/detentor/
 * agindo/participantes), foco local deste cliente e se o painel
 * está preservando o foco agora. Seleção e impressão iguais às da
 * última sincronia = nada a fazer: sem ler combate, sem buscar o
 * token, sem quemAtual — era a rajada ao clicar no Dice+ (desseleção
 * + eventos repetidos do player) disputando com a bandeja 3D.
 * O caso que motivou o "sempre sincroniza" continua coberto:
 * iniciar/virar detentor com o token já selecionado muda a
 * impressão de luz, a chave difere e a sincronia roda; clicar num
 * token já selecionado com o foco já posto não precisa de nada.
 * Mudança de dono/visibilidade do token invalida pelo chamador
 * (impressão de itens), e a janela de preservação expirando muda
 * `preservarPainel`, então o foco preservado ainda é limpo depois.
 */
export function chaveSincroniaFoco(
  selecao: readonly string[] | undefined,
  impressaoLuz: string | null,
  focoLocal: string | null,
  preservarPainel: boolean,
): string {
  return [
    (selecao ?? []).join(","),
    impressaoLuz ?? "",
    focoLocal ?? "",
    preservarPainel ? "1" : "0",
  ].join("|");
}

export type EstadoParticipante = "agindo" | "pode-agir" | "aguardando" | "ja-agiu" | "preparando";

export function estadoParticipante(c: Combate, tokenId: string): EstadoParticipante {
  const p = participanteDe(c, tokenId);
  if (!p) return "preparando";
  if (c.fase !== "combate") return "preparando";
  if (p.agiu) return "ja-agiu";
  if (c.agindoId === tokenId) return "agindo";
  return p.grupo === c.detentor ? "pode-agir" : "aguardando";
}

export const ROTULO_ESTADO: Record<EstadoParticipante, string> = {
  agindo: "agindo",
  "pode-agir": "pode agir",
  aguardando: "aguardando",
  "ja-agiu": "já agiu",
  preparando: "preparando",
};

/**
 * Adiciona tokens selecionados, todos como Ameaças, sem duplicar e sem
 * rebaixar quem já era Aliado. Em combate, a ação explícita do mestre
 * também readiciona quem saiu da iniciativa (ex.: token que deixou de
 * ser Character e voltou), preservando rodada, detentor, agindo e o
 * "já agiu" de quem já estava — nada é reiniciado.
 */
export function adicionarParticipantes(
  c: Combate, tokenIds: string[], chefeIds: readonly string[] = [],
): Combate | null {
  const novos = [...new Set(tokenIds.filter((id) => typeof id === "string" && !!id))]
    .filter((id) => !participanteDe(c, id));
  if (!novos.length) return null;
  const foto = fotoDe(c);
  const recomecando = foto.fase === "encerrado";
  if (recomecando) {
    foto.fase = "preparando";
    foto.rodada = 1;
    foto.detentor = null;
    foto.agindoId = null;
    foto.participantes = foto.participantes.map((p) => ({ ...p, agiu: false }));
  }
  const chefes = new Set(chefeIds);
  foto.participantes = [
    ...foto.participantes.map((p) => chefes.has(p.tokenId)
      ? { ...p, chefe: true } : p),
    ...novos.map((tokenId) => ({ tokenId, grupo: "ameacas" as Grupo,
      agiu: false, ...(chefes.has(tokenId) ? { chefe: true } : {}) })),
  ].slice(0, MAX_PARTICIPANTES);
  // Contagem de Ameaças é só do mestre (revisão P0 3): entrada
  // pública com o número vazava quantas ameaças entraram.
  return transitar(c, foto, `${novos.length} token(s) entraram como Ameaças`,
    undefined, recomecando, { soMestre: true });
}

/**
 * Evita beco sem saída: se o grupo detentor ficou sem elegível e o outro
 * tem, a iniciativa vai para o outro. Devolve nota para o histórico.
 */
function corrigirDetentor(foto: FotoCombate): string {
  if (foto.fase !== "combate" || !foto.detentor) return "";
  const temElegivel = (g: Grupo) => foto.participantes.some((p) => p.grupo === g && !p.agiu);
  if (temElegivel(foto.detentor)) return "";
  const outro = outroGrupo(foto.detentor);
  if (!temElegivel(outro)) return "";
  foto.detentor = outro;
  foto.agindoId = null;
  return `; sem elegíveis, iniciativa com ${rotuloGrupo(outro)}`;
}

/** Mover de grupo mantém o "já agiu" da rodada (decisão do usuário). */
export function moverParticipante(
  c: Combate, tokenId: string, grupo: Grupo,
  opcoesLog: OpcoesLogTransicao = {},
): Combate | null {
  const atual = participanteDe(c, tokenId);
  if (!atual || atual.grupo === grupo) return null;
  const foto = fotoDe(c);
  foto.participantes = foto.participantes.map((p) =>
    p.tokenId === tokenId ? { ...p, grupo } : p);
  if (foto.agindoId === tokenId && grupo !== foto.detentor) foto.agindoId = null;
  const nota = corrigirDetentor(foto);
  return transitar(c, foto, `Token movido para ${rotuloGrupo(grupo)}${nota}`,
    undefined, false, opcoesLog);
}

export function removerParticipantes(
  c: Combate, tokenIds: string[], opcoesLog: OpcoesLogTransicao = {},
): Combate | null {
  const ids = new Set(tokenIds);
  if (!c.participantes.some((p) => ids.has(p.tokenId))) return null;
  const foto = fotoDe(c);
  foto.participantes = foto.participantes.filter((p) => !ids.has(p.tokenId));
  if (foto.agindoId && ids.has(foto.agindoId)) foto.agindoId = null;
  const nota = corrigirDetentor(foto);
  return transitar(c, foto, `Participante removido da iniciativa${nota}`,
    undefined, false, opcoesLog);
}

/** Preparar ≠ iniciar: luzes só nascem aqui, com detentor explícito. */
export function iniciarCombate(c: Combate, detentor: Grupo): Combate | null {
  if (c.fase === "combate" || !c.participantes.length) return null;
  if (!c.participantes.some((p) => p.grupo === detentor)) return null;
  const foto: FotoCombate = {
    fase: "combate",
    rodada: 1,
    detentor,
    agindoId: null, testesTurno: null,
    participantes: c.participantes.map((p) => ({ ...p, agiu: false })),
    logMesaId: c.logMesaId, logSessaoId: c.logSessaoId,
  };
  return transitar(c, foto, `Combate iniciado — iniciativa com ${rotuloGrupo(detentor)}`,
    undefined, true);
}

/** Reiniciar mantém participantes/grupos e volta à rodada 1. */
export function reiniciarCombate(c: Combate): Combate | null {
  if (!c.participantes.length) return null;
  const emCombate = c.fase === "combate";
  const detentor = emCombate
    ? c.detentor ?? (c.participantes.some((p) => p.grupo === "aliados") ? "aliados" : "ameacas")
    : null;
  const foto: FotoCombate = {
    fase: emCombate ? "combate" : "preparando",
    rodada: 1,
    detentor,
    agindoId: null, testesTurno: null,
    participantes: c.participantes.map((p) => ({ ...p, agiu: false })),
    logMesaId: c.logMesaId, logSessaoId: c.logSessaoId,
  };
  return transitar(c, foto, "Combate reiniciado na rodada 1", undefined, true);
}

/** Encerrar sai de combate sem apagar participantes e EXCLUI o
 *  conteúdo do log (pedido do Mestre: não encher o cache). */
export function encerrarCombate(c: Combate): Combate | null {
  if (c.fase === "encerrado") return null;
  const foto: FotoCombate = {
    fase: "encerrado",
    rodada: c.rodada,
    detentor: null,
    agindoId: null, testesTurno: null,
    participantes: c.participantes.map((p) => ({ ...p, agiu: false })),
    logMesaId: c.logMesaId, logSessaoId: c.logSessaoId,
  };
  const encerrado = transitar(c, foto, "Combate encerrado");
  return { ...encerrado, historico: [], logSessaoId: "" };
}

/**
 * Seleção é foco: selecionar elegível mantém a luz só nele;
 * desselecionar devolve as luzes ao grupo sem marcar "já agiu".
 * Não entra na pilha do voltar turno (foco não é transição de turno).
 */
export function selecionarAgindo(c: Combate, tokenId: string | null): Combate | null {
  if (c.fase !== "combate") return null;
  if (tokenId === null) {
    if (c.agindoId === null) return null;
    return { ...c, agindoId: null };
  }
  const p = participanteDe(c, tokenId);
  if (!p || p.grupo !== c.detentor || p.agiu || c.agindoId === tokenId) return null;
  return { ...c, agindoId: tokenId };
}

/**
 * Agindo efetivo para habilitar Passar/Perder: o gravado ou, se o
 * fundo ainda não sincronizou o foco, o único elegível do grupo
 * detentor presente na seleção do canvas. Clicar num token já
 * selecionado não gera evento de seleção novo no Owlbear — sem isto,
 * o clique no canvas não habilitava Passar (só a linha do painel,
 * que grava o foco explicitamente). Itens extras na seleção (anexos)
 * não atrapalham; dois elegíveis selecionados não escolhem ninguém.
 */
export function agindoEfetivo(
  c: Combate, selecao: readonly string[] | undefined,
): string | null {
  if (c.fase !== "combate" || !c.detentor) return null;
  if (c.agindoId) return c.agindoId;
  const candidatos = [...new Set(selecao ?? [])].filter((tokenId) => {
    const p = participanteDe(c, tokenId);
    return !!p && p.grupo === c.detentor && !p.agiu;
  });
  return candidatos.length === 1 ? candidatos[0] : null;
}

/**
 * Participantes realmente sumidos: item apagado da cena. Token que só
 * mudou de camada (Character -> Prop/Mount) continua existindo e NÃO
 * é podado — ao voltar para Character, retoma grupo/agiu/luz sem
 * precisar readicionar.
 */
export function participantesSumidos(
  c: Combate, idsExistentes: ReadonlySet<string>,
): string[] {
  return c.participantes
    .filter((p) => !idsExistentes.has(p.tokenId)).map((p) => p.tokenId);
}

/**
 * Destino automático da iniciativa ao concluir (PDF §1.5): sem
 * testes ou só sucessos mantém o grupo; qualquer falha entrega
 * ao outro. `modo` explícito só para compatibilidade/testes.
 */
export function modoConcluirAutomatico(c: Combate, tokenId: string): ModoConcluir {
  const t = c.testesTurno;
  return t && t.tokenId === tokenId && t.falhas > 0 ? "perder" : "passar";
}

/**
 * Registra o resultado de um teste do turno atual. Só conta para
 * quem está agindo (ou elegível do grupo detentor ainda sem foco,
 * que passa a ser o agindo); teste de reação fora do turno e de
 * quem não detém a iniciativa não altera nada (PDF §1.5).
 */
export function registrarTesteTurno(
  c: Combate, tokenId: string, sucesso: boolean,
): Combate | null {
  if (c.fase !== "combate" || !c.detentor) return null;
  const p = participanteDe(c, tokenId);
  if (!p || p.grupo !== c.detentor || p.agiu) return null;
  if (c.agindoId !== null && c.agindoId !== tokenId) return null;
  const anterior = c.testesTurno?.tokenId === tokenId
    ? c.testesTurno : { tokenId, testes: 0, falhas: 0 };
  return { ...c, agindoId: tokenId, testesTurno: {
    tokenId, testes: anterior.testes + 1,
    falhas: anterior.falhas + (sucesso ? 0 : 1) } };
}

/** No próprio turno/iniciativa (0.0.11): agindo, ou elegível do
 *  grupo detentor ainda sem foco (o teste o torna agindo, como em
 *  registrarTesteTurno). Fora disso é reação/fora do turno. */
export function noProprioTurno(c: Combate, tokenId: string): boolean {
  if (c.fase !== "combate" || !c.detentor) return false;
  const p = participanteDe(c, tokenId);
  if (!p || p.grupo !== c.detentor || p.agiu) return false;
  return c.agindoId === null || c.agindoId === tokenId;
}

/** Custo do Teste de Dificuldade (0.0.12): no próprio turno
 *  consome 1 PA; fora dele consome primeiro 1 PR e, sem PR,
 *  1 PA (resolve o Chefe, sem PR próprio). Sem nenhum dos
 *  dois fora do turno — ou sem PA no turno — retorna null:
 *  o popup avisa e não rola. */
export function recursoCustoTeste(
  c: Combate, tokenId: string, saldos: { pa: number; par: number },
): "pa" | "par" | null {
  if (noProprioTurno(c, tokenId)) return saldos.pa > 0 ? "pa" : null;
  if (saldos.par > 0) return "par";
  return saldos.pa > 0 ? "pa" : null;
}

/** PA e PR esgotados agora (transição, não estado herdado):
 *  é o gatilho da passagem automática do turno. */
export function esgotouPaPar(
  antes: { pa: number; par: number }, depois: { pa: number; par: number },
): boolean {
  return (antes.pa > 0 || antes.par > 0) && depois.pa <= 0 && depois.par <= 0;
}

/**
 * Concluir o turno (botão Passar ou esgotamento de PA/PR): o
 * destino vem dos testes do turno; sem testes, mesmo grupo.
 * Se era o último da rodada, a rodada vira sozinha e o detentor
 * da nova rodada segue o mesmo destino. Grupo desejado sem
 * elegível não cria beco: quem ainda pode agir fica com ela.
 */
export function concluirTurno(
  c: Combate,
  tokenId: string,
  modo?: ModoConcluir,
  nome = "Token",
  folegoAntes?: FolegoAntes | null,
  opcoesLog: OpcoesLogTransicao = {},
): Combate | null {
  if (c.fase !== "combate" || !c.detentor) return null;
  const atual = participanteDe(c, tokenId);
  if (!atual || atual.grupo !== c.detentor || atual.agiu) return null;
  if (c.agindoId !== null && c.agindoId !== tokenId) return null;

  const foto = fotoDe(c);
  // Regra especial do Chefe (Beta v1.9 §5.2, relato do Mestre
  // na v0.13.3): sempre que um PJ age, a iniciativa passa para
  // o Chefe, independente de acertos ou falhas — o destino dos
  // testes (§1.5) não vale contra Chefe. A marca vem do
  // participante ou da ficha fresca (chefeId), para o combate
  // já montado na cena também obedecer.
  const chefe = foto.participantes.find((p) =>
    p.grupo === "ameacas" && (p.chefe || p.tokenId === opcoesLog.chefeId));
  if (chefe) {
    foto.participantes = foto.participantes.map((p) =>
      p.tokenId === chefe.tokenId ? { ...p, chefe: true } : p);
    foto.testesTurno = null;
    if (atual.grupo === "aliados") {
      foto.participantes = foto.participantes.map((p) =>
        p.tokenId === tokenId ? { ...p, agiu: true }
          : p.tokenId === chefe.tokenId ? { ...p, agiu: false } : p);
      foto.detentor = "ameacas";
      foto.agindoId = chefe.tokenId;
      const detalhe = `${nome} concluiu o turno; iniciativa com o Chefe (regra especial)`;
      return transitar(c, foto,
        opcoesLog.soMestre
          ? "Turno concluído; iniciativa com o Chefe (regra especial)"
          : detalhe,
        folegoAntes, false,
        opcoesLog.soMestre ? { entradaMestre: detalhe } : {});
    }
    if (tokenId === chefe.tokenId) {
      // Chefe age várias vezes na rodada (exceção do §1.5):
      // "agiu" só o segura até o próximo PJ agir. Depois dele,
      // Aliados que faltam; sem Aliado, as outras Ameaças; sem
      // ninguém, a rodada vira (fôlego dele é no combate.ts:
      // +1 PA, e 2 PA no primeiro turno da rodada nova).
      foto.participantes = foto.participantes.map((p) =>
        p.tokenId === tokenId ? { ...p, agiu: true } : p);
      foto.agindoId = null;
      const faltam = foto.participantes.filter(
        (p) => p.tokenId !== chefe.tokenId && !p.agiu);
      if (!faltam.length) {
        foto.rodada = Math.min(999, foto.rodada + 1);
        foto.participantes = foto.participantes.map(
          (p) => ({ ...p, agiu: false }));
        foto.detentor = foto.participantes.some((p) => p.grupo === "aliados")
          ? "aliados" : "ameacas";
        const detalheRodada =
          `Rodada ${foto.rodada} — Chefe concluiu o turno; iniciativa com ${rotuloGrupo(foto.detentor)}`;
        return transitar(c, foto,
          opcoesLog.soMestre
            ? `Rodada ${foto.rodada} — turno concluído; iniciativa com ${rotuloGrupo(foto.detentor)}`
            : detalheRodada,
          folegoAntes, false,
          opcoesLog.soMestre ? { entradaMestre: detalheRodada } : {});
      }
      foto.detentor = faltam.some((p) => p.grupo === "aliados")
        ? "aliados" : "ameacas";
      const detalhe =
        `${nome} concluiu o turno; iniciativa com ${rotuloGrupo(foto.detentor)}`;
      return transitar(c, foto,
        opcoesLog.soMestre
          ? `Turno concluído; iniciativa com ${rotuloGrupo(foto.detentor)}`
          : detalhe,
        folegoAntes, false,
        opcoesLog.soMestre ? { entradaMestre: detalhe } : {});
    }
  }
  foto.participantes = foto.participantes.map((p) =>
    p.tokenId === tokenId ? { ...p, agiu: true } : p);
  foto.agindoId = null;
  const destino = modo ?? modoConcluirAutomatico(c, tokenId);
  foto.testesTurno = null;
  const desejado = destino === "passar" ? atual.grupo : outroGrupo(atual.grupo);
  const verbo = destino === "passar" ? "passou a iniciativa" : "perdeu a iniciativa";

  if (foto.participantes.every((p) => p.agiu)) {
    foto.rodada = Math.min(999, foto.rodada + 1);
    foto.participantes = foto.participantes.map((p) => ({ ...p, agiu: false }));
    foto.detentor = foto.participantes.some((p) => p.grupo === desejado)
      ? desejado
      : outroGrupo(desejado);
    // Ameaça/oculto (revisão P0 3): público sem o nome, detalhe
    // com nome só na entrada [mestre] — marcar na ORIGEM, sem
    // depender de filtro por substring do nome atual.
    const detalheRodada =
      `Rodada ${foto.rodada} — ${nome} ${verbo}; iniciativa com ${rotuloGrupo(foto.detentor)}`;
    return transitar(c, foto,
      opcoesLog.soMestre
        ? `Rodada ${foto.rodada} — turno concluído; iniciativa com ${rotuloGrupo(foto.detentor)}`
        : detalheRodada,
      folegoAntes, false,
      opcoesLog.soMestre ? { entradaMestre: detalheRodada } : {});
  }

  foto.detentor = desejado;
  const nota = corrigirDetentor(foto);
  // Com nota, ela já diz com quem ficou a iniciativa ("sem elegíveis,
  // iniciativa com X"): repetir a frase aqui duplicava no log.
  const detalhe = nota
    ? `${nome} ${verbo}${nota}`
    : `${nome} ${verbo}; iniciativa com ${rotuloGrupo(foto.detentor ?? desejado)}`;
  return transitar(c, foto,
    opcoesLog.soMestre
      ? (nota
          ? `Turno concluído${nota}`
          : `Turno concluído; iniciativa com ${rotuloGrupo(foto.detentor ?? desejado)}`)
      : detalhe,
    folegoAntes, false,
    opcoesLog.soMestre ? { entradaMestre: detalhe } : {});
}

/** Voltar turno desfaz a última transição, inclusive a virada de rodada. */
export function voltarTurno(c: Combate): Combate | null {
  const anterior = c.pilha[c.pilha.length - 1];
  if (!anterior) return null;
  const foto = fotoDe(anterior);
  // Foto de outra mesa (estado copiado): não ressuscita log dela.
  const outraMesa = foto.logMesaId !== c.logMesaId;
  if (outraMesa) {
    foto.logMesaId = c.logMesaId;
    foto.logSessaoId = c.logSessaoId || novoIdLog();
  }
  return {
    versao: 1,
    ...foto,
    revisao: c.revisao,
    historico: [...(outraMesa ? [] : c.historico),
      `${prefixoLog(foto.logMesaId, foto.logSessaoId, anterior.rodada)}Voltou o turno`]
      .slice(-MAX_HISTORICO),
    pilha: c.pilha.slice(0, -1),
  };
}

export interface QuemComanda { id: string; papel: "GM" | "PLAYER"; }

/**
 * Dono do token é quem detém a ficha (campo donoId dos recursos);
 * sem dono, só o mestre. Mestre comanda todos. É trava de interface,
 * revalidada na escrita — sem servidor não é segredo técnico.
 */
export function podeComandar(donoId: string | null, quem: QuemComanda): boolean {
  if (quem.papel === "GM") return true;
  return donoId !== null && donoId === quem.id;
}

/**
 * Botão Preparar: puxa TODOS os tokens da cena de uma vez — do mestre
 * para Ameaças, dos jogadores para Aliados (classificação feita por
 * quem chama, a partir do criador/dono do token). Re-preparar
 * reclassifica e limpa o "já agiu"; mover depois continua possível.
 * Em combate, Preparar só readiciona quem falta (token que voltou a
 * ser Character depois de sair da iniciativa), preservando grupos,
 * "já agiu", rodada, detentor e agindo de quem já estava. Token
 * oculto do Owlbear entra igual; quem esconde dele é a exibição.
 */
export function prepararParticipantes(
  c: Combate,
  entradas: { tokenId: string; grupo: Grupo; chefe?: boolean }[],
): Combate | null {
  const vistos = new Set<string>();
  const participantes: Participante[] = [];
  for (const e of entradas) {
    if (!e.tokenId || vistos.has(e.tokenId) || !grupoValido(e.grupo)) continue;
    vistos.add(e.tokenId);
    participantes.push({ tokenId: e.tokenId, grupo: e.grupo, agiu: false,
      ...(e.chefe ? { chefe: true } : {}) });
    if (participantes.length >= MAX_PARTICIPANTES) break;
  }
  if (!participantes.length) return null;
  if (c.fase === "combate") {
    const faltantes = participantes.filter((p) => !participanteDe(c, p.tokenId));
    if (!faltantes.length) return null;
    const foto = fotoDe(c);
    const chefes = new Set(participantes.filter((p) => p.chefe)
      .map((p) => p.tokenId));
    foto.participantes = [
      ...foto.participantes.map((p) => chefes.has(p.tokenId)
        ? { ...p, chefe: true } : p),
      ...faltantes,
    ].slice(0, MAX_PARTICIPANTES);
    const nota = corrigirDetentor(foto);
    const aliadosFaltantes =
      faltantes.filter((p) => p.grupo === "aliados").length;
    // Público só conta Aliados; total/Ameaças vão na [mestre].
    return transitar(c, foto,
      aliadosFaltantes
        ? `${aliadosFaltantes} Aliado(s) readicionado(s) à iniciativa${nota}`
        : `Tokens readicionados à iniciativa${nota}`,
      undefined, false,
      { entradaMestre:
          `${faltantes.length} token(s) readicionado(s) à iniciativa${nota}` });
  }
  const aliados = participantes.filter((p) => p.grupo === "aliados").length;
  const foto: FotoCombate = {
    fase: "preparando", rodada: 1, detentor: null, agindoId: null, testesTurno: null, participantes,
    logMesaId: c.logMesaId, logSessaoId: c.logSessaoId,
  };
  // Contagem de Ameaças (inclusive ocultas) só na entrada
  // [mestre] (revisão P0 3); público vê só os Aliados.
  return transitar(c, foto,
    `Preparado: ${aliados} Aliado(s)`,
    undefined, true,
    { entradaMestre:
        `Preparado: ${aliados} Aliado(s), ${participantes.length - aliados} Ameaça(s)` });
}

/**
 * Token oculto pela ferramenta do Owlbear entra na iniciativa, mas
 * para jogador ele não existe: fora da lista, dos contadores e das
 * indicações (a luz acompanha a visibilidade do token). Só o mestre vê.
 */
export function podeVerParticipante(tokenVisivel: boolean, papel: "GM" | "PLAYER"): boolean {
  return papel === "GM" || tokenVisivel;
}

/**
 * Recursos na iniciativa: mestre vê todos; jogador vê os dos Aliados,
 * nunca os das Ameaças (decisão do usuário).
 */
export function podeVerRecursos(grupo: Grupo, papel: "GM" | "PLAYER"): boolean {
  return papel === "GM" || grupo === "aliados";
}

/**
 * Bandeira na roda (v0.13.2, relato do Mestre): Ameaça VISÍVEL
 * aparece para jogador — só token de fato oculto some (nome,
 * contagem e indicadores). Recursos exatos de Ameaça continuam
 * só do mestre, mesmo se ela estiver no grupo Aliados.
 */
export function podeVerBandeira(
  tokenVisivel: boolean, papel: "GM" | "PLAYER"): boolean {
  return podeVerParticipante(tokenVisivel, papel);
}

export function podeVerRecursosBandeira(
  grupo: Grupo, papel: "GM" | "PLAYER", ehAmeaca: boolean,
  donoExplicito = false): boolean {
  if (papel === "GM") return true;
  // Dono atribuído pelo mestre (v0.14.1) vê os recursos da
  // própria Ameaça; sem atribuição, nunca para jogador.
  if (ehAmeaca) return donoExplicito;
  return podeVerRecursos(grupo, papel);
}
