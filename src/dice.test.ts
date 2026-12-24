import { describe, expect, it } from "vitest";
import {
  CANAL_DICE_ERRO, CANAL_DICE_PRONTO, CANAL_DICE_RESULTADO,
  CANAL_DICE_ROLAR, CANAL_DICE_VALIDAR, ClienteDicePlus, ErroDicePlus,
  FONTE_DICE, interpretarResultado, montarPedidoRolagem,
  type TransporteDice,
} from "./dice";

/** Transporte falso: registra envios e deixa o teste responder. */
function transporteFalso() {
  const ouvintes = new Map<string, Set<(dados: unknown) => void>>();
  const envios: { canal: string; dados: unknown; destino: string }[] = [];
  const transporte: TransporteDice = {
    enviar: async (canal, dados, destino) => {
      envios.push({ canal, dados, destino });
    },
    ouvir: (canal, cb) => {
      const conjunto = ouvintes.get(canal) ?? new Set();
      conjunto.add(cb);
      ouvintes.set(canal, conjunto);
      return () => conjunto.delete(cb);
    },
  };
  const responder = (canal: string, dados: unknown) =>
    ouvintes.get(canal)?.forEach((cb) => cb(dados));
  return { transporte, envios, responder, ouvintes };
}
const tick = () => new Promise((r) => setTimeout(r, 0));

describe("Dice+: montagem das mensagens documentadas", () => {
  it("pedido de rolagem com source estável e campos do Dice+", () => {
    const pedido = montarPedidoRolagem({
      playerId: "p1", playerName: "Ana", diceNotation: " 1d20+3 ",
    });
    expect(pedido).toMatchObject({
      playerId: "p1", playerName: "Ana", rollTarget: "everyone",
      diceNotation: "1d20+3", showResults: true, source: FONTE_DICE,
    });
    expect(pedido.rollId).toBeTruthy();
    expect(typeof pedido.timestamp).toBe("number");
    expect(CANAL_DICE_RESULTADO).toBe(`${FONTE_DICE}/roll-result`);
    expect(CANAL_DICE_ERRO).toBe(`${FONTE_DICE}/roll-error`);
  });

  it("interpreta resultado e rejeita payload quebrado", () => {
    expect(interpretarResultado({
      rollId: "r1",
      result: { totalValue: 17, rollSummary: "14+3", groups: [] },
    })).toMatchObject({ rollId: "r1", total: 17, resumo: "14+3" });
    expect(interpretarResultado(null)).toBeNull();
    expect(interpretarResultado({ rollId: "r1" })).toBeNull();
    expect(interpretarResultado({
      rollId: "r1", result: { totalValue: "x" },
    })).toBeNull();
  });
});

describe("Dice+: cliente com mock (pronto/validar/rolar/timeout)", () => {
  it("rola e devolve o resultado do canal {source}/roll-result", async () => {
    const { transporte, envios, responder } = transporteFalso();
    const cliente = new ClienteDicePlus(transporte,
      { timeoutProntoMs: 50, timeoutRolagemMs: 200 });
    const promessa = cliente.rolar({
      playerId: "p1", playerName: "Ana", diceNotation: "1d20+3",
    });
    await tick();
    responder(CANAL_DICE_PRONTO, { ready: true });
    await tick();
    const envio = envios.find((e) => e.canal === CANAL_DICE_ROLAR)!;
    expect(envio.destino).toBe("ALL");
    const pedido = envio.dados as { rollId: string; source: string };
    expect(pedido.source).toBe(FONTE_DICE);
    responder(CANAL_DICE_RESULTADO, {
      rollId: pedido.rollId,
      result: { totalValue: 17, rollSummary: "14+3", groups: [] },
    });
    await expect(promessa).resolves.toMatchObject({ total: 17 });
  });

  it("Dice+ ausente: erro claro por timeout do pronto, sem travar", async () => {
    const { transporte } = transporteFalso();
    const cliente = new ClienteDicePlus(transporte, { timeoutProntoMs: 20 });
    await expect(cliente.pronto()).resolves.toBe(false);
    await expect(cliente.rolar({
      playerId: "p1", playerName: "Ana", diceNotation: "1d6",
    })).rejects.toMatchObject({ codigo: "ausente" });
    await expect(cliente.rolar({
      playerId: "p1", playerName: "Ana", diceNotation: "1d6",
    })).rejects.toBeInstanceOf(ErroDicePlus);
  });

  it("erro do Dice+ e timeout de resultado viram ErroDicePlus", async () => {
    const { transporte, envios, responder } = transporteFalso();
    const cliente = new ClienteDicePlus(transporte,
      { timeoutProntoMs: 50, timeoutRolagemMs: 30 });
    const comErro = cliente.rolar({
      playerId: "p1", playerName: "Ana", diceNotation: "1d6",
    });
    await tick();
    responder(CANAL_DICE_PRONTO, "ready");
    await tick();
    const pedido = envios.find((e) => e.canal === CANAL_DICE_ROLAR)!
      .dados as { rollId: string };
    responder(CANAL_DICE_ERRO,
      { rollId: pedido.rollId, message: "notação ruim" });
    await expect(comErro).rejects.toMatchObject({ codigo: "erro" });

    const semResposta = cliente.rolar({
      playerId: "p1", playerName: "Ana", diceNotation: "1d6",
    });
    await tick();
    responder(CANAL_DICE_PRONTO, { ready: true });
    await expect(semResposta).rejects.toMatchObject({ codigo: "timeout" });
  });

  it("validar usa o canal de validação e recusa notação inválida", async () => {
    const { transporte, envios, responder } = transporteFalso();
    const cliente = new ClienteDicePlus(transporte, { timeoutProntoMs: 50 });
    const promessa = cliente.validar("banana");
    await tick();
    responder(CANAL_DICE_PRONTO, { ready: true });
    await tick();
    const envio = envios.find((e) => e.canal === CANAL_DICE_VALIDAR)!;
    const pedido = envio.dados as { requestId: string; diceNotation: string };
    expect(pedido.diceNotation).toBe("banana");
    responder(CANAL_DICE_VALIDAR,
      { requestId: pedido.requestId, valid: false });
    await expect(promessa).rejects.toMatchObject({ codigo: "invalida" });
  });
});
