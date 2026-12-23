export const ID = "com.degraus-de-dados.recursos";
export const CHAVE_RECURSOS = `${ID}/recursos`;
export const CHAVE_INDICADOR = `${ID}/indicador`;

export const VERSAO = "0.3.0";

/**
 * Editor dividido em três barrinhas (v0.3.0), conversando com o desenho
 * dos indicadores no mapa: PV acima do token (arco vermelho), PM abaixo
 * (arco azul) e PA/PAr à direita (pips), com o botão + pequeno na
 * barrinha da direita expandindo dono e futuros elementos.
 * Escala do menu nativo do Owlbear: discreta, sem cartão grande.
 */
export const POPOVER_PV = `${ID}/editor-pv`;
export const POPOVER_PM = `${ID}/editor-pm`;
export const POPOVER_ACOES = `${ID}/editor-acoes`;
export const POPOVERS_EDITOR = [POPOVER_PV, POPOVER_PM, POPOVER_ACOES] as const;

/** Barrinha horizontal de PV/PM: selo, −, trilha com número editável, +. */
export const LARGURA_BARRA_RECURSO = 150;
export const ALTURA_BARRA_RECURSO = 26;

/** Barrinha da direita: PA, PAr e rodapé com nome + botão expansível. */
export const LARGURA_BARRA_ACOES = 132;
export const ALTURA_BARRA_ACOES_FECHADA = 72;
export const ALTURA_BARRA_ACOES_ABERTA = 144;
