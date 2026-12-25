/**
 * Etapa 2 — iniciativa dinâmica por grupos (lógica pura, sem Owlbear).
 *
 * A posse da iniciativa é do GRUPO, não uma ordem numérica: várias
 * chevrons = grupo escolhendo quem age; um chevron duplo = agindo;
 * nenhuma = já agiu, grupo sem iniciativa ou fora de combate.
 * Passar iniciativa mantém a escolha no mesmo grupo; perder entrega ao
 * outro. Quem detém a nova rodada é decidido pelo último token da
 * rodada anterior: passar mantém o grupo dele, perder entrega ao outro.
 */

import { FRACAO_DIAMETRO_VISIVEL_TOKEN } from "./recursos";

export type Grupo = "aliados" | "ameacas";
export type FaseCombate = "preparando" | "combate" | "encerrado";
export type ModoConcluir = "passar" | "perder";

export interface Participante {
  tokenId: string;
  grupo: Grupo;
  agiu: boolean;
}

/** PA/PAr de antes do fôlego, para o voltar turno desfazer a recuperação. */
export interface FolegoAntes { tokenId: string; pa: number; par: number; }

/** Foto do núcleo do estado, para o voltar turno desfazer a transição. */
export interface FotoCombate {
  fase: FaseCombate;
  rodada: number;
  detentor: Grupo | null;
  agindoId: string | null;
  participantes: Participante[];
  folegoAntes?: FolegoAntes | null;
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
    if (typeof p.tokenId !== "string" || !p.tokenId || vistos.has(p.tokenId)) continue;
    if (!grupoValido(p.grupo)) continue;
    vistos.add(p.tokenId);
    saida.push({ tokenId: p.tokenId, grupo: p.grupo, agiu: p.agiu === true });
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
  return { fase, rodada, detentor: fase === "combate" ? detentorRecuperado : null,
    agindoId, participantes, folegoAntes,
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
  logMesaId: c.logMesaId ?? "",
  logSessaoId: c.logSessaoId ?? "",
});

const prefixoLog = (mesaId: string, sessaoId: string, rodada: number) =>
  `${mesaId}|${sessaoId}|R${rodada} · `;

/**
 * Log só da rodada atual, desta mesa e desta sessão/combate.
 * Entradas legadas (só "R2 · ..."), de outra mesa (estado copiado
 * para mesa nova) ou de sessão anterior ficam fora — era isso que
 * fazia o log mostrar sessões anteriores no reteste da v0.7.0.
 */
export function historicoRodadaAtual(c: Combate, mesaAtualId = c.logMesaId): string[] {
  if (!c.logSessaoId) return [];
  if (c.logMesaId && mesaAtualId !== c.logMesaId) return [];
  const prefixo = prefixoLog(c.logMesaId, c.logSessaoId, c.rodada);
  const entradas = c.historico.filter((h) => h.startsWith(prefixo))
    .map((h) => h.slice(prefixo.length));
  // Entrada idêntica repetida em seguida é eco de escrita/evento, não
  // dois fatos: o log mostra uma vez (limpa também histórico já gravado).
  return entradas.filter((h, i) => h !== entradas[i - 1]);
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
  if (papel === "GM") {
    return entradas.map((h) => h.startsWith(PREFIXO_LOG_MESTRE)
      ? h.slice(PREFIXO_LOG_MESTRE.length) : h);
  }
  return entradas.filter((h) => !h.startsWith(PREFIXO_LOG_MESTRE));
}

/**
 * Aplica transição registrando foto anterior e motivo no histórico.
 * `novaSessaoLog` (preparar/iniciar/reiniciar/recomeçar após encerrar)
 * limpa o histórico: log é só do combate atual. Estado legado sem
 * sessão também recomeça limpo na primeira transição.
 */
function transitar(
  c: Combate, foto: FotoCombate, motivo: string, folegoAntes?: FolegoAntes | null,
  novaSessaoLog = false,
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
      `${prefixoLog(novaFoto.logMesaId, sessaoId, foto.rodada)}${motivo}`
        .slice(0, MAX_TEXTO_HISTORICO)]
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

/** Indicação visível: elegível do grupo detentor; com agindo, só ele. */
export function indicacaoVisivel(c: Combate, tokenId: string): boolean {
  if (c.fase !== "combate" || !c.detentor) return false;
  const p = participanteDe(c, tokenId);
  if (!p || p.grupo !== c.detentor || p.agiu) return false;
  return c.agindoId === null || c.agindoId === tokenId;
}

