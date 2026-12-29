import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import {
  danoComBloqueio, danoParaGrau, danoParaMaximizar,
  ehCritico, escolherFonteBloqueio,
  estadoDoCritico, grauMacro, maximizarDano,
} from "./macros";

describe("chips legados removidos por completo", () => {
  it("nenhum caminho de chip no texto sobra no código", () => {
    for (const arquivo of ["macros.ts", "painel.ts", "balao.ts",
      "fundo.ts", "estilo.css", "estilo-mesa.css"]) {
      const fonte = readFileSync(
        new URL(`./${arquivo}`, import.meta.url), "utf8");
      for (const termo of ["macro-executar", "macro-chip",
        "segmentosTalento", "macrosDoTexto", "data-macro-executar"]) {
        expect(fonte, `${arquivo}: ${termo}`).not.toContain(termo);
      }
    }
  });

  it("grau e dano ligado que dispara por grau (casas/item)", () => {
    expect(grauMacro(13, 9)).toBe("sucesso-critico");
    expect(grauMacro(5, 9)).toBe("falha-critica");
    expect(ehCritico("falha-critica")).toBe(true);
    expect(ehCritico("falha")).toBe(false);
    const ligados = [{ faces: 8, dados: 1 }];
    expect(danoParaGrau(ligados, "falha")?.faces).toBe(8);
    expect(danoParaGrau(ligados, "falha-critica")?.faces).toBe(8);
    expect(danoParaGrau(ligados, "sucesso")).toBeNull();
    expect(danoParaGrau(ligados, "sucesso-critico")).toBeNull();
    expect(danoParaMaximizar(ligados, "sucesso-critico")?.faces).toBe(8);
    expect(danoParaMaximizar([], "falha-critica")).toBeNull();
  });
  it("crítico marca vantagem no sucesso e desvantagem na falha (0.0.19)", () => {
    expect(estadoDoCritico("sucesso-critico")).toBe("vantagem");
    expect(estadoDoCritico("falha-critica")).toBe("desvantagem");
    expect(estadoDoCritico("sucesso")).toBeNull();
    expect(estadoDoCritico("falha")).toBeNull();
  });

  it("maximizar sobe o final ao máximo do dado; já máximo, nada muda", () => {
    const r = maximizarDano([{ faces: 8, valor: 3 }], false);
    expect(r.finalAntes).toBe(4);
    expect(r.final).toBe(8);
    expect(r.jaMaximo).toBe(false);
    const cheio = maximizarDano([{ faces: 8, valor: 8 }], false);
    expect(cheio.final).toBe(8);
    expect(cheio.jaMaximo).toBe(true);
    const dois = maximizarDano(
      [{ faces: 8, valor: 2 }, { faces: 8, valor: 5 }], true);
    expect(dois.finalAntes).toBe(7);
    expect(dois.final).toBe(16);
  });
});

describe("defesa de ataque: esquiva/bloqueio (Mestre)", () => {
  it("bloqueio subtrai do dano com piso, mínimo 1", () => {
    expect(danoComBloqueio([{ faces: 8, valor: 2 }], 3))
      .toEqual({ bruto: 2, danoComPiso: 4, bloqueio: 3, final: 1 });
    expect(danoComBloqueio([{ faces: 6, valor: 6 }], 10).final).toBe(1);
    expect(danoComBloqueio([{ faces: 12, valor: 1 }], 0).final).toBe(6);
  });

  it("maior dado de bloqueio e gratuito de qualquer item", () => {
    expect(escolherFonteBloqueio([
      { bloqueioFaces: 6, bloqueiosGratuitos: 0 },
      { bloqueioFaces: 0, bloqueiosGratuitos: 1 },
      { bloqueioFaces: 10, bloqueiosGratuitos: 0 },
    ])).toEqual({ bloqueioFaces: 10, bloqueiosGratuitos: 1 });
    expect(escolherFonteBloqueio([]))
      .toEqual({ bloqueioFaces: 0, bloqueiosGratuitos: 0 });
  });
});
