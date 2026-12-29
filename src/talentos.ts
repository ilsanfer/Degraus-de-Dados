import type { Atributo } from "./ficha";

/**
 * Talentos por casas (v0.15.0, desenho aprovado pelo Mestre):
 * a frase do Cap. 3 da v1.10 vira seletores — quando (própria
 * 1 PA / 2 PA / reação 1 PR), alcance (curto até 6q,
 * médio até 12q, longo até 18q), alvo tipo (em si / aliados / ameaças) + número,
 * atributo testado, dano (sem dano incluso), condição (com
 * personalizada, como a ancestralidade personalizada) e
 * duração. Preço em PM somado das casas; teto pela faixa do
 * N do talento. Acima do teto NÃO salva (decisão do Mestre).
 * Lógica pura, sem SDK, sem polling.
 */

export type QuandoTalento = "propria" | "propria-2pa" | "reacao";
export type AlcanceTalento = "curto" | "medio" | "longo";
export type AlvoTipoTalento = "si" | "aliados" | "ameacas";
export type GravidadeCondicao = "leve" | "media" | "grave";
export type CondicaoTalento = "sem" | GravidadeCondicao | "personalizada";
export type EfeitoTalento = "nenhum" | "vantagem" | "desvantagem";
/** Efeito secundário do talento (v1.10 Cap. 3, mockup
 *  aprovado 2026-12-29): subtalento/upgrade como GATILHO —
 *  nem sempre ativa; ao clicar em Usar, pergunta se ativa.
 *  Secundário: ativado, sempre resolve, conta como efeito
 *  no preço (soma das casas dele). Condicional: ativado,
 *  depende do gatilho, soma das casas + 1 PM. Condição
 *  atenuante: risco/preço de quem usa, não desconta (0 PM),
 *  alvos travados em si. */
export type TipoEfeitoSecundario =
  | "secundaria" | "condicional" | "atenuante";
/** Quando o condicional/atenuante dispara (grau do teste
 *  principal é detectável; ficção vira pergunta na hora). */
export type DisparaEfeitoSecundario =
  | "sempre" | "alvo-falha" | "alvo-falha-critica"
  | "alvo-sucesso" | "perguntar";
/** Efeito extra que só existe no efeito secundário. */
export type ExtraEfeitoSecundario = "nenhum" | "mover" | "informacao";

/** Sub-macro do efeito secundário: as MESMAS casas do macro
 *  principal (sem N — teto é do talento) + efeito extra.
 *  Colapsado e neutro por padrão, como os macros vigentes. */
export interface EfeitoSecundario {
  tipo: TipoEfeitoSecundario;
  disparaQuando: DisparaEfeitoSecundario;
  quando: QuandoTalento;
  alcance: AlcanceTalento;
  alvoTipo: AlvoTipoTalento;
  alvoNumero: number;
  atributo: Atributo | "sem-teste";
  danoFaces: number;
  condicao: CondicaoTalento;
  condicaoNome: string;
  gravidade: GravidadeCondicao;
  duracao: DuracaoTalento;
  efeito: EfeitoTalento;
  extra: ExtraEfeitoSecundario;
  /** Informação parcial (1 PM) ou revelar (2 PM). */
  informacao: "parcial" | "revelar";
  bloqueiosGratuitos: number;
  ajustePm: number;
  sustentacaoPm: number;
}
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
  /** Bloqueios gratuitos por turno que o talento FORNECE ao
   *  dono (v1.10): 0, 1 ou 2; cada um custa 1 PM na construção
   *  (subir de categoria, +1 PM). Passivo: vale tendo o
   *  talento na ficha, sem precisar usar o macro. */
  bloqueiosGratuitos: number;
  /** Ajuste manual do custo final: + ou − PM sobre a conta.
   *  Só ele pode passar do teto pelo N (Mestre). */
  ajustePm: number;
  /** PM cobrado a cada turno sustentado (0 = sem custo). */
  sustentacaoPm: number;
  /** Efeito secundário (gatilho); null = nenhum (colapsado). */
  efeitoSecundario: EfeitoSecundario | null;
}

