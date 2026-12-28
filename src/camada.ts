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
 * Fechar clicando fora (v0.14.2, pedido do Mestre): o painel é
 * popover customizado SEM disableClickAway — clicar no mapa (ou
 * em qualquer interface fora dele) fecha, como nos outros
 * plugins. O SDK não avisa esse fechamento (Popover não tem
 * onClose/isOpen), então o próprio painel avisa ao morrer
 * (pagehide) e manda sinal de vida enquanto aberto; o fundo
 * sincroniza o estado com um atraso curto. O atraso é o que
 * separa os casos: clicar num token fecha o painel no host
 * (sem levantamento reabrindo por cima do menu nativo — bug
 * v0.14.2) e a sincronia só confirma o fechamento; clicar no
 * ícone fecha no host e o alternar do
 * ícone chega com o estado ainda "aberto", fechando de vez em
 * vez de reabrir. Popup de rolagem, macros, log e bandeiras
 * seguem com disableClickAway — só o painel fecha clicando fora.
 */
export const ATRASO_SINCRONIA_FECHAMENTO_PAINEL_MS = 500;
/** Janela em que o fechamento nativo e o clique no ícone são o
 *  MESMO clique (fechar pelo ícone): fora dela, clicar abre. */
export const JANELA_CLIQUE_FECHAR_PAINEL_MS = 350;
/** Sinal de vida mais velho que isto = painel já morreu no host
 *  (pagehide perdido): o clique no ícone abre, não "fecha" um
 *  painel fantasma — era o clique duplo para abrir (Mestre). */
export const LIMITE_SINAL_PARA_ABRIR_MS = 1800;

export function decidirCliqueIconePainel(
  painelAberto: boolean,
  ultimoSinalEm: number | null,
  fechamentoNativoEm: number | null,
  agora: number,
): "abrir" | "fechar" {
  if (painelAberto) {
    const sinalVelho = ultimoSinalEm !== null
      && agora - ultimoSinalEm > LIMITE_SINAL_PARA_ABRIR_MS;
    return sinalVelho ? "abrir" : "fechar";
  }
  if (fechamentoNativoEm !== null
      && agora - fechamentoNativoEm <= JANELA_CLIQUE_FECHAR_PAINEL_MS) {
    return "fechar";
  }
  return "abrir";
}
export const INTERVALO_SINAL_PAINEL_MS = 1000;
/** Sem sinal por mais que isto, o painel morreu sem avisar. */
export const LIMITE_SILENCIO_PAINEL_MS = 3000;
/** Carência para o iframe nascer e mandar o primeiro sinal. */
export const CARENCIA_SINAL_PAINEL_MS = 6000;

/** Aviso de morte vale só para a instância atual e aberta. */
export function fechamentoNativoPainelValido(
  painelAberto: boolean,
  instanciaAviso: number,
  sequenciaAtual: number,
): boolean {
  return painelAberto && instanciaAviso === sequenciaAtual;
}

/** Silêncio do sinal de vida = fechamento nativo sem aviso. */
export function painelSilencioso(
  abertoEm: number | null,
  ultimoSinalEm: number | null,
  agora: number,
): boolean {
  if (abertoEm === null) return false;
  if (ultimoSinalEm === null) {
    return agora - abertoEm > CARENCIA_SINAL_PAINEL_MS;
  }
  return agora - ultimoSinalEm > LIMITE_SILENCIO_PAINEL_MS;
}
