export const ID = "com.degraus-de-dados.recursos";
export const CHAVE_RECURSOS = `${ID}/recursos`;
/** Indicador SINCRONIZADO da era ≤v0.11.4: a v0.12.0 não cria
 *  nenhum; a migração apaga os que restarem na cena (ver fundo.ts).
 *  Painel/editor seguem usando a chave na impressão digital para
 *  ignorar esses itens enquanto existirem. */
export const CHAVE_INDICADOR = `${ID}/indicador`;
/** Marca dos indicadores LOCAIS deste cliente (v0.12.0). */
export const CHAVE_INDICADOR_LOCAL = `${ID}/indicador-local`;
/** Marca do protótipo aprovado: item local com ela é apagado e
 *  redesenhado com a marca da v0.12.0, sem arco em dobro. */
export const CHAVE_INDICADOR_LOCAL_PROTO = `${ID}/indicador-local-proto`;
/** Estado da iniciativa (Etapa 2) nos metadados da cena, como JSON. */
export const CHAVE_INICIATIVA = `${ID}/iniciativa`;
/** Ficha (Etapa 3) nos metadados do token. PV/PM/PA/PAr NÃO moram
 *  aqui: continuam na fonte única de CHAVE_RECURSOS. */
export const CHAVE_FICHA = `${ID}/ficha`;
/** Balão de texto do talento mostrado sobre o token (v0.10.0). */
export const CHAVE_BALAO = `${ID}/balao-talento`;

export const VERSAO = "0.12.1";

/**
 * Editor sobre a roda indicativa interna do token (v0.8.1): PV no
 * topo, PM na base acima do menu nativo e PA/PAr como pips clicáveis
 * na borda direita. Sem submenu ☰ de dono: atribuir dono ficou
 * obsoleto com o Preparar (dono = quem detém a ficha).
 */
export const POPOVER_PV = `${ID}/editor-pv`;
export const POPOVER_PM = `${ID}/editor-pm`;
export const POPOVER_ACOES = `${ID}/editor-acoes`;
export const POPOVERS_EDITOR = [POPOVER_PV, POPOVER_PM, POPOVER_ACOES] as const;

/** Pílula mínima de PV/PM sobre o arco: −, número editável, +. Sem rótulo. */
export const LARGURA_BARRA_RECURSO = 86;
export const ALTURA_BARRA_RECURSO = 17;

/** Direita: só pips clicáveis em coluna (2 PA + 1 PAr no padrão). */
export const LARGURA_BARRA_ACOES = 24;
export const ALTURA_BARRA_ACOES = 52;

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
/** v0.7.0: um terço mais estreito que os 320 px da v0.6.0.
 *  É a largura da guia Iniciativa — consolidada, não retrabalhar. */
export const LARGURA_PAINEL = 213;
/** Guias Ficha/Bastidores expandem o painel (desenho v9 aprovado). */
export const LARGURA_PAINEL_FICHA = 400;
/** Altura inicial; depois o painel mede o conteúdo e pede o ajuste
 *  exato ao fundo (sem altura vazia), até este teto com rolagem. */
export const ALTURA_PAINEL_INICIAL = 380;
export const ALTURA_PAINEL_MAXIMA = 640;
/** Baixa o bastante para o painel colapsado mostrar só o topo. */
export const ALTURA_PAINEL_MINIMA = 160;
/** Broadcast local (só neste cliente) entre painel/editor e o fundo. */
export const CANAL_UI = `${ID}/ui`;