/** Condição aplicada no token (estado ativo na ficha). */
export interface CondicaoAtiva {
  id: string;
  nome: string;
  gravidade: GravidadeCondicao;
  /** Nível numérico sem limite (editor manual, Mestre
   *  2026-12-29): quando presente, manda no número do selo;
   *  `gravidade` fica derivada (1 leve, 2 média, 3+ grave)
   *  para leitores antigos. Ausente = nível da gravidade. */
  nivel?: number;
  duracao: DuracaoTalento;
  fonte: string;
  /** Rodada/agindo na aplicação: expira no início do próximo
   *  turno do alvo (não no turno em que foi aplicada nele). */
  aplicadaRodada: number;
  aplicadaAgindoId: string | null;
  /** Dono/autor do talento: duração conta pelo turno dele. */
  autorId: string;
  autorNome: string;
  sustentacaoPm: number;
  aplicadaRevisao: number;
  ultimaSustentacaoRevisao: number;
}

/** Configuração padrão do macro (captura do Mestre): própria
 *  1 PA, curto, em si, 1 alvo, sem teste, sem dano, sem
 *  condição, sem efeito, 0 PM, instantânea. O dono da ficha
 *  muda ao construir o macro. */
export const CASAS_PADRAO: CasasTalento = {
  nivel: 1, quando: "propria", alcance: "curto", alvoTipo: "si", alvoNumero: 1,
  atributo: "sem-teste", danoFaces: 0, condicao: "sem",
  condicaoNome: "", gravidade: "leve", duracao: "instantanea", efeito: "nenhum", bloqueiosGratuitos: 0, ajustePm: 0, sustentacaoPm: 0,
  efeitoSecundario: null,
};

/** Efeito secundário recém-aberto: opções neutras dos macros
 *  vigentes (própria 1 PA, curto, em si, 1, sem teste/dano/
 *  condição/efeito/extra, ajuste 0, instantânea). */
export const EFEITO_SECUNDARIO_PADRAO: EfeitoSecundario = {
  tipo: "secundaria", disparaQuando: "sempre",
  quando: "propria", alcance: "curto", alvoTipo: "si", alvoNumero: 1,
  atributo: "sem-teste", danoFaces: 0, condicao: "sem",
  condicaoNome: "", gravidade: "leve", duracao: "instantanea",
  efeito: "nenhum", extra: "nenhum", informacao: "parcial",
  bloqueiosGratuitos: 0, ajustePm: 0, sustentacaoPm: 0,
};

const inteiro = (v: unknown, padrao: number, min: number, max: number) => {
  const n = Math.round(Number(v));
  return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : padrao;
};


/** Efeito secundário lido de metadata: inválido/ausente vira
 *  null (nenhum). Legado segundaParte/segundaParteTexto (caixa
 *  de texto removida na v0.15.4) NÃO migra — era outro desenho.
 *  Atenuante trava alvos em si; condicional sem teste no
 *  principal só pode ser "perguntar na hora" (sem grau). */
