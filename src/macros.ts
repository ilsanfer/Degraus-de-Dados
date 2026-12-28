import { DEGRAUS, aplicarPisoDano, type DadoRolado } from "./rolador";
import type { Atributo } from "./ficha";

/**
 * Macros no corpo do texto do talento (0.0.18): o chip mora no
 * texto como marcador legível — [1 PM], [Teste FOR], [Dano d8],
 * [Dano 2d8 área se falhar], [Comum d8] — legado do botão antigo,
 * sem fórmula (criar novo é pelo construtor de casas). Na ficha e no balão o marcador
 * vira chip clicável; editar continua sendo editar o texto.
 * Dano com "se falhar"/"se falha crítica" fica LIGADO ao teste
 * anterior no mesmo texto: ao resolver o alvo, o dano ligado
 * rola nele. Lógica pura, sem SDK.
 */

export type TipoMacro = "pm" | "teste" | "dano" | "comum";
export type LigacaoDano = "falha" | "falha-critica";

export interface Macro {
  tipo: TipoMacro;
  /** PM: quantidade a gastar. */
  quantidade?: number;
  /** Teste: atributo do alvo que rola. */
  atributo?: Atributo;
  /** Dano/Comum: faces e quantidade de dados. */
  faces?: number;
  dados?: number;
  /** Dano: área (bruto, sem piso) ou alvo único (com piso). */
  area?: boolean;
  /** Dano ligado ao teste anterior: dispara nessa condição. */
  ligacao?: LigacaoDano;
}

export type SegmentoTalento =
  | { tipo: "texto"; texto: string }
  | { tipo: "macro"; macro: Macro; indice: number };

const ATRIBUTOS = ["FOR", "DES", "INT", "VON"];
const facesValida = (f: number) =>
  (DEGRAUS as readonly number[]).includes(f) ? f : null;

// [1 PM] · [Teste FOR] · [Dano 2d8 área se falha crítica] · [Comum d8]
const PADRAO_MACRO = new RegExp(
  "\\[\\s*(?:"
  + "(\\d{1,2})\\s*PM"
  + "|Teste\\s+(FOR|DES|INT|VON)"
  + "|(Dano|Comum)\\s+(?:(\\d{1,2})\\s*)?d(4|6|8|10|12)"
  + "(\\s+área|\\s+area)?"
  + "(\\s+se\\s+falha\\s+crítica|\\s+se\\s+falha\\s+critica|\\s+se\\s+falhar)?"
  + ")\\s*\\]",
  "gi",
);

function macroDoMatch(m: RegExpMatchArray): Macro | null {
  if (m[1]) {
    const quantidade = Math.min(99, Math.max(1, Number(m[1])));
    return { tipo: "pm", quantidade };
  }
  if (m[2]) {
    const atributo = m[2].toUpperCase();
    return ATRIBUTOS.includes(atributo)
      ? { tipo: "teste", atributo: atributo as Atributo } : null;
  }
  const faces = facesValida(Number(m[5]));
  if (!faces) return null;
  const dados = Math.min(12, Math.max(1, Number(m[4]) || 1));
  if (m[3].toLowerCase() === "comum") return { tipo: "comum", faces, dados };
  const ligacao: LigacaoDano | undefined = m[7]
    ? (/cr[ií]tica/i.test(m[7]) ? "falha-critica" : "falha")
    : undefined;
  return { tipo: "dano", faces, dados, area: !!m[6], ligacao };
}

/** Quebra o texto do talento em texto e chips, na ordem. */
export function segmentosTalento(texto: string): SegmentoTalento[] {
  const segmentos: SegmentoTalento[] = [];
  let ultimo = 0;
  let indice = 0;
  for (const m of texto.matchAll(PADRAO_MACRO)) {
    const macro = macroDoMatch(m);
    if (!macro || m.index === undefined) continue;
    if (m.index > ultimo) {
      segmentos.push({ tipo: "texto", texto: texto.slice(ultimo, m.index) });
    }
    segmentos.push({ tipo: "macro", macro, indice: indice++ });
    ultimo = m.index + m[0].length;
  }
  if (ultimo < texto.length) {
    segmentos.push({ tipo: "texto", texto: texto.slice(ultimo) });
  }
  return segmentos;
}

