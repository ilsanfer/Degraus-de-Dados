import { describe, expect, it } from "vitest";
import {
  opacidadePulsoSuave, planejarReconciliacaoLocal,
  podeApagarIndicadorAntigo, podeVerIndicadores,
  type ItemIndicadorLocal,
} from "./local";

const item = (
  id: string, tokenId: string, papel: string, assinatura = "s1",
  type = "CURVE",
): ItemIndicadorLocal => ({ id, type, marca: { tokenId, papel, assinatura } });

describe("visibilidade dos indicadores locais por papel", () => {
  it("mestre vê tudo: aliado, ameaça e oculto", () => {
    expect(podeVerIndicadores({ papel: "GM", tokenVisivel: true })).toBe(true);
    expect(podeVerIndicadores({
      papel: "GM", tokenVisivel: true, tipoFicha: "ameaca", grupo: "ameacas",
    })).toBe(true);
    expect(podeVerIndicadores({ papel: "GM", tokenVisivel: false })).toBe(true);
  });

  it("jogador vê aliado visível", () => {
    expect(podeVerIndicadores({
      papel: "PLAYER", tokenVisivel: true, tipoFicha: "jogador",
      grupo: "aliados",
    })).toBe(true);
    expect(podeVerIndicadores({ papel: "PLAYER", tokenVisivel: true })).toBe(true);
  });

  it("jogador NÃO vê ameaça, grupo Ameaças nem token oculto", () => {
    expect(podeVerIndicadores({
      papel: "PLAYER", tokenVisivel: true, tipoFicha: "ameaca",
    })).toBe(false);
    expect(podeVerIndicadores({
      papel: "PLAYER", tokenVisivel: true, grupo: "ameacas",
    })).toBe(false);
    expect(podeVerIndicadores({
      papel: "PLAYER", tokenVisivel: false, tipoFicha: "jogador",
      grupo: "aliados",
    })).toBe(false);
  });
});

describe("plano de reconciliação local", () => {
  it("cria o que falta e mantém o igual sem escrever", () => {
    const plano = planejarReconciliacaoLocal(
      [item("n1", "t1", "pv-arco"), item("n2", "t1", "pm-arco")],
      [item("e1", "t1", "pv-arco")],
    );
    expect(plano.adicionar.map((i) => i.id)).toEqual(["n2"]);
    expect(plano.apagar).toEqual([]);
    expect(plano.atualizar.size).toBe(0);
    expect(plano.mantidos.get("t1:pv-arco#0")?.id).toBe("e1");
  });

  it("assinatura mudou: atualiza no lugar, mesmo id local", () => {
    const plano = planejarReconciliacaoLocal(
      [item("n1", "t1", "pv-arco", "pv12/15")],
      [item("e1", "t1", "pv-arco", "pv15/15")],
    );
    expect([...plano.atualizar.keys()]).toEqual(["e1"]);
    expect(plano.adicionar).toEqual([]);
    expect(plano.apagar).toEqual([]);
  });

  it("token apagado: indicadores locais órfãos são apagados", () => {
    const plano = planejarReconciliacaoLocal(
      [item("n1", "t2", "pv-arco")],
      [item("e1", "t1", "pv-arco"), item("e2", "t1", "iniciativa-luz"),
       item("e3", "t2", "pv-arco")],
    );
    expect(plano.apagar.sort()).toEqual(["e1", "e2"]);
    expect(plano.adicionar).toEqual([]);
  });

  it("token duplicado: cópia ganha os próprios, original mantém", () => {
    const plano = planejarReconciliacaoLocal(
      [item("n1", "t1", "pv-arco"), item("n2", "t1-copia", "pv-arco")],
      [item("e1", "t1", "pv-arco")],
    );
    expect(plano.adicionar.map((i) => i.marca.tokenId)).toEqual(["t1-copia"]);
    expect(plano.apagar).toEqual([]);
  });

  it("papéis repetidos (PA) casam pela ordem, sem duplicar", () => {
    const plano = planejarReconciliacaoLocal(
      [item("n1", "t1", "pa-arco", "a"), item("n2", "t1", "pa-arco", "b")],
      [item("e1", "t1", "pa-arco", "a"), item("e2", "t1", "pa-arco", "b"),
       item("e3", "t1", "pa-arco", "b")],
    );
    expect(plano.apagar).toEqual(["e3"]);
    expect(plano.adicionar).toEqual([]);
    expect(plano.atualizar.size).toBe(0);
  });

  it("marca obsoleta e tipo trocado: apaga e recria", () => {
    const plano = planejarReconciliacaoLocal(
      [item("n1", "t1", "morte-filtro", "s1", "SHAPE")],
      [item("e1", "t1", "morte-caveira"), item("e2", "t1", "morte-filtro")],
    );
    expect(plano.apagar.sort()).toEqual(["e1", "e2"]);
    expect(plano.adicionar.map((i) => i.id)).toEqual(["n1"]);
  });

  it("recarregar (nenhum local): tudo é criado de novo", () => {
    const desejados = [item("n1", "t1", "pv-arco"), item("n2", "t1", "pm-arco")];
    const plano = planejarReconciliacaoLocal(desejados, []);
    expect(plano.adicionar).toHaveLength(2);
    expect(plano.apagar).toEqual([]);
  });
});

describe("pulso suave local", () => {
  it("fase 0 = forte, 0.5 = fraca, meio do caminho interpola", () => {
    expect(opacidadePulsoSuave(0.42, 0.23, 0)).toBeCloseTo(0.42);
    expect(opacidadePulsoSuave(0.42, 0.23, 0.5)).toBeCloseTo(0.23);
    expect(opacidadePulsoSuave(0.42, 0.23, 0.25)).toBeCloseTo(0.325);
    expect(opacidadePulsoSuave(0.42, 0.23, 1)).toBeCloseTo(0.42);
  });

  it("varredura de fase 0..1: sempre em [fraca, forte], mínimo em 0.5", () => {
    // v0.12.2: trava o pulso inteiro, não só pontos — nenhum
    // quadro pode sair da faixa nem o vale fugir de 0.5.
    for (const [forte, fraca] of [[0.38, 0.38 * 0.78], [0.16, 0.16 * 0.78]]) {
      let minimo = Infinity;
      let faseMinimo = -1;
      for (let i = 0; i <= 100; i++) {
        const fase = i / 100;
        const o = opacidadePulsoSuave(forte, fraca, fase);
        expect(o).toBeGreaterThanOrEqual(fraca - 1e-9);
        expect(o).toBeLessThanOrEqual(forte + 1e-9);
        if (o < minimo) { minimo = o; faseMinimo = fase; }
      }
      expect(faseMinimo).toBe(0.5);
      expect(minimo).toBeCloseTo(fraca);
    }
  });
});

describe("migração: apagar indicador sincronizado antigo", () => {
  it("mestre sempre; jogador só com permissão de apagar anexo", () => {
    expect(podeApagarIndicadorAntigo("GM", false)).toBe(true);
    expect(podeApagarIndicadorAntigo("GM", true)).toBe(true);
    expect(podeApagarIndicadorAntigo("PLAYER", true)).toBe(true);
    // Sem permissão: resíduo fica até o mestre entrar (documentado).
    expect(podeApagarIndicadorAntigo("PLAYER", false)).toBe(false);
  });
});
