import { beforeEach, describe, expect, it } from "vitest";
import {
  contar, exporContadoresConsole, limparContadores, medir, medirAsync,
  retratoContadores, textoContadores,
} from "./contadores";

describe("contadores de depuração (varredura P11)", () => {
  beforeEach(() => limparContadores());

  it("conta chamadas e duração média/máxima", () => {
    contar("reconciliacao", 10);
    contar("reconciliacao", 30);
    contar("eventos-itens");
    const retrato = retratoContadores();
    expect(retrato).toEqual([
      { nome: "eventos-itens", n: 1, mediaMs: 0, maxMs: 0 },
      { nome: "reconciliacao", n: 2, mediaMs: 20, maxMs: 30 },
    ]);
    expect(textoContadores()).toContain("reconciliacao ×2 (20.0/30.0 ms)");
    expect(textoContadores()).toContain("eventos-itens ×1");
  });

  it("medir/medirAsync registram e devolvem o valor", async () => {
    expect(medir("sincrono", () => 42)).toBe(42);
    await expect(medirAsync("assincrono", async () => "ok")).resolves.toBe("ok");
    const nomes = retratoContadores().map((c) => c.nome);
    expect(nomes).toEqual(["assincrono", "sincrono"]);
  });

  it("erro também conta (finally) e propaga", async () => {
    expect(() => medir("falha", () => { throw new Error("x"); })).toThrow("x");
    await expect(medirAsync("falha-async", async () => {
      throw new Error("y");
    })).rejects.toThrow("y");
    expect(retratoContadores().map((c) => c.n)).toEqual([1, 1]);
  });

  it("console expõe degrausContadores()", () => {
    exporContadoresConsole();
    const fn = (globalThis as Record<string, unknown>).degrausContadores;
    expect(typeof fn).toBe("function");
    contar("desenhos-painel", 5);
    expect((fn as () => string)()).toContain("desenhos-painel ×1");
  });

  it("sem contadores, texto honesto", () => {
    expect(textoContadores()).toBe("sem contadores ainda");
  });
});
