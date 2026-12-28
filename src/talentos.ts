import type { Atributo } from "./ficha";

/**
 * Talentos por casas (v0.15.0, desenho aprovado pelo Mestre):
 * a frase do Cap. 3 da v1.10 vira seletores — quando (própria
 * 1 PA / reação 1 PR), alcance, alvo tipo (em si / aliados / ameaças) + número,
 * atributo testado, dano (sem dano incluso), condição (com
 * personalizada, como a ancestralidade personalizada) e
 * duração. Preço em PM somado das casas; teto pela faixa do
 * N do talento. Acima do teto NÃO salva (decisão do Mestre).
 * Lógica pura, sem SDK, sem polling.
 */

export type QuandoTalento = "propria" | "reacao";
export type AlcanceTalento = "curto" | "medio" | "longo";
export type AlvoTipoTalento = "si" | "aliados" | "ameacas";
export type GravidadeCondicao = "leve" | "media" | "grave";
export type CondicaoTalento = "sem" | GravidadeCondicao | "personalizada";
export type EfeitoTalento = "nenhum" | "vantagem" | "desvantagem";
/** Segunda parte do talento (v1.10 Cap. 3): sub macro de
 *  efeito secundário no fim da frase. */
export type SegundaParteTalento =
  | "nenhuma" | "secundaria" | "condicional" | "atenuante";
export type DuracaoTalento =
  | "instantanea" | "proximo-turno" | "sustentado" | "manual";

export interface CasasTalento {
  /** N do talento: manda no teto de PM pela faixa. */
  nivel: number;
  quando: QuandoTalento;
  alcance: AlcanceTalento;
  /** Tipo do alvo e número de alvos, opções separadas. */
  alvoTipo: AlvoTipoTalento;
  alvoNumero: number;
  atributo: Atributo | "sem-teste";
  /** Faces do dano em falha; 0 = sem dano. */
  danoFaces: number;
  condicao: CondicaoTalento;
  /** Nome escrito da condição personalizada (guardado/exibido). */
  condicaoNome: string;
  /** Gravidade que precifica a personalizada. */
  gravidade: GravidadeCondicao;
  duracao: DuracaoTalento;
  /** Vantagem/Desvantagem aplicada (+1 PM, tabela da pesquisa). */
  efeito: EfeitoTalento;
  /** Ajuste manual do custo final: + ou − PM sobre a conta. */
  ajustePm: number;
  /** Sub macro de efeito secundário (segunda parte). */
  segundaParte: SegundaParteTalento;
  /** Texto escrito do efeito da segunda parte. */
  segundaParteTexto: string;
}

/** Condição aplicada no token (estado ativo na ficha). */
export interface CondicaoAtiva {
  id: string;
  nome: string;
  gravidade: GravidadeCondicao;
  duracao: DuracaoTalento;
  fonte: string;
  /** Rodada/agindo na aplicação: expira no início do próximo
   *  turno do alvo (não no turno em que foi aplicada nele). */
  aplicadaRodada: number;
  aplicadaAgindoId: string | null;
}

/** Configuração padrão do macro (captura do Mestre): própria
 *  1 PA, curto, em si, 1 alvo, sem teste, sem dano, sem
 *  condição, sem efeito, 0 PM, instantânea. O dono da ficha
 *  muda ao construir o macro. */
export const CASAS_PADRAO: CasasTalento = {
  nivel: 1, quando: "propria", alcance: "curto", alvoTipo: "si", alvoNumero: 1,
  atributo: "sem-teste", danoFaces: 0, condicao: "sem",
  condicaoNome: "", gravidade: "leve", duracao: "instantanea", efeito: "nenhum", ajustePm: 0,
  segundaParte: "nenhuma", segundaParteTexto: "",
};

const inteiro = (v: unknown, padrao: number, min: number, max: number) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : padrao;
};

