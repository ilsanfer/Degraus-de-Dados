/**
 * Camada painel × barrinhas do token.
 *
 * A documentação oficial do Owlbear (Popover/Action) não expõe
 * z-index, prioridade nem garantia de ordem de empilhamento: o tipo
 * Popover só tem id/url/tamanho/âncora/hidePaper/disableClickAway/
 * marginThreshold, e a Action só abre/fecha o seu popover. Logo,
 * "reabrir o mesmo id depois" não é garantia — e na prática as
 * barrinhas (hidePaper) continuaram acima do painel (com papel).
 *
 * A defesa é estrutural, em três frentes (ver fundo.ts):
 * 1. painel também hidePaper, com cartão próprio no CSS — mesma
 *    classe de camada das barrinhas, sem depender de papel × sem papel;
 * 2. painel sempre aberto por último como popover NOVO (id rotativo),
 *    nunca reaberto no mesmo id, que pode não reempilhar;
 * 3. operações de UI serializadas numa fila, e levantamento do painel
 *    repetido quando o editor termina de carregar/redimensionar
 *    (setWidth/setHeight tardio também pode reempilhar a barrinha).
 *
 * Este módulo é a máquina de estados pura dessa decisão: cada abertura
 * (ou redimensionamento) do editor gera uma geração nova; o painel só
 * está garantido na frente quando foi aberto/levantado para a geração
 * atual do editor.
 */
export interface EstadoCamada {
  painelAberto: boolean;
  editorAberto: boolean;
  /** Sobe a cada abertura/redimensionamento das barrinhas. */
  geracaoEditor: number;
  /** Geração do editor para a qual o painel já foi aberto por último. */
  painelNaFrenteParaGeracao: number;
  /** Ordem de abertura (maior = aberto por último = mais na frente). */
  sequencia: number;
  sequenciaEditor: number;
  sequenciaPainel: number;
}

export const camadaInicial = (): EstadoCamada => ({
  painelAberto: false,
  editorAberto: false,
  geracaoEditor: 0,
  painelNaFrenteParaGeracao: 0,
  sequencia: 0,
  sequenciaEditor: 0,
  sequenciaPainel: 0,
});

/** Barrinhas abriram (ou redimensionaram): geração nova, painel atrás. */
export const editorAbriu = (e: EstadoCamada): EstadoCamada => ({
  ...e,
  editorAberto: true,
  geracaoEditor: e.geracaoEditor + 1,
  sequencia: e.sequencia + 1,
  sequenciaEditor: e.sequencia + 1,
});

export const editorFechou = (e: EstadoCamada): EstadoCamada => ({
  ...e,
  editorAberto: false,
});

/**
 * Painel aberto como popover novo, por último: fica na frente das
 * barrinhas da geração atual. Vale tanto para abrir com token já
 * selecionado (zoom sobre o token) quanto para levantar depois.
 */
export const painelAbriuNaFrente = (e: EstadoCamada): EstadoCamada => ({
  ...e,
  painelAberto: true,
  painelNaFrenteParaGeracao: e.geracaoEditor,
  sequencia: e.sequencia + 1,
  sequenciaPainel: e.sequencia + 1,
});

export const painelFechou = (e: EstadoCamada): EstadoCamada => ({
  ...e,
  painelAberto: false,
});

/**
 * Precisa levantar o painel agora para ele ficar na frente?
 * Nunca (correção do bug v0.14.2): desde que o painel fecha
 * clicando fora (sem disableClickAway), reabri-lo por último ao
 * selecionar o token punha a camada de clique-fora dele sobre o
 * menu nativo recém-aberto do token, que parava de receber
 * clique. O painel fica onde abriu e as barrinhas, pequenas,
 * ficam acima dele onde sobrepõem.
 */
export const precisaLevantarPainel = (_e: EstadoCamada): boolean =>
  false;

/**
 * Painel = popover nativo da ação (v0.16.3, estrutural): o
 * host alterna abrir/fechar no ícone (mas NÃO fecha clicando
 * fora: ação não tem click-away nativo, v0.16.4),
 * avisando por OBR.action.onOpenChange nos dois sentidos.
 * Antes o painel era popover customizado duplicado e o fundo
 * precisava adivinhar o fechamento nativo por sinal de vida/
 * janelas de tempo — o estado fantasma comia o primeiro
 * clique repetidamente (v0.14.2–v0.16.2). Sem duplicado, não
 * há o que sincronizar: painelAberto só espelha o host.
 */

/**
 * Click-away do painel nativo (v0.16.5): a ação não tem
 * click-away próprio e clicar no mapa com a seleção JÁ vazia
 * (abrir pelo ícone desseleciona) não gera desseleção — era o
 * buraco da v0.16.4, que exigia seleção anterior. Sinais reais
 * de clique fora, todos com o host dono do abrir/fechar (sem
 * estado fantasma nosso): o painel perde o foco (clicou no
 * mapa/outra interface), o jogador muda com seleção vazia, ou
 * troca a ferramenta. A carência de 800 ms protege a
 * desseleção/perda de foco do próprio abrir.
 */
export function fecharPainelPorCliqueFora(entrada: {
  painelAberto: boolean; selecaoAgora?: number;
  abertoHaMs: number; trocouFerramenta?: boolean;
  perdeuFoco?: boolean;
}): boolean {
  if (!entrada.painelAberto || entrada.abertoHaMs <= 800) return false;
  if (entrada.trocouFerramenta || entrada.perdeuFoco) return true;
  return entrada.selecaoAgora === 0;
}
