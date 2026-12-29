import { describe, expect, it } from "vitest";
import {
  planejarReconciliacaoLocal,
  podeApagarIndicadorAntigo, podeVerIndicadores, podeVerStatusESelos,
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

  it("dono atribuído vê indicadores da própria Ameaça; outro não", () => {
    const base = { papel: "PLAYER" as const, tokenVisivel: true,
      tipoFicha: "ameaca", grupo: "ameacas", donoId: "jogador1" };
    expect(podeVerIndicadores({ ...base, euId: "jogador1" })).toBe(true);
    expect(podeVerIndicadores({ ...base, euId: "outro" })).toBe(false);
    expect(podeVerIndicadores({ ...base, donoId: null,
      euId: "jogador1" })).toBe(false);
    expect(podeVerIndicadores({ ...base, tokenVisivel: false,
      euId: "jogador1" })).toBe(false);
  });
});

describe("status e selos públicos (mockup v9)", () => {
  it("jogador vê status/selos de Ameaça visível; números exatos, não", () => {
    const ameaca = {
      papel: "PLAYER" as const, tokenVisivel: true,
      tipoFicha: "ameaca", grupo: "ameacas", donoId: null,
      euId: "jogador1",
    };
    expect(podeVerStatusESelos(ameaca)).toBe(true);
    expect(podeVerIndicadores(ameaca)).toBe(false);
  });

  it("token oculto: jogador não vê nada, nem dono atribuído; mestre vê", () => {
    const oculto = {
      papel: "PLAYER" as const, tokenVisivel: false,
      tipoFicha: "ameaca", grupo: "ameacas", donoId: "jogador1",
      euId: "jogador1",
    };
    expect(podeVerStatusESelos(oculto)).toBe(false);
    expect(podeVerStatusESelos({ ...oculto, papel: "GM" })).toBe(true);
    expect(podeVerStatusESelos({
      papel: "PLAYER", tokenVisivel: true, tipoFicha: "jogador",
    })).toBe(true);
  });

  it("saída de selo reorganiza no plano local: atualiza e apaga o extra", () => {
    // 4 selos (fundo) -> sai o 2º: os seguintes mudam de
    // assinatura (posição nova) e o 4º item local é apagado.
    const existentes = [6, 5, 7, 4].map((hora, i) =>
      item(`e${i}`, "t1", "condicao-selo", `selo-${i}-${hora}h`, "SHAPE"));
    const desejados = [6, 5, 7].map((hora, i) =>
      item(`n${i}`, "t1", "condicao-selo",
        `selo-${[0, 2, 3][i]}-${hora}h`, "SHAPE"));
    const plano = planejarReconciliacaoLocal(desejados, existentes);
    expect(plano.apagar).toEqual(["e3"]);
    expect([...plano.atualizar.keys()].sort()).toEqual(["e1", "e2"]);
    expect(plano.adicionar).toEqual([]);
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
      [item("e1", "t1", "pv-arco"), item("e2", "t1", "iniciativa-chevron"),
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

describe("migração: apagar indicador sincronizado antigo", () => {
  it("mestre sempre; jogador só com permissão de apagar anexo", () => {
    expect(podeApagarIndicadorAntigo("GM", false)).toBe(true);
    expect(podeApagarIndicadorAntigo("GM", true)).toBe(true);
    expect(podeApagarIndicadorAntigo("PLAYER", true)).toBe(true);
    // Sem permissão: resíduo fica até o mestre entrar (documentado).
    expect(podeApagarIndicadorAntigo("PLAYER", false)).toBe(false);
  });
});
