export const ID = "com.degraus-de-dados.recursos";
export const CHAVE_RECURSOS = `${ID}/recursos`;
export const CHAVE_INDICADOR = `${ID}/indicador`;
/** Estado da iniciativa (Etapa 2) nos metadados da cena, como JSON. */
export const CHAVE_INICIATIVA = `${ID}/iniciativa`;

export const VERSAO = "0.4.0";

/**
 * Editor aprovado (v0.3.5, auditoria v0.3.6 sem mudar design):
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
