export const ID = "com.degraus-de-dados.recursos";
export const CHAVE_RECURSOS = `${ID}/recursos`;
export const CHAVE_INDICADOR = `${ID}/indicador`;

export const VERSAO = "0.3.5";

/**
 * Editor v0.3.5 (ajuste final): barras um pouco maiores que a v0.3.4,
 * números exatamente sobre os representativos do mapa (sinais −/+ podem
 * passar das bordas), pips sobre os pips do mapa, PM acima do menu
 * nativo e menu de mais opções em 3 traços (☰), sem confundir com o +.
 */
export const POPOVER_PV = `${ID}/editor-pv`;
export const POPOVER_PM = `${ID}/editor-pm`;
export const POPOVER_ACOES = `${ID}/editor-acoes`;
export const POPOVERS_EDITOR = [POPOVER_PV, POPOVER_PM, POPOVER_ACOES] as const;

/** Pílula mínima de PV/PM sobre o arco: −, número editável, +. Sem rótulo. */
export const LARGURA_BARRA_RECURSO = 86;
export const ALTURA_BARRA_RECURSO = 17;

/** Direita: só pips clicáveis em coluna e ☰ mínimo. Aberto, vira apenas
 *  uma pílula baixa com o seletor de dono, sem repetir pips nem textos. */
export const LARGURA_BARRA_ACOES = 24;
export const LARGURA_BARRA_ACOES_ABERTA = 118;
export const ALTURA_BARRA_ACOES_FECHADA = 72;
export const ALTURA_BARRA_ACOES_ABERTA = 26;