export function normalizarEfeitoSecundario(
  bruto: unknown, atributoPrincipal?: string,
): EfeitoSecundario | null {
  if (!bruto || typeof bruto !== "object") return null;
  const e = bruto as Partial<EfeitoSecundario>;
  if (e.tipo !== "secundaria" && e.tipo !== "condicional"
      && e.tipo !== "atenuante") return null;
  const tipo = e.tipo;
  const semTestePrincipal = atributoPrincipal === "sem-teste";
  let disparaQuando: DisparaEfeitoSecundario =
    tipo === "secundaria" ? "sempre"
    : e.disparaQuando === "alvo-falha"
      || e.disparaQuando === "alvo-falha-critica"
      || e.disparaQuando === "alvo-sucesso"
      || e.disparaQuando === "perguntar"
      ? e.disparaQuando
      : tipo === "condicional"
        ? semTestePrincipal ? "perguntar" : "alvo-falha-critica"
        : "sempre";
  if (tipo === "condicional" && semTestePrincipal
      && disparaQuando !== "perguntar") disparaQuando = "perguntar";
  if (tipo === "atenuante" && disparaQuando !== "alvo-sucesso") {
    disparaQuando = "sempre";
  }
  const alvoTipo: AlvoTipoTalento = tipo === "atenuante" ? "si"
    : e.alvoTipo === "aliados" || e.alvoTipo === "ameacas"
      ? e.alvoTipo : "si";
  const duracao: DuracaoTalento =
    e.duracao === "manual" ? "sustentado"
    : ["instantanea", "proximo-turno", "sustentado"]
      .includes(e.duracao ?? "") ? e.duracao! : "instantanea";
  return {
    tipo, disparaQuando,
    quando: e.quando === "reacao" || e.quando === "propria-2pa"
      ? e.quando : "propria",
    alcance: e.alcance === "medio" || e.alcance === "longo"
      ? e.alcance : "curto",
    alvoTipo,
    alvoNumero: alvoTipo === "si" ? 1 : inteiro(e.alvoNumero, 1, 1, 4),
    atributo: ["FOR", "DES", "INT", "VON", "sem-teste"]
      .includes(e.atributo ?? "") ? e.atributo! : "sem-teste",
    danoFaces: [0, 4, 6, 8, 10, 12].includes(Number(e.danoFaces))
      ? Number(e.danoFaces) : 0,
    condicao: ["sem", "leve", "media", "grave", "personalizada"]
      .includes(e.condicao ?? "") ? e.condicao! : "sem",
    condicaoNome: typeof e.condicaoNome === "string"
      ? e.condicaoNome.slice(0, 200) : "",
    gravidade: e.gravidade === "media" || e.gravidade === "grave"
      ? e.gravidade : "leve",
    duracao,
    efeito: e.efeito === "vantagem" || e.efeito === "desvantagem"
      ? e.efeito : "nenhum",
    extra: e.extra === "mover" || e.extra === "informacao"
      ? e.extra : "nenhum",
    informacao: e.informacao === "revelar" ? "revelar" : "parcial",
    bloqueiosGratuitos: inteiro(e.bloqueiosGratuitos, 0, 0, 2),
    ajustePm: inteiro(e.ajustePm, 0, -5, 5),
    sustentacaoPm: inteiro(e.sustentacaoPm, 0, 0, 5),
  };
}

/** Casas lidas de metadata/broadcast: inválida vira null (legado). */
export function normalizarCasas(bruto: unknown): CasasTalento | null {
  if (!bruto || typeof bruto !== "object") return null;
  const c = bruto as Partial<CasasTalento>;
  const quando = c.quando === "reacao" || c.quando === "propria-2pa"
    ? c.quando : "propria";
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
  return {
    nivel: inteiro(c.nivel, 1, 1, 12),
    quando, alcance, alvoTipo, alvoNumero, atributo, danoFaces, condicao,
    condicaoNome: typeof c.condicaoNome === "string"
      ? c.condicaoNome.slice(0, 200) : "",
    gravidade, duracao, efeito,
    bloqueiosGratuitos: inteiro(c.bloqueiosGratuitos, 0, 0, 2),
    ajustePm: inteiro(c.ajustePm, 0, -5, 5),
    sustentacaoPm: inteiro(c.sustentacaoPm, 0, 0, 5),
    efeitoSecundario: normalizarEfeitoSecundario(
      c.efeitoSecundario, atributo),
  };
}

export const tetoDoNivel = (nivel: number) =>
  nivel <= 4 ? 3 : nivel <= 8 ? 5 : 7;
export const faixaDoNivel = (nivel: number) =>
  nivel <= 4 ? "N1–4" : nivel <= 8 ? "N5–8" : "N9–12";

/** Rótulo do custo de ação do Quando (Mestre: 2 PA incluso). */
export const rotuloAcaoCasas = (quando: QuandoTalento) =>
  quando === "reacao" ? "1 PR" : quando === "propria-2pa" ? "2 PA" : "1 PA";

/** Limite de cada alcance em quadrados (Mestre). */
export const LIMITE_ALCANCE: Record<AlcanceTalento, number> =
  { curto: 6, medio: 12, longo: 18 };
export const rotuloAlcance = (alcance: AlcanceTalento) =>
  `${alcance === "medio" ? "médio" : alcance} (até ${LIMITE_ALCANCE[alcance]}q)`;

const PRECO_DANO: Record<number, number> =
  { 0: 0, 4: 1, 6: 2, 8: 3, 10: 4, 12: 5 };
const PRECO_CONDICAO: Record<string, number> =
  { sem: 0, leve: 1, media: 2, grave: 3 };
const PRECO_ALCANCE: Record<AlcanceTalento, number> =
  { curto: 0, medio: 1, longo: 2 };

export interface ContaTalento {
  dano: number; condicao: number; alcance: number; alvos: number;
  efeito: number; bloqueios: number; efeitoSecundario: number; ajuste: number;
  custo: number; teto: number; dentroDoTeto: boolean;
}