export const macrosDoTexto = (texto: string): Macro[] =>
  segmentosTalento(texto)
    .filter((s): s is Extract<SegmentoTalento, { tipo: "macro" }> =>
      s.tipo === "macro")
    .map((s) => s.macro);

/** Marcador legível do chip legado no texto. */
export function textoMacro(macro: Macro): string {
  switch (macro.tipo) {
    case "pm": return `[${macro.quantidade ?? 1} PM]`;
    case "teste": return `[Teste ${macro.atributo ?? "FOR"}]`;
    case "comum":
      return `[Comum ${(macro.dados ?? 1) > 1 ? macro.dados : ""}d${macro.faces ?? 8}]`;
    case "dano": {
      const base = `[Dano ${(macro.dados ?? 1) > 1 ? macro.dados : ""}d${macro.faces ?? 8}`;
      const area = macro.area ? " área" : "";
      const ligacao = macro.ligacao === "falha" ? " se falhar"
        : macro.ligacao === "falha-critica" ? " se falha crítica" : "";
      return `${base}${area}${ligacao}]`;
    }
  }
}

/** Rótulo do chip clicável. */
export function rotuloMacro(macro: Macro): string {
  switch (macro.tipo) {
    case "pm": return `${macro.quantidade ?? 1} PM`;
    case "teste": return `🎯 Teste ${macro.atributo ?? "FOR"}`;
    case "comum":
      return `🎲 Comum ${(macro.dados ?? 1) > 1 ? macro.dados : ""}d${macro.faces ?? 8}`;
    case "dano": {
      const ligacao = macro.ligacao === "falha" ? " se falhar"
        : macro.ligacao === "falha-critica" ? " se falha crítica" : "";
      return `💥 Dano ${(macro.dados ?? 1) > 1 ? macro.dados : ""}d${macro.faces ?? 8}`
        + `${macro.area ? " área" : ""}${ligacao}`;
    }
  }
}

/**
 * Danos ligados a um teste (pelo índice dele entre os macros):
 * os chips de dano com ligação que vêm depois dele, até o
 * próximo teste. Sem teste anterior, ligação não dispara.
 */
export function danosLigadosAoTeste(
  macros: Macro[], indiceTeste: number,
): Macro[] {
  const ligados: Macro[] = [];
  for (let i = indiceTeste + 1; i < macros.length; i++) {
    if (macros[i].tipo === "teste") break;
    if (macros[i].tipo === "dano" && macros[i].ligacao) {
      ligados.push(macros[i]);
    }
  }
  return ligados;
}

export type GrauMacro =
  | "sucesso-critico" | "sucesso" | "falha" | "falha-critica";

export const grauMacro = (total: number, cd: number): GrauMacro =>
  total >= cd + 4 ? "sucesso-critico"
    : total >= cd ? "sucesso"
      : total <= cd - 4 ? "falha-critica" : "falha";

export const ehCritico = (grau: GrauMacro) =>
  grau === "sucesso-critico" || grau === "falha-critica";

/**
 * Qual dano ligado dispara para o grau, sem a pergunta do
 * crítico: falha → "se falhar"; falha crítica → o de falha
 * crítica, ou o de falha se não houver um específico.
 * Sucesso (crítico ou não) não dispara dano ligado sozinho —
 * no crítico quem decide é a pergunta vantagem/maximizar.
 */
export function danoParaGrau(
  ligados: Macro[], grau: GrauMacro,
): Macro | null {
  if (grau === "falha") {
    return ligados.find((d) => d.ligacao === "falha") ?? null;
  }
  if (grau === "falha-critica") {
    return ligados.find((d) => d.ligacao === "falha-critica")
      ?? ligados.find((d) => d.ligacao === "falha") ?? null;
  }
  return null;
}

/** Dano que a opção "Maximizar dano" do crítico aplica. */
export function danoParaMaximizar(
  ligados: Macro[], grau: GrauMacro,
): Macro | null {
  return danoParaGrau(ligados, grau) ?? ligados[0] ?? null;
}

