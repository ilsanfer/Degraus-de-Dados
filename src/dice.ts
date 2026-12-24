/**
 * Integração com o Dice+ (plugin suporte de rolagem) pela API
 * oficial de broadcast dele — sem chave, sem aba nova, sem UI
 * própria: é suporte interno. Macros futuras de rolagem usam
 * este módulo; por ora a única rolagem da ficha é a dos
 * atributos (conjunto perguntado, padrão 2d8, + valor do
 * atributo), montada por montarNotacaoAtributo.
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

/** Source do nosso plugin nos pedidos ao Dice+: o identificador
 *  único da extensão, como a documentação do Dice+ exige ("Must be
 *  your extension's unique identifier") — é ele que define os canais
 *  {source}/roll-result e {source}/roll-error. Na v0.10.0 o source
 *  era um apelido ("degraus-de-dados") e o resultado nunca chegava
 *  à ficha (timeout nas duas rolagens do teste, com o Dice+ rolando
 *  normalmente no painel dele). */
export const FONTE_DICE = "com.degraus-de-dados.recursos";
/** Canal antigo (apelido da v0.10.0): ouvido também, por segurança,
 *  caso alguma versão do Dice+ responda nele. */
export const CANAL_DICE_RESULTADO_ANTIGO = "degraus-de-dados/roll-result";
export const CANAL_DICE_ERRO_ANTIGO = "degraus-de-dados/roll-error";
export const CANAL_DICE_PRONTO = "dice-plus/isReady";
export const CANAL_DICE_VALIDAR = "dice-plus/validate-notation";
export const CANAL_DICE_ROLAR = "dice-plus/roll-request";
export const CANAL_DICE_RESULTADO = `${FONTE_DICE}/roll-result`;
export const CANAL_DICE_ERRO = `${FONTE_DICE}/roll-error`;
export const MANIFEST_DICE_PLUS =
  "https://dice-plus.missinglinkdev.com/manifest.json";

export type AlvoRolagem = "everyone" | "self" | "dm" | "gm_only";

/** Conjunto de dados padrão da rolagem de atributo (o Mestre
 *  troca na pergunta colada ao atributo, ex.: d8+d10, 1d12). */
export const CONJUNTO_PADRAO = "2d8";

/** Notação da rolagem de atributo: conjunto + valor do atributo
 *  (2d8+1 para FOR +1; atributo 0 sem modificador; negativo
 *  subtrai). Conjunto vazio -> null (não rola). */
export function montarNotacaoAtributo(
  conjunto: string, valorAtributo: number,
): string | null {
  const base = conjunto.replace(/\s+/g, "");
  if (!base) return null;
  if (valorAtributo > 0) return `${base}+${valorAtributo}`;
  if (valorAtributo < 0) return `${base}-${Math.abs(valorAtributo)}`;
  return base;
}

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
  // Campo documentado é "notation" (a v0.10.0 mandava diceNotation).
  return { requestId, notation: diceNotation, timestamp: Date.now() };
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

/** Interpreta o payload de "{source}/roll-result"; null se não bate.
 *  Forma documentada: {rollId, result:{totalValue, rollSummary,
 *  groups}}. Tolerante a variações reais: rollId só dentro de
 *  result, total em total/totalValue, resumo em rollSummary/summary
 *  — resultado válido não pode virar timeout por formato. */
