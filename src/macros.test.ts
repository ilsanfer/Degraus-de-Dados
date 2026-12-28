import { describe, expect, it } from "vitest";
import {
  danoComBloqueio, danoParaGrau, danoParaMaximizar,
  danosLigadosAoTeste, ehCritico, escolherFonteBloqueio,
  macroValido,
  estadoDoCritico, grauMacro, macrosDoTexto, maximizarDano,
  rotuloMacro, segmentosTalento, textoMacro,
} from "./macros";

describe("macros no texto do talento (0.0.18)", () => {
  it("reconhece chips no corpo do texto, na ordem", () => {
    const texto = "Ao acertar, gaste [1 PM] e faça [Teste FOR] "
      + "para causar [Dano d8 se falhar] extra.";
    const segmentos = segmentosTalento(texto);
    expect(segmentos.filter((s) => s.tipo === "macro")).toHaveLength(3);
    expect(macrosDoTexto(texto)).toEqual([
      { tipo: "pm", quantidade: 1 },
      { tipo: "teste", atributo: "FOR" },
      { tipo: "dano", faces: 8, dados: 1, area: false, ligacao: "falha" },
    ]);
  });

  it("dano em área, quantidade e falha crítica", () => {
    expect(macrosDoTexto("[Dano 2d6 área se falha crítica]")).toEqual([
      { tipo: "dano", faces: 6, dados: 2, area: true, ligacao: "falha-critica" },
    ]);
    expect(macrosDoTexto("[Comum d12] [3 PM]")).toEqual([
      { tipo: "comum", faces: 12, dados: 1 },
      { tipo: "pm", quantidade: 3 },
    ]);
  });

  it("texto sem marcador não vira macro; dado fora do degrau é ignorado", () => {
    expect(macrosDoTexto("só texto [Dano d20] e [Teste XYZ]")).toEqual([]);
  });

  it("marcador inserido pelo + Macro volta como o mesmo macro", () => {
    for (const macro of [
      { tipo: "pm", quantidade: 2 } as const,
      { tipo: "teste", atributo: "DES" } as const,
      { tipo: "dano", faces: 10, dados: 1, area: true, ligacao: "falha" } as const,
      { tipo: "comum", faces: 4, dados: 3 } as const,
    ]) {
      expect(macrosDoTexto(textoMacro(macro))).toEqual([
        macro.tipo === "dano" ? macro
          : macro.tipo === "comum" ? macro : macro,
      ]);
    }
    expect(rotuloMacro({ tipo: "teste", atributo: "FOR" }))
      .toBe("🎯 Teste FOR");
  });

  it("dano ligado pertence ao teste anterior, até o próximo teste", () => {
    const macros = macrosDoTexto(
      "[Dano d4 se falhar] [Teste FOR] [Dano d8 se falhar] "
      + "[Dano d8 se falha crítica] [Teste DES] [Dano d6 se falhar]");
    expect(danosLigadosAoTeste(macros, 1).map((d) => d.faces))
      .toEqual([8, 8]);
    expect(danosLigadosAoTeste(macros, 4).map((d) => d.faces))
      .toEqual([6]);
  });

  it("grau e dano que dispara por grau", () => {
    expect(grauMacro(13, 9)).toBe("sucesso-critico");
    expect(grauMacro(5, 9)).toBe("falha-critica");
    expect(ehCritico("falha-critica")).toBe(true);
    expect(ehCritico("falha")).toBe(false);
    const ligados = macrosDoTexto(
      "[Teste FOR] [Dano d8 se falhar] [Dano 2d8 se falha crítica]")
      .slice(1);
    expect(danoParaGrau(ligados, "falha")?.dados).toBe(1);
    expect(danoParaGrau(ligados, "falha-critica")?.dados).toBe(2);
    expect(danoParaGrau(ligados, "sucesso")).toBeNull();
    expect(danoParaGrau(ligados, "sucesso-critico")).toBeNull();
    // Maximizar no sucesso crítico usa o dano ligado que houver.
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
    expect(r.finalAntes).toBe(4); // piso d8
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

describe("v0.13.1: macro validado na origem (P2 33)", () => {
  it("recusa PM NaN/0/100, atributo e faces inválidos", () => {
    expect(macroValido({ tipo: "pm", quantidade: NaN })).toBeNull();
    expect(macroValido({ tipo: "pm", quantidade: 0 })).toBeNull();
    expect(macroValido({ tipo: "pm", quantidade: 100 })).toBeNull();
    expect(macroValido({ tipo: "teste", atributo: "XXX" })).toBeNull();
    expect(macroValido({ tipo: "dano", faces: 20, dados: 1 })).toBeNull();
    expect(macroValido({ tipo: "dano", faces: 8, dados: 13 })).toBeNull();
    expect(macroValido({ tipo: "dano", faces: 8, dados: 0 })).toBeNull();
    expect(macroValido(null)).toBeNull();
  });
  it("aceita válidos e limpa ligação desconhecida", () => {
    expect(macroValido({ tipo: "pm", quantidade: 2 }))
      .toEqual({ tipo: "pm", quantidade: 2 });
    expect(macroValido({ tipo: "teste", atributo: "DES" }))
      .toEqual({ tipo: "teste", atributo: "DES" });
    expect(macroValido({ tipo: "dano", faces: 8, dados: 2,
      ligacao: "qualquer" })?.ligacao).toBeUndefined();
  });
});

describe("defesa de ataque: esquiva/bloqueio (Mestre)", () => {
  it("bloqueio subtrai do dano com piso, mínimo 1", () => {
    // d8 rolou 2 -> piso 4; bloqueio 3 -> sofre 1.
    expect(danoComBloqueio([{ faces: 8, valor: 2 }], 3))
      .toEqual({ bruto: 2, danoComPiso: 4, bloqueio: 3, final: 1 });
    // Bloqueio maior que o dano: nunca zera.
    expect(danoComBloqueio([{ faces: 6, valor: 6 }], 10).final).toBe(1);
    // Sem bloqueio efetivo, piso vale inteiro.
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