/** Casas lidas de metadata/broadcast: inválida vira null (legado). */
export function normalizarCasas(bruto: unknown): CasasTalento | null {
  if (!bruto || typeof bruto !== "object") return null;
  const c = bruto as Partial<CasasTalento>;
  const quando = c.quando === "reacao" ? "reacao" : "propria";
  const alcance = c.alcance === "medio" || c.alcance === "longo"
    ? c.alcance : "curto";
  // Legado: alvos "si"/"aliado"/1-4 vira tipo + número.
  const legado = (c as { alvos?: unknown }).alvos;
  const alvoTipo: AlvoTipoTalento =
    c.alvoTipo === "si" || c.alvoTipo === "aliados" || c.alvoTipo === "ameacas"
      ? c.alvoTipo
      : legado === "si" ? "si" : legado === "aliado" ? "aliados" : "ameacas";
  const alvoNumero = alvoTipo === "si" ? 1
    : inteiro(c.alvoNumero ?? legado, 1, 1, 4);
  const atributo = ["FOR", "DES", "INT", "VON", "sem-teste"]
    .includes(c.atributo ?? "") ? c.atributo! : "DES";
  const danoFaces = [0, 4, 6, 8, 10, 12].includes(Number(c.danoFaces))
    ? Number(c.danoFaces) : 0;
  const condicao: CondicaoTalento =
    ["sem", "leve", "media", "grave", "personalizada"]
      .includes(c.condicao ?? "") ? c.condicao! : "sem";
  const gravidade: GravidadeCondicao =
    c.gravidade === "media" || c.gravidade === "grave"
      ? c.gravidade : "leve";
  // Manual saiu das opções (Mestre): legado vira sustentado.
  const duracao: DuracaoTalento =
    c.duracao === "manual" ? "sustentado"
    : ["instantanea", "proximo-turno", "sustentado"]
      .includes(c.duracao ?? "") ? c.duracao! : "proximo-turno";
  const efeito: EfeitoTalento =
    c.efeito === "vantagem" || c.efeito === "desvantagem"
      ? c.efeito : "nenhum";
  // Segunda parte removida por enquanto (Mestre, v0.15.4):
  // deveria ser outro menu de macro, não caixa de texto.
  // Legado normaliza para nenhuma — sem custo, frase ou log.
  const segundaParte: SegundaParteTalento = "nenhuma";
  return {
    nivel: inteiro(c.nivel, 1, 1, 12),
    quando, alcance, alvoTipo, alvoNumero, atributo, danoFaces, condicao,
    condicaoNome: typeof c.condicaoNome === "string"
      ? c.condicaoNome.slice(0, 200) : "",
    gravidade, duracao, efeito,
    ajustePm: inteiro(c.ajustePm, 0, -5, 5),
    segundaParte,
    segundaParteTexto: "",
  };
}

export const tetoDoNivel = (nivel: number) =>
  nivel <= 4 ? 3 : nivel <= 8 ? 5 : 7;
export const faixaDoNivel = (nivel: number) =>
  nivel <= 4 ? "N1–4" : nivel <= 8 ? "N5–8" : "N9–12";

const PRECO_DANO: Record<number, number> =
  { 0: 0, 4: 1, 6: 2, 8: 3, 10: 4, 12: 5 };
const PRECO_CONDICAO: Record<string, number> =
  { sem: 0, leve: 1, media: 2, grave: 3 };
const PRECO_ALCANCE: Record<AlcanceTalento, number> =
  { curto: 0, medio: 1, longo: 2 };

export interface ContaTalento {
  dano: number; condicao: number; alcance: number; alvos: number;
  efeito: number; segundaParte: number; ajuste: number;
  custo: number; teto: number; dentroDoTeto: boolean;
}

/** Conta aberta das casas (mockup aprovado). Em si/aliado não
 *  pagam alcance nem alvo extra; aliado é 1 alvo. */
export function contaCasas(casas: CasasTalento): ContaTalento {
  const emSi = casas.alvoTipo === "si";
  const gravidade = casas.condicao === "personalizada"
    ? casas.gravidade : casas.condicao;
  const dano = PRECO_DANO[casas.danoFaces] ?? 0;
  const condicao = PRECO_CONDICAO[gravidade] ?? 0;
  const alcance = emSi ? 0 : PRECO_ALCANCE[casas.alcance];
  const alvos = emSi ? 0 : Math.max(0, casas.alvoNumero - 1);
  const efeito = casas.efeito === "nenhum" ? 0 : 1;
  // Segunda parte (Cap. 3): secundária conta como efeito no
  // preço — do terceiro efeito em diante, +2 PM; condicional
  // custa +1 PM; atenuante/risco não desconta (0).
  const efeitosAntes = (casas.danoFaces ? 1 : 0)
    + (casas.condicao !== "sem" ? 1 : 0) + (efeito ? 1 : 0);
  const segundaParte = casas.segundaParte === "secundaria"
    ? efeitosAntes >= 2 ? 2 : 1
    : casas.segundaParte === "condicional" ? 1 : 0;
  const ajuste = inteiro(casas.ajustePm, 0, -5, 5);
  const custo = Math.max(0,
    dano + condicao + alcance + alvos + efeito + segundaParte + ajuste);
  const teto = tetoDoNivel(casas.nivel);
  return { dano, condicao, alcance, alvos, efeito, segundaParte, ajuste,
    custo, teto,
    dentroDoTeto: custo <= teto };
}

export const custoPmCasas = (casas: CasasTalento) =>
  contaCasas(casas).custo;

/** Acima do teto não salva (Mestre, 2026-12-28). */
export const podeSalvarCasas = (casas: CasasTalento) =>
  contaCasas(casas).dentroDoTeto;

const ROTULO_GRAVIDADE: Record<GravidadeCondicao, string> =
  { leve: "leve", media: "média", grave: "grave" };

export function nomeCondicaoCasas(casas: CasasTalento): string {
  if (casas.condicao === "sem") return "";
  if (casas.condicao === "personalizada") {
    return casas.condicaoNome.trim()
      || `condição personalizada (${ROTULO_GRAVIDADE[casas.gravidade]})`;
  }
  return `condição ${ROTULO_GRAVIDADE[casas.condicao]}`;
}

export const rotuloDuracao = (duracao: DuracaoTalento) =>
  duracao === "instantanea" ? "instantânea"
    : duracao === "proximo-turno" ? "até o início do próximo turno"
    : duracao === "sustentado" ? "enquanto sustentado"
    : "até encerrar manualmente";