/** Preço das casas do efeito secundário: mesma conta do
 *  macro principal (dano, condição, efeito, alcance, alvos
 *  extras, bloqueio gratuito, ajuste) + efeito extra
 *  (mover outro 2q = 2 PM; informação parcial 1, revelar 2). */
export function precoCasasEfeitoSecundario(e: EfeitoSecundario): number {
  const emSi = e.alvoTipo === "si";
  const gravidade = e.condicao === "personalizada" ? e.gravidade : e.condicao;
  const extra = e.extra === "mover" ? 2
    : e.extra === "informacao" ? (e.informacao === "revelar" ? 2 : 1) : 0;
  return Math.max(0,
    (PRECO_DANO[e.danoFaces] ?? 0)
    + (PRECO_CONDICAO[gravidade] ?? 0)
    + (e.efeito === "nenhum" ? 0 : 1)
    + (emSi ? 0 : PRECO_ALCANCE[e.alcance])
    + (emSi ? 0 : Math.max(0, e.alvoNumero - 1))
    + inteiro(e.bloqueiosGratuitos, 0, 0, 2)
    + extra + inteiro(e.ajustePm, 0, -5, 5));
}

/** Parcela do efeito secundário na conta (mockup aprovado):
 *  secundário soma as casas dele; condicional soma + 1 PM;
 *  condição atenuante não desconta nem cobra (0). */
export function precoEfeitoSecundario(
  e: EfeitoSecundario | null | undefined,
): number {
  if (!e || e.tipo === "atenuante") return 0;
  return precoCasasEfeitoSecundario(e) + (e.tipo === "condicional" ? 1 : 0);
}

/** Conta aberta das casas (mockup aprovado). Em si não paga
 *  alcance nem alvo extra. */
export function contaCasas(casas: CasasTalento): ContaTalento {
  const emSi = casas.alvoTipo === "si";
  const gravidade = casas.condicao === "personalizada"
    ? casas.gravidade : casas.condicao;
  const dano = PRECO_DANO[casas.danoFaces] ?? 0;
  const condicao = PRECO_CONDICAO[gravidade] ?? 0;
  const alcance = emSi ? 0 : PRECO_ALCANCE[casas.alcance];
  const alvos = emSi ? 0 : Math.max(0, casas.alvoNumero - 1);
  const efeito = casas.efeito === "nenhum" ? 0 : 1;
  // Bloqueio gratuito fornecido (v1.10): 1 PM na construção
  // por bloqueio; subir de categoria (1 -> 2), +1 PM.
  const bloqueios = inteiro(casas.bloqueiosGratuitos, 0, 0, 2);
  const efeitoSecundario = precoEfeitoSecundario(casas.efeitoSecundario);
  const ajuste = inteiro(casas.ajustePm, 0, -5, 5);
  const custoBase = Math.max(0,
    dano + condicao + alcance + alvos + efeito + bloqueios
    + efeitoSecundario);
  const custo = Math.max(0, custoBase + ajuste);
  const teto = tetoDoNivel(casas.nivel);
  return { dano, condicao, alcance, alvos, efeito, bloqueios,
    efeitoSecundario, ajuste,
    custo, teto,
    // Ajuste PM é a única exceção ao teto (Mestre): a conta
    // sem o ajuste positivo precisa caber; o excesso dele passa.
    dentroDoTeto: custo <= teto || (ajuste > 0 && custoBase <= teto) };
}

export const custoPmCasas = (casas: CasasTalento) =>
  contaCasas(casas).custo;

/** Acima do teto não salva (Mestre, 2026-12-28). */
export const podeSalvarCasas = (casas: CasasTalento) =>
  contaCasas(casas).dentroDoTeto;

const ROTULO_GRAVIDADE: Record<GravidadeCondicao, string> =
  { leve: "leve", media: "média", grave: "grave" };

