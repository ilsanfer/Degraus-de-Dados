import { describe, expect, it } from "vitest";
import {
  CANAL_DICE_ERRO, CANAL_DICE_PRONTO, CANAL_DICE_RESULTADO,
  CANAL_DICE_RESULTADO_ANTIGO, CANAL_DICE_ROLAR, CANAL_DICE_VALIDAR,
  CONJUNTO_PADRAO, ClienteDicePlus, ErroDicePlus, FONTE_DICE,
  interpretarResultado, montarNotacaoAtributo, montarPedidoRolagem,
  montarPedidoValidacao, type TransporteDice,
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

describe("Dice+: rolagem de atributo (conjunto + valor)", () => {
  it("conjunto padrão é 2d8", () => {
    expect(CONJUNTO_PADRAO).toBe("2d8");
    expect(montarNotacaoAtributo(CONJUNTO_PADRAO, 1)).toBe("2d8+1");
  });
  it("soma o atributo, zero sem modificador, negativo subtrai", () => {
    expect(montarNotacaoAtributo("2d8", 0)).toBe("2d8");
    expect(montarNotacaoAtributo("2d8", -1)).toBe("2d8-1");
    expect(montarNotacaoAtributo("d8+d10", 2)).toBe("d8+d10+2");
    expect(montarNotacaoAtributo("1d12", 4)).toBe("1d12+4");
  });
  it("conjunto editado com espaços é limpo; vazio não rola", () => {
    expect(montarNotacaoAtributo(" d8 + d10 ", 1)).toBe("d8+d10+1");
    expect(montarNotacaoAtributo("", 1)).toBeNull();
    expect(montarNotacaoAtributo("   ", 0)).toBeNull();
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
    const pedido = envio.dados as { requestId: string; notation: string };
    // Campo documentado do Dice+ é "notation".
    expect(pedido.notation).toBe("banana");
    responder(CANAL_DICE_VALIDAR,
      { requestId: pedido.requestId, valid: false });
    await expect(promessa).rejects.toMatchObject({ codigo: "invalida" });
  });
});

describe("Dice+ v0.10.1: timeout do teste visual corrigido", () => {
  it("source é o identificador único da extensão", () => {
    expect(FONTE_DICE).toBe("com.degraus-de-dados.recursos");
    expect(CANAL_DICE_RESULTADO)
      .toBe("com.degraus-de-dados.recursos/roll-result");
    expect(montarPedidoValidacao("1d6")).toMatchObject({ notation: "1d6" });
  });

  it("ouvinte registrado antes do pedido; canal antigo também vale", async () => {
    const { transporte, envios, responder, ouvintes } = transporteFalso();
    const cliente = new ClienteDicePlus(transporte,
      { timeoutProntoMs: 50, timeoutRolagemMs: 500 });
    const promessa = cliente.rolar({
      playerId: "p1", playerName: "Ana", diceNotation: "1d6",
    });
    // Antes de qualquer resposta/envio de rolagem, já há ouvinte.
    expect(ouvintes.get(CANAL_DICE_RESULTADO)?.size).toBe(1);
    expect(ouvintes.get(CANAL_DICE_RESULTADO_ANTIGO)?.size).toBe(1);
    await tick();
    responder(CANAL_DICE_PRONTO, { ready: true });
    await tick();
    const pedido = envios.find((e) => e.canal === CANAL_DICE_ROLAR)!
      .dados as { rollId: string; source: string };
    expect(pedido.source).toBe(FONTE_DICE);
    responder(CANAL_DICE_RESULTADO_ANTIGO, {
      rollId: pedido.rollId,
      result: { totalValue: 4, rollSummary: "1d6 = 4", groups: [] },
    });
    await expect(promessa).resolves.toMatchObject({ total: 4 });
  });

  it("warning no canal de erro não mata a rolagem", async () => {
    const { transporte, envios, responder } = transporteFalso();
    const cliente = new ClienteDicePlus(transporte,
      { timeoutProntoMs: 50, timeoutRolagemMs: 500 });
    const promessa = cliente.rolar({
      playerId: "p1", playerName: "Ana", diceNotation: "1d6",
    });
    await tick();
    responder(CANAL_DICE_PRONTO, { ready: true });
    await tick();
    const pedido = envios.find((e) => e.canal === CANAL_DICE_ROLAR)!
      .dados as { rollId: string };
    responder(CANAL_DICE_ERRO,
      { rollId: pedido.rollId, warning: true, error: "visual ignorado" });
    responder(CANAL_DICE_RESULTADO, {
      rollId: pedido.rollId,
      result: { totalValue: 1, rollSummary: "1d6 = 1", groups: [] },
    });
    await expect(promessa).resolves.toMatchObject({ total: 1 });
  });

  it("interpreta variações de formato sem virar timeout", () => {
    expect(interpretarResultado({
      result: { rollId: "r2", totalValue: 9, rollSummary: "x" },
    })).toMatchObject({ rollId: "r2", total: 9 });
    expect(interpretarResultado({
      rollId: "r3", result: { total: 7, summary: "y" },
    })).toMatchObject({ rollId: "r3", total: 7, resumo: "y" });
    expect(interpretarResultado({ rollId: "r4", totalValue: 5 }))
      .toMatchObject({ rollId: "r4", total: 5 });
    expect(interpretarResultado({ rollId: "r5", result: {} })).toBeNull();
  });
});

describe("Dice+ v0.11.2: pronto pré-aquecido e cacheado", () => {
  const prontos = (envios: { canal: string }[]) =>
    envios.filter((e) => e.canal === CANAL_DICE_PRONTO).length;
  const rolagens = (envios: { canal: string; dados: unknown }[]) =>
    envios.filter((e) => e.canal === CANAL_DICE_ROLAR);

  it("pré-aquecer + confirmar compartilham uma checagem; sucesso fica cacheado", async () => {
    const { transporte, envios, responder } = transporteFalso();
    const cliente = new ClienteDicePlus(transporte,
      { timeoutProntoMs: 50, timeoutRolagemMs: 200 });
    cliente.preAquecer();
    cliente.preAquecer();
    const primeira = cliente.rolar({
      playerId: "p1", playerName: "Ana", diceNotation: "2d8+1",
    });
    await tick();
    // Uma única ida-e-volta de "pronto?" para tudo.
    expect(prontos(envios)).toBe(1);
    responder(CANAL_DICE_PRONTO, { ready: true });
    await tick();
    const pedido1 = rolagens(envios)[0].dados as { rollId: string };
    responder(CANAL_DICE_RESULTADO, {
      rollId: pedido1.rollId, result: { totalValue: 12 },
    });
    await expect(primeira).resolves.toMatchObject({ total: 12 });

    // Segunda rolagem: pedido sai direto, sem nova checagem.
    const segunda = cliente.rolar({
      playerId: "p1", playerName: "Ana", diceNotation: "2d8",
    });
    await tick();
    expect(prontos(envios)).toBe(1);
    expect(rolagens(envios)).toHaveLength(2);
    const pedido2 = rolagens(envios)[1].dados as { rollId: string };
    responder(CANAL_DICE_RESULTADO, {
      rollId: pedido2.rollId, result: { totalValue: 7 },
    });
    await expect(segunda).resolves.toMatchObject({ total: 7 });
    await expect(cliente.pronto()).resolves.toBe(true);
    expect(prontos(envios)).toBe(1);
  });

  it("erro de rolagem invalida o cache; próxima checa de novo", async () => {
    const { transporte, envios, responder } = transporteFalso();
    const cliente = new ClienteDicePlus(transporte,
      { timeoutProntoMs: 50, timeoutRolagemMs: 200 });
    const ok = cliente.rolar({
      playerId: "p1", playerName: "Ana", diceNotation: "1d6",
    });
    await tick();
    responder(CANAL_DICE_PRONTO, { ready: true });
    await tick();
    responder(CANAL_DICE_RESULTADO, {
      rollId: (rolagens(envios)[0].dados as { rollId: string }).rollId,
      result: { totalValue: 3 },
    });
    await expect(ok).resolves.toMatchObject({ total: 3 });

    const comErro = cliente.rolar({
      playerId: "p1", playerName: "Ana", diceNotation: "1d6",
    });
    await tick();
    expect(prontos(envios)).toBe(1); // cache ainda valia
    responder(CANAL_DICE_ERRO, {
      rollId: (rolagens(envios)[1].dados as { rollId: string }).rollId,
      message: "saiu da sala",
    });
    await expect(comErro).rejects.toMatchObject({ codigo: "erro" });

    // Cache invalidado: a próxima rolagem pergunta "pronto?" de novo
    // (e sem resposta, a mensagem de ausente continua clara).
    const depois = cliente.rolar({
      playerId: "p1", playerName: "Ana", diceNotation: "1d6",
    });
    await tick();
    expect(prontos(envios)).toBe(2);
    await expect(depois).rejects.toMatchObject({ codigo: "ausente" });
  });

  it("timeout de resultado também invalida; negativo nunca é cacheado", async () => {
    const { transporte, envios, responder } = transporteFalso();
    const cliente = new ClienteDicePlus(transporte,
      { timeoutProntoMs: 20, timeoutRolagemMs: 30 });
    // Negativo não cacheia: cada pronto() tenta de novo.
    await expect(cliente.pronto()).resolves.toBe(false);
    await expect(cliente.pronto()).resolves.toBe(false);
    expect(prontos(envios)).toBe(2);

    const semResultado = cliente.rolar({
      playerId: "p1", playerName: "Ana", diceNotation: "1d6",
    });
    await tick();
    responder(CANAL_DICE_PRONTO, { ready: true });
    await expect(semResultado).rejects.toMatchObject({ codigo: "timeout" });

    const depois = cliente.rolar({
      playerId: "p1", playerName: "Ana", diceNotation: "1d6",
    });
    await tick();
    expect(prontos(envios)).toBe(4); // checou de novo após o timeout
    responder(CANAL_DICE_PRONTO, { ready: true });
    await tick();
    responder(CANAL_DICE_RESULTADO, {
      rollId: (rolagens(envios).at(-1)!.dados as { rollId: string }).rollId,
      result: { totalValue: 5 },
    });
    await expect(depois).resolves.toMatchObject({ total: 5 });
  });
});
