import { describe, expect, it } from "vitest";
import { PADRAO, ajustar, aplicarEntrada, clicarPip, normalizar, podeEditar } from "./recursos";

describe("cálculo ao digitar no número", () => {
  it("padrão é 15 PV, 8 PM, 2 PA, 1 PAr", () => {
    expect(PADRAO).toMatchObject({ pv: 15, pvMax: 15, pm: 8, pmMax: 8, pa: 2, par: 1 });
  });
  it("-3 tira 3 do PV", () => expect(aplicarEntrada(PADRAO, "pv", "-3")?.pv).toBe(12));
  it("+2 soma sem passar do máximo", () => {
    expect(aplicarEntrada({ ...PADRAO, pv: 14 }, "pv", "+2")?.pv).toBe(15);
  });
  it("número puro define o valor", () => expect(aplicarEntrada(PADRAO, "pm", "3")?.pm).toBe(3));
  it("fração define atual e máximo", () => {
    const r = aplicarEntrada(PADRAO, "pv", "10/20");
    expect(r).toMatchObject({ pv: 10, pvMax: 20 });
  });
  it("não desce abaixo de zero", () => expect(aplicarEntrada(PADRAO, "pv", "-99")?.pv).toBe(0));
  it("entrada inválida não muda nada", () => {
    expect(aplicarEntrada(PADRAO, "pv", "abc")).toBeNull();
    expect(aplicarEntrada(PADRAO, "pv", "")).toBeNull();
  });
  it("stepper ajusta de 1 em 1", () => {
    expect(ajustar(PADRAO, "pa", -1).pa).toBe(1);
    expect(ajustar(PADRAO, "par", -1).par).toBe(0);
  });
  it("pip aceso apaga, pip apagado acende até ele", () => {
    expect(clicarPip(PADRAO, "pa", 1).pa).toBe(1);
    expect(clicarPip({ ...PADRAO, pa: 0 }, "pa", 1).pa).toBe(2);
  });
  it("normaliza valores quebrados", () => {
    expect(normalizar({ pv: 99, pvMax: 10 }).pv).toBe(10);
    expect(normalizar(undefined)).toEqual(PADRAO);
  });
});

describe("permissão de edição", () => {
  const mestre = { id: "gm", papel: "GM" as const };
  const ana = { id: "ana", papel: "PLAYER" as const };
  const beto = { id: "beto", papel: "PLAYER" as const };
  it("mestre edita todos, mesmo sem dono definido", () => {
    expect(podeEditar(PADRAO, mestre)).toBe(true);
    expect(podeEditar({ ...PADRAO, donoId: "ana" }, mestre)).toBe(true);
  });
  it("sem dono definido, jogador não edita (padrão mestre)", () => {
    expect(podeEditar(PADRAO, ana)).toBe(false);
  });
  it("dono edita o próprio, outro jogador não", () => {
    const r = { ...PADRAO, donoId: "ana" };
    expect(podeEditar(r, ana)).toBe(true);
    expect(podeEditar(r, beto)).toBe(false);
  });
});

import { caixaTextoCentrado } from "./recursos";
describe("caixaTextoCentrado", () => {
  it("recua metade da caixa para centrar o texto no token", () => {
    expect(caixaTextoCentrado(100, 100, 150, 150)).toEqual({ x: 25, y: 25 });
    expect(caixaTextoCentrado(100, 50, 120, 40)).toEqual({ x: 40, y: 30 });
  });
});


import { AFASTAMENTO_PM_TELA, ancoraPmNaTela, ancorasEditor } from "./recursos";
describe("ancorasEditor (três barrinhas)", () => {
  const limites = { min: { x: 100, y: 100 }, max: { x: 300, y: 300 } }; // centro 200,200
  it("PV/PM exatamente sobre os arcos no limite do token", () => {
    const a = ancorasEditor(limites); // raio = 100 + 16
    expect(a.pv).toEqual({ x: 200, y: 200 - 130 });
    expect(a.pm).toEqual({ x: 200, y: 200 + 130 });
  });
  it("pips exatamente sobre a coluna de pips desenhada", () => {
    const a = ancorasEditor(limites);
    expect(a.acoes).toEqual({ x: 200 + 116 + 24, y: 200 });
  });
  it("PM sobe em pixels de tela para ficar acima da toolbar nativa", () => {
    const pmTela = ancoraPmNaTela({ x: 480, y: 360 });
    expect(AFASTAMENTO_PM_TELA).toBeLessThan(0);
    expect(AFASTAMENTO_PM_TELA).toBeGreaterThanOrEqual(-36);
    expect(pmTela).toEqual({ x: 480, y: 360 + AFASTAMENTO_PM_TELA });
  });
});