/** Estado que a escolha do crítico marca na ficha de quem
 *  rolou: sucesso crítico → vantagem; falha crítica →
 *  desvantagem (0.0.19). Grau sem crítico não marca nada. */
export const estadoDoCritico = (grau: GrauMacro):
  "vantagem" | "desvantagem" | null =>
  grau === "sucesso-critico" ? "vantagem"
    : grau === "falha-critica" ? "desvantagem" : null;

/** Dano maximizado (0.0.19): o dado rola normalmente e o
 *  resultado FINAL sobe para o máximo do dado (soma das faces);
 *  se já era o máximo, nada muda (jaMaximo). */
export function maximizarDano(dados: DadoRolado[], emArea: boolean) {
  const { bruto, final: finalAntes } = aplicarPisoDano(dados, emArea);
  const maximo = dados.reduce((soma, d) => soma + d.faces, 0);
  return { bruto, finalAntes, final: maximo, maximo,
    jaMaximo: finalAntes >= maximo };
}

/**
 * Valida macro vindo de broadcast (revisão P0 7/P2 33): forma e
 * números conferidos — quantidade NaN virava log "restam NaN",
 * dado fora dos degraus ou quantidade gigante travava a mesa.
 * Devolve macro limpo ou null.
 */
export function macroValido(bruto: unknown): Macro | null {
  if (!bruto || typeof bruto !== "object") return null;
  const m = bruto as Partial<Macro>;
  if (m.tipo === "pm") {
    const quantidade = Number(m.quantidade ?? 1);
    if (!Number.isInteger(quantidade) || quantidade < 1 || quantidade > 99) {
      return null;
    }
    return { tipo: "pm", quantidade };
  }
  if (m.tipo === "teste") {
    return m.atributo && ATRIBUTOS.includes(m.atributo)
      ? { tipo: "teste", atributo: m.atributo } : null;
  }
  if (m.tipo === "dano" || m.tipo === "comum") {
    const faces = facesValida(Number(m.faces));
    const dados = Number(m.dados ?? 1);
    if (!faces || !Number.isInteger(dados) || dados < 1 || dados > 12) {
      return null;
    }
    if (m.tipo === "comum") return { tipo: "comum", faces, dados };
    const ligacao = m.ligacao === "falha" || m.ligacao === "falha-critica"
      ? m.ligacao : undefined;
    return { tipo: "dano", faces, dados, area: m.area === true, ligacao };
  }
  return null;
}

/** Seleção de dados do macro para o popup (ex.: "8:2"). */
export const selecaoMacro = (macro: Macro): string =>
  macro.faces ? `${macro.faces}:${macro.dados ?? 1}` : "";

/** Fonte de Dado de Bloqueio nos itens do defensor. */
export interface FonteBloqueio {
  bloqueioFaces: number;
  bloqueiosGratuitos: number;
}

/**
 * Melhor bloqueio do defensor: maior dado entre os itens e
 * bloqueios gratuitos de qualquer item (escudo usa o dado da
 * armadura/outra fonte, §1.9). Sem dado, faces 0.
 */
export function escolherFonteBloqueio(
  fontes: FonteBloqueio[],
): FonteBloqueio {
  return {
    bloqueioFaces: Math.max(0, ...fontes.map((f) => f.bloqueioFaces || 0)),
    bloqueiosGratuitos: Math.max(0,
      ...fontes.map((f) => f.bloqueiosGratuitos || 0)),
  };
}

/**
 * Dano bloqueado (Mestre, §1.9): dano de alvo único com Piso
 * de Dano, menos o Dado de Bloqueio bruto (sem piso nele),
 * mínimo 1 — não existe bloqueio completo.
 */
export function danoComBloqueio(
  dadosDano: DadoRolado[], bloqueioRolado: number,
) {
  const piso = aplicarPisoDano(dadosDano, false);
  return {
    bruto: piso.bruto,
    danoComPiso: piso.final,
    bloqueio: bloqueioRolado,
    final: Math.max(1, piso.final - bloqueioRolado),
  };
}
