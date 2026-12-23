export const ID = "com.degraus-de-dados.recursos";
export const CHAVE_RECURSOS = `${ID}/recursos`;
export const CHAVE_INDICADOR = `${ID}/indicador`;

export const VERSAO = "0.3.4";

/**
 * Editor v0.3.4: tamanho intermediário entre v0.3.2 e v0.3.3, ancoradas
 * exatamente nos números representativos do mapa, PM acima do menu nativo, PA/PAr só
 * como pips clicáveis à direita, com + abrindo seletor de dono legível.
 */
export const POPOVER_PV = `${ID}/editor-pv`;
export const POPOVER_PM = `${ID}/editor-pm`;
export const POPOVER_ACOES = `${ID}/editor-acoes`;
export const POPOVERS_EDITOR = [POPOVER_PV, POPOVER_PM, POPOVER_ACOES] as const;

/** Pílula mínima de PV/PM sobre o arco: −, número editável, +. Sem rótulo. */
export const LARGURA_BARRA_RECURSO = 76;
export const ALTURA_BARRA_RECURSO = 14;

/** Direita: só pips clicáveis em coluna e + mínimo. Aberto, vira apenas
 *  uma pílula baixa com o seletor de dono, sem repetir pips nem textos. */
export const LARGURA_BARRA_ACOES = 20;
export const LARGURA_BARRA_ACOES_ABERTA = 110;
export const ALTURA_BARRA_ACOES_FECHADA = 56;
export const ALTURA_BARRA_ACOES_ABERTA = 24;
