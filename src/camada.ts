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
  logAberto: boolean;
  /** Sobe a cada abertura/redimensionamento das barrinhas. */
  geracaoEditor: number;
  /** Geração do editor para a qual o painel já foi aberto por último. */
  painelNaFrenteParaGeracao: number;
  /** Ordem de abertura (maior = aberto por último = mais na frente). */
  sequencia: number;
  sequenciaLog: number;
  sequenciaEditor: number;
  sequenciaPainel: number;
}

export const camadaInicial = (): EstadoCamada => ({
  painelAberto: false,
  editorAberto: false,
  logAberto: false,
  geracaoEditor: 0,
  painelNaFrenteParaGeracao: 0,
  sequencia: 0,
  sequenciaLog: 0,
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

/**
 * Log aberto/reaberto (minimizar/expandir também reempilha): ele é o
 * mais discreto da pilha e deve ficar ATRÁS das barrinhas e do painel
 * (decisão do usuário: minimamente invasivo, sem sobrepor menus).
 * Como não há z-index, abrir o log por último o poria na frente —
 * por isso quem abre o log reempilha editor e painel depois dele.
 */
export const logAbriu = (e: EstadoCamada): EstadoCamada => ({
  ...e,
  logAberto: true,
  sequencia: e.sequencia + 1,
  sequenciaLog: e.sequencia + 1,
});

export const logFechou = (e: EstadoCamada): EstadoCamada => ({
  ...e,
  logAberto: false,
});

/** Log ficou na frente de barrinhas/painel e precisa ir para trás? */
export const precisaReempilharAposLog = (e: EstadoCamada): boolean =>
  e.logAberto && (
    (e.editorAberto && e.sequenciaEditor < e.sequenciaLog)
    || (e.painelAberto && e.sequenciaPainel < e.sequenciaLog)
  );

export const painelFechou = (e: EstadoCamada): EstadoCamada => ({
  ...e,
  painelAberto: false,
});

/** Precisa levantar o painel agora para ele ficar na frente? */
export const precisaLevantarPainel = (e: EstadoCamada): boolean =>
  e.painelAberto && e.editorAberto
  && e.painelNaFrenteParaGeracao !== e.geracaoEditor;
