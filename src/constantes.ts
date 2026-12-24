export const ID = "com.degraus-de-dados.recursos";
export const CHAVE_RECURSOS = `${ID}/recursos`;
export const CHAVE_INDICADOR = `${ID}/indicador`;
/** Estado da iniciativa (Etapa 2) nos metadados da cena, como JSON. */
export const CHAVE_INICIATIVA = `${ID}/iniciativa`;

export const VERSAO = "0.7.2";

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

/**
 * Painel e log como popovers customizados hidePaper (não o popover da
 * ação): a documentação do Owlbear não expõe z-index nem garantia de
 * empilhamento, e reabrir o painel no mesmo id depois das barrinhas
 * não bastou. O painel é aberto por último como popover novo, com id
 * rotativo a partir desta base, deixando as barrinhas ATRÁS dele, sem
 * recolhê-las (decisão do usuário; ver src/camada.ts). O log voltou
 * para dentro do painel, colapsado nas opções do plugin (v0.7.0):
 * popup externo poluía a visibilidade.
 */
export const POPOVER_PAINEL = `${ID}/painel`;
/** Só para fechar um popup de log aberto por versão anterior. */
export const POPOVER_LOG = `${ID}/log`;
/** v0.7.0: um terço mais estreito que os 320 px da v0.6.0. */
export const LARGURA_PAINEL = 213;
/** Altura inicial; depois o painel mede o conteúdo e pede o ajuste
 *  exato ao fundo (sem altura vazia), até este teto com rolagem. */
export const ALTURA_PAINEL_INICIAL = 380;
export const ALTURA_PAINEL_MAXIMA = 520;
/** Baixa o bastante para o painel colapsado mostrar só o topo. */
export const ALTURA_PAINEL_MINIMA = 160;
/** Broadcast local (só neste cliente) entre painel/editor e o fundo. */
export const CANAL_UI = `${ID}/ui`;