export function interpretarResultado(dados: unknown): ResultadoRolagem | null {
  if (!dados || typeof dados !== "object") return null;
  const d = dados as { rollId?: unknown; result?: unknown;
    totalValue?: unknown; total?: unknown };
  const r = (d.result && typeof d.result === "object" ? d.result : d) as {
    rollId?: unknown; totalValue?: unknown; total?: unknown;
    rollSummary?: unknown; summary?: unknown; groups?: unknown;
  };
  const rollId = typeof d.rollId === "string" ? d.rollId
    : typeof r.rollId === "string" ? r.rollId : null;
  if (!rollId) return null;
  const bruto = r.totalValue ?? r.total ?? d.totalValue ?? d.total;
  const total = Number(bruto);
  if (bruto === undefined || bruto === null || !Number.isFinite(total)) {
    return null;
  }
  const resumo = typeof r.rollSummary === "string" ? r.rollSummary
    : typeof r.summary === "string" ? r.summary : "";
  return { rollId, total, resumo, grupos: r.groups ?? null };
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
 *
 * Velocidade (v0.11.2): a checagem "pronto?" era a espera mais
 * cara entre confirmar e o dado aparecer (ida-e-volta completa
 * pelo host, teto de 1,5 s, a cada rolagem). Agora ela é
 * pré-aquecida ao abrir a pergunta do conjunto e o sucesso fica
 * cacheado na sessão do cliente: confirmar não espera de novo.
 * Erro/timeout de rolagem invalida o cache, então Dice+ que sai
 * da sala volta a gerar a mensagem clara de ausente na próxima
 * tentativa. Resposta negativa nunca é cacheada.
 */
export class ClienteDicePlus {
  private timeoutProntoMs: number;
  private timeoutRolagemMs: number;
  /** Sucesso do "pronto?" já confirmado nesta sessão. */
  private prontoConfirmado = false;
  /** Checagem em andamento, compartilhada (pré-aquecimento e
   *  confirmação esperam a MESMA ida-e-volta, nunca duas). */
  private prontoPendente: Promise<boolean> | null = null;

  constructor(private transporte: TransporteDice, opcoes: OpcoesClienteDice = {}) {
    this.timeoutProntoMs = opcoes.timeoutProntoMs ?? 1500;
    // Generoso de propósito: a física 3D precisa assentar e o
    // resultado só vem depois; 10 s (v0.10.0) estourava com a
    // rolagem já visível no painel do Dice+.
    this.timeoutRolagemMs = opcoes.timeoutRolagemMs ?? 60000;
  }

  /** Dispara a checagem "pronto?" sem esperar (ao abrir a pergunta
   *  do conjunto): quando o usuário confirma, ela já resolveu. */
  preAquecer(): void {
    void this.pronto().catch(() => undefined);
  }

  /** Erro/timeout: o Dice+ pode ter saído da sala — a próxima
   *  rolagem checa de novo em vez de confiar no cache. */
  private esquecerPronto(): void {
    this.prontoConfirmado = false;
    this.prontoPendente = null;
  }

  /** O Dice+ está instalado/ativo nesta sala? Cacheado após o
   *  primeiro sucesso; checagens simultâneas compartilham a espera. */
  pronto(): Promise<boolean> {
    if (this.prontoConfirmado) return Promise.resolve(true);
    if (this.prontoPendente) return this.prontoPendente;
    const checagem = this.checarPronto().then((ok) => {
      if (ok) this.prontoConfirmado = true;
      if (this.prontoPendente === checagem) this.prontoPendente = null;
      return ok;
    }, () => {
      if (this.prontoPendente === checagem) this.prontoPendente = null;
      return false;
    });
    this.prontoPendente = checagem;
    return checagem;
  }

  private async checarPronto(): Promise<boolean> {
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
          const detalhe = d.error && typeof d.error === "object"
            && typeof (d.error as { message?: unknown }).message === "string"
            ? `: ${(d.error as { message: string }).message}` : "";
          terminar(new ErroDicePlus("invalida",
            `Notação recusada pelo Dice+: ${diceNotation}${detalhe}`));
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
    const pedido = montarPedidoRolagem({ ...opcoes, diceNotation: notacao });
    return new Promise<ResultadoRolagem>((resolver, rejeitar) => {
      let encerrado = false;
      const cancelamentos: (() => void)[] = [];
      const terminar = (fn: () => void) => {
        if (encerrado) return;
        encerrado = true;
        clearTimeout(temporizador);
        for (const cancelar of cancelamentos) cancelar();
        fn();
      };
      // Erro/timeout invalida o cache do "pronto?" (v0.11.2): se o
      // Dice+ saiu da sala, a próxima rolagem checa de novo e a
      // mensagem de ausente continua clara, sem confiar no cache.
      const terminarComErro = (erro: ErroDicePlus) => {
        this.esquecerPronto();
        terminar(() => rejeitar(erro));
      };
      const temporizador = setTimeout(() => terminarComErro(
        new ErroDicePlus("timeout",
          "O Dice+ não devolveu o resultado a tempo. Tente de novo.")),
        this.timeoutRolagemMs);
      // Ouvintes registrados ANTES de qualquer envio (pronto e
      // pedido): resultado rápido nunca cai em janela sem ouvinte.
      // Canal documentado {source}/roll-result + o apelido antigo.
      const aoResultado = (dados: unknown) => {
        const resultado = interpretarResultado(dados);
        if (resultado && resultado.rollId === pedido.rollId) {
          terminar(() => resolver(resultado));
        }
      };
      const aoErro = (dados: unknown) => {
        if (!dados || typeof dados !== "object") return;
        const d = dados as { rollId?: unknown; error?: unknown;
          message?: unknown; warning?: unknown };
        if (d.rollId !== pedido.rollId) return;
        // warning: o Dice+ ignorou algo opcional (ex.: visual do
        // dado) mas a rolagem segue — não é erro da rolagem.
        if (d.warning === true) return;
        const detalhe = typeof d.message === "string" ? d.message
          : typeof d.error === "string" ? d.error
          : d.error && typeof d.error === "object"
            && typeof (d.error as { message?: unknown }).message === "string"
            ? (d.error as { message: string }).message
            : "erro desconhecido";
        terminarComErro(new ErroDicePlus("erro",
          `Dice+ recusou a rolagem: ${detalhe}`));
      };
      cancelamentos.push(
        this.transporte.ouvir(CANAL_DICE_RESULTADO, aoResultado),
        this.transporte.ouvir(CANAL_DICE_RESULTADO_ANTIGO, aoResultado),
        this.transporte.ouvir(CANAL_DICE_ERRO, aoErro),
        this.transporte.ouvir(CANAL_DICE_ERRO_ANTIGO, aoErro),
      );
      void (async () => {
        if (!(await this.pronto())) {
          terminarComErro(new ErroDicePlus("ausente", MENSAGEM_AUSENTE));
          return;
        }
        if (encerrado) return;
        await this.transporte.enviar(CANAL_DICE_ROLAR, pedido, "ALL")
          .catch(() => terminarComErro(
            new ErroDicePlus("ausente", MENSAGEM_AUSENTE)));
      })();
    });
  }
}
