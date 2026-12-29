import { aplicarPisoDano, type DadoRolado } from "./rolador";

/**
 * Resolução de teste/dano dos macros por casas e de item.
 * Os chips legados no texto do talento ([Teste FOR], [Dano d8],
 * [1 PM]…) foram REMOVIDOS por completo: o texto do talento é
 * só texto — marcador antigo não vira botão nem executa nada;
 * macro é só pelo construtor de casas / macro de item.
 * Lógica pura, sem SDK.
 */

/** Dano vinculado ao teste das casas/item: rola no alvo na
 *  falha (e na falha crítica); área = bruto, alvo único = piso. */
export interface DanoLigado {
  faces: number;
  dados: number;
  area?: boolean;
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
 * Dano que dispara sozinho para o grau, sem a pergunta do
 * crítico: falha/falha crítica rolam o dano ligado; sucesso
 * (crítico ou não) não — no crítico quem decide é a pergunta
 * vantagem/maximizar.
 */
export function danoParaGrau(
  ligados: DanoLigado[], grau: GrauMacro,
): DanoLigado | null {
  if (grau === "falha" || grau === "falha-critica") {
    return ligados[0] ?? null;
  }
  return null;
}

/** Dano que a opção "Maximizar dano" do crítico aplica. */
export function danoParaMaximizar(
  ligados: DanoLigado[], grau: GrauMacro,
): DanoLigado | null {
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
