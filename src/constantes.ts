export const ID = "com.degraus-de-dados.recursos";
export const CHAVE_RECURSOS = `${ID}/recursos`;
export const CHAVE_INDICADOR = `${ID}/indicador`;

export const VERSAO = "0.3.2";

/**
 * Editor minimalista (v0.3.2): sem descrições/rótulos, sobrepondo o limite
 * do token onde estão as representações visuais — PV no arco do topo,
 * PM no arco da base, acima da toolbar nativa e PA/PAr só como
 * pips clicáveis à direita, com + mínimo abrindo só o seletor de dono.
 */
export const POPOVER_PV = `${ID}/editor-pv`;
export const POPOVER_PM = `${ID}/editor-pm`;
export const POPOVER_ACOES = `${ID}/editor-acoes`;
export const POPOVERS_EDITOR = [POPOVER_PV, POPOVER_PM, POPOVER_ACOES] as const;

/** Pílula mínima de PV/PM sobre o arco: −, número editável, +. Sem rótulo. */
export const LARGURA_BARRA_RECURSO = 88;
export const ALTURA_BARRA_RECURSO = 18;

/** Direita: só pips clicáveis em coluna e + mínimo. Aberto, vira apenas
 *  uma pílula baixa com o seletor de dono, sem repetir pips nem textos. */
export const LARGURA_BARRA_ACOES = 26;
export const LARGURA_BARRA_ACOES_ABERTA = 112;
export const ALTURA_BARRA_ACOES_FECHADA = 68;
export const ALTURA_BARRA_ACOES_ABERTA = 26;
