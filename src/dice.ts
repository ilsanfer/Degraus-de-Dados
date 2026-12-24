/**
 * Integração com o Dice+ (plugin suporte de rolagem) pela API
 * oficial de broadcast dele — sem chave, sem aba nova. Macros
 * futuras de rolagem usam este módulo; por ora a ficha tem uma
 * entrada mínima para rolar notação e ver o resultado.
 *
 * Canais documentados do Dice+:
 * - pronto?   "dice-plus/isReady" {requestId, timestamp}
 *             -> resposta com 'ready'
 * - validar   "dice-plus/validate-notation"
 * - rolar     "dice-plus/roll-request" {rollId, playerId,
 *             playerName, rollTarget, diceNotation, showResults,
 *             timestamp, source} com destination ALL
 * - resultado "{source}/roll-result" {rollId, result:{totalValue,
 *             rollSummary, groups}}
 * - erro      "{source}/roll-error"
 * Manifest do Dice+: https://dice-plus.missinglinkdev.com/manifest.json
 *
 * O transporte é injetado (broadcast do Owlbear em produção, mock
 * nos testes): este arquivo não importa o SDK.
 */

/** Source estável do nosso plugin nos pedidos ao Dice+. */
export const FONTE_DICE = "degraus-de-dados";
export const CANAL_DICE_PRONTO = "dice-plus/isReady";
export const CANAL_DICE_VALIDAR = "dice-plus/validate-notation";
export const CANAL_DICE_ROLAR = "dice-plus/roll-request";
export const CANAL_DICE_RESULTADO = `${FONTE_DICE}/roll-result`;
export const CANAL_DICE_ERRO = `${FONTE_DICE}/roll-error`;
export const MANIFEST_DICE_PLUS =
  "https://dice-plus.missinglinkdev.com/manifest.json";

export type AlvoRolagem = "everyone" | "self" | "dm" | "gm_only";

export interface TransporteDice {
  enviar(canal: string, dados: unknown, destino: "ALL" | "LOCAL" | "REMOTE"): Promise<void>;
  ouvir(canal: string, cb: (dados: unknown) => void): () => void;
}

export interface ResultadoRolagem {
  rollId: string;
  total: number;
  resumo: string;
  grupos: unknown;
}

export class ErroDicePlus extends Error {
  constructor(public codigo: "ausente" | "invalida" | "erro" | "timeout",
    mensagem: string) {
    super(mensagem);
    this.name = "ErroDicePlus";
  }
}

let sequenciaDice = 0;
const novoIdDice = (prefixo: string) =>
  `${prefixo}-${Date.now().toString(36)}-${(sequenciaDice += 1).toString(36)}`
  + `-${Math.random().toString(36).slice(2, 8)}`;

/** Mensagem de "pronto?" do Dice+. */
export function montarPedidoPronto(requestId = novoIdDice("pronto")) {
  return { requestId, timestamp: Date.now() };
}

/** Mensagem de validação de notação. */
export function montarPedidoValidacao(
  diceNotation: string, requestId = novoIdDice("validar"),
) {
  return { requestId, diceNotation, source: FONTE_DICE, timestamp: Date.now() };
}

export interface PedidoRolagem {
  rollId: string;
  playerId: string;
  playerName: string;
  rollTarget: AlvoRolagem;
  diceNotation: string;
  showResults: boolean;
  timestamp: number;
  source: string;
}

/** Mensagem de rolagem no formato documentado do Dice+. */
export function montarPedidoRolagem(opcoes: {
  playerId: string;
  playerName: string;
  diceNotation: string;
  rollTarget?: AlvoRolagem;
  showResults?: boolean;
  rollId?: string;
}): PedidoRolagem {
  return {
    rollId: opcoes.rollId ?? novoIdDice("rolagem"),
    playerId: opcoes.playerId,
    playerName: opcoes.playerName,
    rollTarget: opcoes.rollTarget ?? "everyone",
    diceNotation: opcoes.diceNotation.trim(),
    showResults: opcoes.showResults ?? true,
    timestamp: Date.now(),
    source: FONTE_DICE,
  };
}

/** Interpreta o payload de "{source}/roll-result"; null se não bate. */
export function interpretarResultado(dados: unknown): ResultadoRolagem | null {
  if (!dados || typeof dados !== "object") return null;
  const d = dados as { rollId?: unknown; result?: unknown };
  if (typeof d.rollId !== "string" || !d.result || typeof d.result !== "object") {
    return null;
  }
  const r = d.result as { totalValue?: unknown; rollSummary?: unknown; groups?: unknown };
  const total = Number(r.totalValue);
  if (!Number.isFinite(total)) return null;
  return {
    rollId: d.rollId,
    total,
    resumo: typeof r.rollSummary === "string" ? r.rollSummary : "",
    grupos: r.groups ?? null,
  };
}

const MENSAGEM_AUSENTE =
  "Dice+ não respondeu — ele precisa estar instalado e ativo na sala "
  + `(${MANIFEST_DICE_PLUS}).`;

export interface OpcoesClienteDice {
  /** Espera pela resposta de "pronto?" antes de declarar ausente. */
  timeoutProntoMs?: number;
  /** Espera pelo resultado da rolagem. */
  timeoutRolagemMs?: number;
}

/**
 * Cliente reutilizável do Dice+: pronto?/validar/rolar com timeout
 * e erro claro se o Dice+ estiver ausente. Ouvintes só existem
 * durante o pedido — nada fica rodando em segundo plano.
 */