/** Frase montada das casas, como no mockup aprovado. */
export function fraseCasas(nome: string, casas: CasasTalento): string {
  const acao = casas.quando === "reacao" ? "1 PR" : "1 PA";
  const cabeca = `${nome.trim() || "Talento"} (${acao}, `
    + `${custoPmCasas(casas)} PM) — `;
  const alcanceTxt = casas.alcance === "medio" ? "médio" : casas.alcance;
  const semTeste = casas.atributo === "sem-teste";
  const quem = casas.alvoTipo === "si"
    ? semTeste ? "em si, sem teste" : `em si testa ${casas.atributo}`
    : `${casas.alvoNumero} ${casas.alvoTipo === "aliados" ? "aliado(s)" : "ameaça(s)"}`
      + ` em alcance ${alcanceTxt}`
      + (semTeste ? ", sem teste" : ` testa(m) ${casas.atributo}`);
  const efeitos: string[] = [];
  if (casas.danoFaces) efeitos.push(`sofre 1d${casas.danoFaces}`);
  if (casas.efeito !== "nenhum") {
    efeitos.push(`fica com ${casas.efeito}`);
  }
  const condicao = nomeCondicaoCasas(casas);
  if (condicao) {
    efeitos.push(`fica ${condicao} (${rotuloDuracao(casas.duracao)})`);
  }
  const principal = cabeca + quem + (efeitos.length
    ? semTeste ? `: ${efeitos.join(" e ")}`
      : `; se falhar, ${efeitos.join(" e ")}`
    : semTeste ? ": nenhum efeito" : "; se falhar, nenhum efeito");
  if (casas.segundaParte === "nenhuma") return principal + ".";
  const texto = casas.segundaParteTexto.trim();
  const rotulo = casas.segundaParte === "secundaria"
    ? texto || "efeito secundário"
    : casas.segundaParte === "condicional"
      ? `se a condição se cumprir, ${texto || "efeito condicional"}`
      : `quem usa paga o risco: ${texto || "risco/atenuante"}`;
  return `${principal}; e ${rotulo}.`;
}

/**
 * Iniciativa do teste de talento (decisão do Mestre): conta
 * para o AUTOR. Alvo falhar = sucesso do autor (mantém);
 * alvo ter sucesso = falha do autor (passa ao acabar PA ou
 * ao Passar). Vale para alvo não-ameaça e em aliado igual.
 * Em si, quem testa é o autor: sucesso dele mantém.
 */
export function sucessoDoAutor(
  alvoTipo: AlvoTipoTalento, alvoTeveSucesso: boolean,
): boolean {
  return alvoTipo === "si" ? alvoTeveSucesso : !alvoTeveSucesso;
}

/**
 * Alcance que impede (Mestre): curto é até 6q — distância em
 * quadrados (centros/dpi) acima disso impede o alvo. Médio/
 * longo não têm medida definida no desenho aprovado, então
 * não inventamos limite para eles.
 */
export function dentroDoAlcance(
  alcance: AlcanceTalento, distanciaQuadrados: number,
): boolean {
  if (alcance !== "curto") return true;
  return distanciaQuadrados <= 6.5;
}

export const distanciaQuadrados = (
  a: { x: number; y: number }, b: { x: number; y: number }, dpi: number,
) => dpi > 0
  ? Math.hypot(a.x - b.x, a.y - b.y) / dpi : 0;

/** Condição expira no início do próximo turno do alvo. */
export function condicaoExpirou(
  condicao: CondicaoAtiva, rodada: number, agindoId: string | null,
  tokenId: string,
): boolean {
  if (condicao.duracao !== "proximo-turno") return false;
  if (agindoId !== tokenId) return false;
  // Aplicada nele durante o próprio turno: só no próximo.
  return !(rodada === condicao.aplicadaRodada
    && condicao.aplicadaAgindoId === tokenId);
}

export function normalizarCondicoes(bruto: unknown): CondicaoAtiva[] {
  if (!Array.isArray(bruto)) return [];
  return bruto.slice(0, 30).flatMap((c) => {
    if (!c || typeof c !== "object") return [];
    const item = c as Partial<CondicaoAtiva>;
    if (typeof item.nome !== "string" || !item.nome.trim()) return [];
    return [{
      id: typeof item.id === "string" && item.id
        ? item.id.slice(0, 200) : `condicao-${item.nome}`,
      nome: item.nome.slice(0, 200),
      gravidade: item.gravidade === "media" || item.gravidade === "grave"
        ? item.gravidade : "leve",
      duracao: ["instantanea", "proximo-turno", "sustentado", "manual"]
        .includes(item.duracao ?? "") ? item.duracao! : "manual",
      fonte: typeof item.fonte === "string" ? item.fonte.slice(0, 200) : "",
      aplicadaRodada: inteiro(item.aplicadaRodada, 0, 0, 9999),
      aplicadaAgindoId: typeof item.aplicadaAgindoId === "string"
        ? item.aplicadaAgindoId.slice(0, 200) : null,
    }];
  });
}