/**
 * Indicação de iniciativa (v0.12.3): chevron ▼ ESTÁTICO acima do
 * token, decisão do Mestre de abandonar intermitência/luz/sombra
 * após o custo do anel pulsante e do protótipo em shader. Sem
 * temporizador, sem escrita periódica: 1 item local por token
 * marcado, reconciliado como os arcos. Elegível: chevron vazado
 * (contorno amarelo, preenchimento escuro translúcido); agindo:
 * chevron cheio amarelo, maior e DUPLO (dois empilhados) — a
 * distinção do mockup aprovado. A lógica não muda: elegíveis
 * marcados; selecionar um apaga os demais e fica só o agindo;
 * passar devolve aos elegíveis; quem já agiu, sem marca.
 */
export const ESTILO_CHEVRON_INICIATIVA = {
  cor: "#ffd95e",
  preenchimentoElegivel: "#232733",
  opacidadePreenchimentoElegivel: 0.55,
} as const;

export interface GeometriaChevronIniciativa {
  /** 1 = elegível, 2 = agindo (duplo empilhado). */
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
  /** Polígonos (1 ou 2) em pontos relativos à ponta do chevron
   *  de baixo: x centrado no token, y para cima negativo. */
  poligonos: { x: number; y: number }[][];
}

export function geometriaChevronIniciativa(
  larguraToken: number, agindo: boolean,
): GeometriaChevronIniciativa {
  const largura = Math.max(0, larguraToken);
  const escala = Math.max(0.55, Math.min(1.6, largura / 140 || 1));
  const raioVisivel = (largura * FRACAO_DIAMETRO_VISIVEL_TOKEN) / 2;
  const folga = 6 * escala;
  const larguraChevron = largura * (agindo ? 0.44 : 0.34);
  const altura = largura * (agindo ? 0.24 : 0.19);
  const espessura = largura * (agindo ? 0.10 : 0.085);
  const separacao = largura * 0.09;
  const quantidade = agindo ? 2 : 1;
  const poligono = (baseY: number) => [
    { x: -larguraChevron / 2, y: baseY - altura },
    { x: 0, y: baseY },
    { x: larguraChevron / 2, y: baseY - altura },
    { x: larguraChevron / 2, y: baseY - altura + espessura },
    { x: 0, y: baseY - espessura },
    { x: -larguraChevron / 2, y: baseY - altura + espessura },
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
    poligonos: Array.from({ length: quantidade },
      (_, i) => poligono(-i * (altura * 0.55 + separacao))),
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
export function adicionarParticipantes(c: Combate, tokenIds: string[]): Combate | null {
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
  foto.participantes = [
    ...foto.participantes,
    ...novos.map((tokenId) => ({ tokenId, grupo: "ameacas" as Grupo, agiu: false })),
  ].slice(0, MAX_PARTICIPANTES);
  return transitar(c, foto, `${novos.length} token(s) entraram como Ameaças`,
    undefined, recomecando);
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
export function moverParticipante(c: Combate, tokenId: string, grupo: Grupo): Combate | null {
  const atual = participanteDe(c, tokenId);
  if (!atual || atual.grupo === grupo) return null;
  const foto = fotoDe(c);
  foto.participantes = foto.participantes.map((p) =>
    p.tokenId === tokenId ? { ...p, grupo } : p);
  if (foto.agindoId === tokenId && grupo !== foto.detentor) foto.agindoId = null;
  const nota = corrigirDetentor(foto);
  return transitar(c, foto, `Token movido para ${rotuloGrupo(grupo)}${nota}`);
}

export function removerParticipantes(c: Combate, tokenIds: string[]): Combate | null {
  const ids = new Set(tokenIds);
  if (!c.participantes.some((p) => ids.has(p.tokenId))) return null;
  const foto = fotoDe(c);
  foto.participantes = foto.participantes.filter((p) => !ids.has(p.tokenId));
  if (foto.agindoId && ids.has(foto.agindoId)) foto.agindoId = null;
  const nota = corrigirDetentor(foto);
  return transitar(c, foto, `Participante removido da iniciativa${nota}`);
}

/** Preparar ≠ iniciar: luzes só nascem aqui, com detentor explícito. */
export function iniciarCombate(c: Combate, detentor: Grupo): Combate | null {
  if (c.fase === "combate" || !c.participantes.length) return null;
  if (!c.participantes.some((p) => p.grupo === detentor)) return null;
  const foto: FotoCombate = {
    fase: "combate",
    rodada: 1,
    detentor,
    agindoId: null,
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
    agindoId: null,
    participantes: c.participantes.map((p) => ({ ...p, agiu: false })),
    logMesaId: c.logMesaId, logSessaoId: c.logSessaoId,
  };
  return transitar(c, foto, "Combate reiniciado na rodada 1", undefined, true);
}

/** Encerrar remove as luzes e sai de combate, sem apagar participantes. */
export function encerrarCombate(c: Combate): Combate | null {
  if (c.fase === "encerrado") return null;
  const foto: FotoCombate = {
    fase: "encerrado",
    rodada: c.rodada,
    detentor: null,
    agindoId: null,
    participantes: c.participantes.map((p) => ({ ...p, agiu: false })),
    logMesaId: c.logMesaId, logSessaoId: c.logSessaoId,
  };
  return transitar(c, foto, "Combate encerrado");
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
 * Passar: termina o turno e o mesmo grupo continua escolhendo.
 * Perder: termina o turno e o outro grupo escolhe.
 * Se era o último da rodada, a rodada vira sozinha e o detentor da
 * nova rodada segue a resposta dele (passar = grupo dele continua;
 * perder = outro grupo abre). Grupo desejado sem elegível não cria
 * beco: quem ainda pode agir fica com a iniciativa.
 */
export function concluirTurno(
  c: Combate,
  tokenId: string,
  modo: ModoConcluir,
  nome = "Token",
  folegoAntes?: FolegoAntes | null,
): Combate | null {
  if (c.fase !== "combate" || !c.detentor) return null;
  const atual = participanteDe(c, tokenId);
  if (!atual || atual.grupo !== c.detentor || atual.agiu) return null;
  if (c.agindoId !== null && c.agindoId !== tokenId) return null;

  const foto = fotoDe(c);
  foto.participantes = foto.participantes.map((p) =>
    p.tokenId === tokenId ? { ...p, agiu: true } : p);
  foto.agindoId = null;
  const desejado = modo === "passar" ? atual.grupo : outroGrupo(atual.grupo);
  const verbo = modo === "passar" ? "passou a iniciativa" : "perdeu a iniciativa";

  if (foto.participantes.every((p) => p.agiu)) {
    foto.rodada = Math.min(999, foto.rodada + 1);
    foto.participantes = foto.participantes.map((p) => ({ ...p, agiu: false }));
    foto.detentor = foto.participantes.some((p) => p.grupo === desejado)
      ? desejado
      : outroGrupo(desejado);
    return transitar(c, foto,
      `Rodada ${foto.rodada} — ${nome} ${verbo}; iniciativa com ${rotuloGrupo(foto.detentor)}`,
      folegoAntes);
  }

  foto.detentor = desejado;
  const nota = corrigirDetentor(foto);
  // Com nota, ela já diz com quem ficou a iniciativa ("sem elegíveis,
  // iniciativa com X"): repetir a frase aqui duplicava no log.
  return transitar(c, foto,
    nota
      ? `${nome} ${verbo}${nota}`
      : `${nome} ${verbo}; iniciativa com ${rotuloGrupo(foto.detentor ?? desejado)}`,
    folegoAntes);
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
  entradas: { tokenId: string; grupo: Grupo }[],
): Combate | null {
  const vistos = new Set<string>();
  const participantes: Participante[] = [];
  for (const e of entradas) {
    if (!e.tokenId || vistos.has(e.tokenId) || !grupoValido(e.grupo)) continue;
    vistos.add(e.tokenId);
    participantes.push({ tokenId: e.tokenId, grupo: e.grupo, agiu: false });
    if (participantes.length >= MAX_PARTICIPANTES) break;
  }
  if (!participantes.length) return null;
  if (c.fase === "combate") {
    const faltantes = participantes.filter((p) => !participanteDe(c, p.tokenId));
    if (!faltantes.length) return null;
    const foto = fotoDe(c);
    foto.participantes = [...foto.participantes, ...faltantes]
      .slice(0, MAX_PARTICIPANTES);
    const nota = corrigirDetentor(foto);
    return transitar(c, foto,
      `${faltantes.length} token(s) readicionado(s) à iniciativa${nota}`);
  }
  const aliados = participantes.filter((p) => p.grupo === "aliados").length;
  const foto: FotoCombate = {
    fase: "preparando", rodada: 1, detentor: null, agindoId: null, participantes,
    logMesaId: c.logMesaId, logSessaoId: c.logSessaoId,
  };
  return transitar(c, foto,
    `Preparado: ${aliados} Aliado(s), ${participantes.length - aliados} Ameaça(s)`,
    undefined, true);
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