export class ClienteDicePlus {
  private timeoutProntoMs: number;
  private timeoutRolagemMs: number;

  constructor(private transporte: TransporteDice, opcoes: OpcoesClienteDice = {}) {
    this.timeoutProntoMs = opcoes.timeoutProntoMs ?? 1500;
    this.timeoutRolagemMs = opcoes.timeoutRolagemMs ?? 10000;
  }

  /** O Dice+ está instalado/ativo nesta sala? */
  async pronto(): Promise<boolean> {
    const pedido = montarPedidoPronto();
    return new Promise<boolean>((resolver) => {
      let encerrado = false;
      const terminar = (valor: boolean) => {
        if (encerrado) return;
        encerrado = true;
        clearTimeout(temporizador);
        cancelar();
        resolver(valor);
      };
      const temporizador = setTimeout(() => terminar(false), this.timeoutProntoMs);
      const cancelar = this.transporte.ouvir(CANAL_DICE_PRONTO, (dados) => {
        // Resposta do Dice+ traz 'ready' (e ecoa o requestId quando
        // presente); o nosso próprio pedido não conta como resposta.
        if (dados === "ready") { terminar(true); return; }
        if (!dados || typeof dados !== "object") return;
        const d = dados as { requestId?: unknown; ready?: unknown; status?: unknown };
        const ehResposta = d.ready === true || d.status === "ready"
          || (d.requestId === pedido.requestId && "ready" in d);
        if (ehResposta) terminar(true);
      });
      this.transporte.enviar(CANAL_DICE_PRONTO, pedido, "ALL")
        .catch(() => terminar(false));
    });
  }

  /** Valida a notação no Dice+; lança ErroDicePlus se ausente/inválida. */
  async validar(diceNotation: string): Promise<void> {
    if (!(await this.pronto())) {
      throw new ErroDicePlus("ausente", MENSAGEM_AUSENTE);
    }
    const pedido = montarPedidoValidacao(diceNotation);
    await new Promise<void>((resolver, rejeitar) => {
      let encerrado = false;
      const terminar = (erro?: ErroDicePlus) => {
        if (encerrado) return;
        encerrado = true;
        clearTimeout(temporizador);
        cancelar();
        if (erro) rejeitar(erro); else resolver();
      };
      const temporizador = setTimeout(
        () => terminar(), this.timeoutProntoMs);
      const cancelar = this.transporte.ouvir(CANAL_DICE_VALIDAR, (dados) => {
        if (!dados || typeof dados !== "object") return;
        const d = dados as {
          requestId?: unknown; valid?: unknown; isValid?: unknown;
          error?: unknown;
        };
        if (d.requestId !== pedido.requestId) return;
        if (d.valid === false || d.isValid === false || d.error) {
          terminar(new ErroDicePlus("invalida",
            `Notação recusada pelo Dice+: ${diceNotation}`));
        } else if (d.valid === true || d.isValid === true) {
          terminar();
        }
      });
      this.transporte.enviar(CANAL_DICE_VALIDAR, pedido, "ALL")
        .catch(() => terminar());
    });
  }

  /**
   * Rola pelo Dice+ e espera o resultado em "{source}/roll-result".
   * Dice+ ausente, erro dele ou timeout viram ErroDicePlus claro —
   * nunca uma espera infinita nem resultado inventado.
   */
  async rolar(opcoes: {
    playerId: string;
    playerName: string;
    diceNotation: string;
    rollTarget?: AlvoRolagem;
    showResults?: boolean;
  }): Promise<ResultadoRolagem> {
    const notacao = opcoes.diceNotation.trim();
    if (!notacao) {
      throw new ErroDicePlus("invalida", "Escreva uma notação, ex.: 1d20+3.");
    }
    if (!(await this.pronto())) {
      throw new ErroDicePlus("ausente", MENSAGEM_AUSENTE);
    }
    const pedido = montarPedidoRolagem({ ...opcoes, diceNotation: notacao });
    return new Promise<ResultadoRolagem>((resolver, rejeitar) => {
      let encerrado = false;
      const terminar = (fn: () => void) => {
        if (encerrado) return;
        encerrado = true;
        clearTimeout(temporizador);
        cancelarResultado();
        cancelarErro();
        fn();
      };
      const temporizador = setTimeout(() => terminar(() => rejeitar(
        new ErroDicePlus("timeout",
          "O Dice+ não devolveu o resultado a tempo. Tente de novo."))),
        this.timeoutRolagemMs);
      const cancelarResultado = this.transporte.ouvir(
        CANAL_DICE_RESULTADO, (dados) => {
          const resultado = interpretarResultado(dados);
          if (resultado && resultado.rollId === pedido.rollId) {
            terminar(() => resolver(resultado));
          }
        });
      const cancelarErro = this.transporte.ouvir(CANAL_DICE_ERRO, (dados) => {
        if (!dados || typeof dados !== "object") return;
        const d = dados as { rollId?: unknown; error?: unknown; message?: unknown };
        if (d.rollId !== pedido.rollId) return;
        const detalhe = typeof d.message === "string" ? d.message
          : typeof d.error === "string" ? d.error : "erro desconhecido";
        terminar(() => rejeitar(new ErroDicePlus("erro",
          `Dice+ recusou a rolagem: ${detalhe}`)));
      });
      this.transporte.enviar(CANAL_DICE_ROLAR, pedido, "ALL")
        .catch(() => terminar(() => rejeitar(
          new ErroDicePlus("ausente", MENSAGEM_AUSENTE))));
    });
  }
}