export function nomeCondicaoCasas(
  casas: Pick<CasasTalento, "condicao" | "condicaoNome" | "gravidade">,
): string {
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

export const rotuloTipoEfeitoSecundario = (tipo: TipoEfeitoSecundario) =>
  tipo === "secundaria" ? "Secundário"
    : tipo === "condicional" ? "Condicional" : "Condição atenuante";

/** O que o efeito secundário faz, em frase, sem o "dispara
 *  quando" (cartão: caixa do gatilho). Neutro declara nenhum
 *  efeito, como no mockup. */
export function fragmentoEfeitoSecundario(e: EfeitoSecundario): string {
  const quem = e.alvoTipo === "si" ? "quem usa"
    : e.alvoTipo === "aliados" ? "aliado(s)" : "ameaça(s)";
  const efeitos: string[] = [];
  if (e.danoFaces) efeitos.push(`sofre 1d${e.danoFaces}`);
  const condicao = nomeCondicaoCasas(e);
  if (condicao) {
    efeitos.push(`fica ${condicao} (${rotuloDuracao(e.duracao)}`
      + `${e.duracao === "sustentado"
        ? `, sustentar ${e.sustentacaoPm} PM/turno` : ""})`);
  }
  if (e.efeito !== "nenhum") efeitos.push(`fica com ${e.efeito}`);
  if (e.extra === "mover") {
    efeitos.push(e.alvoTipo === "si" ? "se move 2q" : "é movido 2q");
  } else if (e.extra === "informacao") {
    efeitos.push(e.informacao === "revelar"
      ? "tem informação revelada por completo"
      : "tem informação parcial revelada");
  }
  if (e.bloqueiosGratuitos > 0) {
    efeitos.push(`fornece ${e.bloqueiosGratuitos} bloqueio(s) `
      + "gratuito(s) por turno");
  }
  const alvo = e.alvoTipo === "si" ? quem
    : `${e.alvoNumero} ${quem} em alcance ${rotuloAlcance(e.alcance)}`;
  const teste = e.atributo === "sem-teste" ? ", sem teste"
    : ` testa(m) ${e.atributo}`;
  const acao = e.quando === "reacao" ? "em reação (1 PR), "
    : e.quando === "propria-2pa" ? "em ação própria (2 PA), "
    : "em ação própria (1 PA), ";
  return acao + alvo + teste + (efeitos.length
    ? `${e.atributo === "sem-teste" ? ": " : "; se falhar, "}`
      + efeitos.join(" e ")
    : ": nenhum efeito (opções neutras)");
}

/** Trecho final da frase do construtor: marca a opcionalidade
 *  do gatilho ("se ativar o efeito secundário"). */
export function trechoEfeitoSecundario(casas: CasasTalento): string {
  const e = casas.efeitoSecundario;
  if (!e) return "";
  const frag = fragmentoEfeitoSecundario(e);
  if (e.tipo === "secundaria") {
    return `; e, se ativar o efeito secundário, ${frag}`;
  }
  if (e.tipo === "atenuante") {
    return e.disparaQuando === "alvo-sucesso"
      ? `; e, se ativar o efeito secundário e o alvo tiver sucesso, ${frag}`
      : `; e, se ativar o efeito secundário, ${frag}`;
  }
  const cond = {
    "alvo-falha": "se o alvo falhar",
    "alvo-falha-critica": "se o alvo falhar crítico",
    "alvo-sucesso": "se o alvo tiver sucesso",
    "perguntar": "se a condição se cumprir (perguntar na hora)",
    "sempre": "se a condição se cumprir",
  }[e.disparaQuando];
  return `; e, se ativar o efeito secundário e ${cond}, ${frag}`;
}

/** Portão do gatilho pelo grau do teste principal: true
 *  dispara, false não se cumpriu, null = perguntar na hora
 *  (ficção). Sem teste principal (grau null) só perguntar/
 *  sempre disparam. Bloqueio conta como sem grau (null):
 *  condicional por grau não se cumpre, atenuante sempre vai. */
export function efeitoSecundarioDispara(
  e: EfeitoSecundario, grau: string | null,
): boolean | null {
  if (e.tipo === "secundaria") return true;
  if (e.disparaQuando === "perguntar") return null;
  if (e.disparaQuando === "sempre") return true;
  if (!grau) return false;
  if (e.disparaQuando === "alvo-falha") {
    return grau === "falha" || grau === "falha-critica";
  }
  if (e.disparaQuando === "alvo-falha-critica") {
    return grau === "falha-critica";
  }
  return grau === "sucesso" || grau === "sucesso-critico";
}

/** Frase montada das casas, como no mockup aprovado. No
 *  cartão (incluirSecundario=false) o efeito secundário sai
 *  da frase principal e vira caixa de gatilho própria. */
export function fraseCasas(
  nome: string, casas: CasasTalento, incluirSecundario = true,
): string {
  const acao = rotuloAcaoCasas(casas.quando);
  const cabeca = `${nome.trim() || "Talento"} (${acao}, `
    + `${custoPmCasas(casas)} PM) — `;
  const alcanceTxt = rotuloAlcance(casas.alcance);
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
    efeitos.push(`fica ${condicao} (${rotuloDuracao(casas.duracao)}`
      + `${casas.duracao === "sustentado"
        ? `, sustentar ${casas.sustentacaoPm ?? 0} PM/turno` : ""})`);
  }
  const principal = cabeca + quem + (efeitos.length
    ? semTeste ? `: ${efeitos.join(" e ")}`
      : `; se falhar, ${efeitos.join(" e ")}`
    : semTeste ? ": nenhum efeito" : "; se falhar, nenhum efeito")
    + (casas.bloqueiosGratuitos > 0
      ? `; fornece ${casas.bloqueiosGratuitos} bloqueio(s) gratuito(s) por turno`
      : "");
  return principal
    + (incluirSecundario ? trechoEfeitoSecundario(casas) : "") + ".";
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
 * Alcance que impede (Mestre): curto até 6q, médio até 12q,
 * longo até 18q — distância em quadrados (centros/dpi) acima
 * do limite impede o alvo (tolerância de meia célula).
 */
export function dentroDoAlcance(
  alcance: AlcanceTalento, distanciaQuadrados: number,
): boolean {
  return distanciaQuadrados <= LIMITE_ALCANCE[alcance] + 0.5;
}

export const distanciaQuadrados = (
  a: { x: number; y: number }, b: { x: number; y: number }, dpi: number,
) => dpi > 0
  ? Math.hypot(a.x - b.x, a.y - b.y) / dpi : 0;

/** Condição expira no início do próximo turno do DONO do
 *  talento (autor), que é notificado então (Mestre). Legado
 *  sem autor conta pelo turno do alvo. */
export function condicaoExpirou(
  condicao: CondicaoAtiva, rodada: number, agindoId: string | null,
  tokenId: string,
): boolean {
  if (condicao.duracao !== "proximo-turno") return false;
  const donoTurno = condicao.autorId || tokenId;
  if (agindoId !== donoTurno) return false;
  // Aplicada durante o turno do dono: só no próximo dele.
  return !(rodada === condicao.aplicadaRodada
    && condicao.aplicadaAgindoId === donoTurno);
}

/** Nível numérico da condição: `nivel` explícito (sem teto)
 *  ou o da gravidade (leve 1, média 2, grave 3). */
export function nivelCondicao(
  condicao: { nivel?: unknown; gravidade?: unknown },
): number {
  const n = Math.floor(Number(condicao.nivel));
  if (Number.isFinite(n) && n >= 1) return n;
  return condicao.gravidade === "grave" ? 3
    : condicao.gravidade === "media" ? 2 : 1;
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
      // Nível numérico sem limite superior (só inteiro >= 1).
      ...(Number.isFinite(Math.floor(Number(item.nivel)))
        && Math.floor(Number(item.nivel)) >= 1
        ? { nivel: Math.floor(Number(item.nivel)) } : {}),
      duracao: ["instantanea", "proximo-turno", "sustentado", "manual"]
        .includes(item.duracao ?? "") ? item.duracao! : "manual",
      fonte: typeof item.fonte === "string" ? item.fonte.slice(0, 200) : "",
      aplicadaRodada: inteiro(item.aplicadaRodada, 0, 0, 9999),
      aplicadaAgindoId: typeof item.aplicadaAgindoId === "string"
        ? item.aplicadaAgindoId.slice(0, 200) : null,
      autorId: typeof item.autorId === "string"
        ? item.autorId.slice(0, 200) : "",
      autorNome: typeof item.autorNome === "string"
        ? item.autorNome.slice(0, 200) : "",
      sustentacaoPm: inteiro(item.sustentacaoPm, 0, 0, 5),
      aplicadaRevisao: inteiro(item.aplicadaRevisao, -1, -1, 999999),
      ultimaSustentacaoRevisao: inteiro(
        item.ultimaSustentacaoRevisao, -1, -1, 999999),
    }];
  });
}
