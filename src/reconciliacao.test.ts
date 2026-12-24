import { describe, expect, it } from "vitest";
import { impressaoItensSemPulso, marcaObsoleta } from "./reconciliacao";

describe("limpeza de indicadores antigos", () => {
  it("papel antigo da caveira é obsoleto", () => {
    expect(marcaObsoleta({ tokenId: "t1", papel: "morte-caveira", assinatura: "v4" })).toBe(true);
  });
  it("círculo amarelo grande da v0.4.0 é obsoleto e some na reconciliação", () => {
    expect(marcaObsoleta({ tokenId: "t1", papel: "iniciativa-circulo", assinatura: "v6" })).toBe(true);
  });
  it("papel desconhecido é obsoleto", () => {
    expect(marcaObsoleta({ tokenId: "t1", papel: "qualquer-coisa", assinatura: "v1" })).toBe(true);
  });
  it("marca malformada é obsoleta", () => {
    expect(marcaObsoleta(undefined)).toBe(true);
    expect(marcaObsoleta(null)).toBe(true);
    expect(marcaObsoleta({ papel: "pv-arco" })).toBe(true);
    expect(marcaObsoleta({ tokenId: "t1" })).toBe(true);
  });
  it("papéis atuais não são obsoletos", () => {
    for (const papel of ["pv-trilha", "pv-arco", "pm-trilha", "pm-arco", "pa-arco", "par-arco", "morte-filtro", "iniciativa-luz"]) {
      expect(marcaObsoleta({ tokenId: "t1", papel, assinatura: "v5" })).toBe(false);
    }
  });
});

describe("auditoria v0.3.6", () => {
  it("marca sem assinatura é obsoleta", () => {
    expect(marcaObsoleta({ tokenId: "t1", papel: "pv-arco" })).toBe(true);
    expect(marcaObsoleta({ tokenId: "t1", papel: "pv-arco", assinatura: "" })).toBe(true);
  });
});

describe("v0.8.0: números PV/PM do mapa somem", () => {
  it("pv-numero/pm-numero são obsoletos e a reconciliação apaga", () => {
    expect(marcaObsoleta({ tokenId: "t1", papel: "pv-numero", assinatura: "v9" })).toBe(true);
    expect(marcaObsoleta({ tokenId: "t1", papel: "pm-numero", assinatura: "v9" })).toBe(true);
  });
});

describe("v0.6.0: pips antigos somem, arcos novos ficam", () => {
  it("pa-pip/par-pip são obsoletos", () => {
    expect(marcaObsoleta({ tokenId: "t1", papel: "pa-pip", assinatura: "v7" })).toBe(true);
    expect(marcaObsoleta({ tokenId: "t1", papel: "par-pip", assinatura: "v7" })).toBe(true);
    expect(marcaObsoleta({ tokenId: "t1", papel: "pa-arco", assinatura: "v8" })).toBe(false);
    expect(marcaObsoleta({ tokenId: "t1", papel: "par-arco", assinatura: "v8" })).toBe(false);
  });
});

describe("pulso do anel não dispara redesenho em loop", () => {
  const CHAVE = "degraus/indicador";
  const anel = (opacidade: number, modificado: string) => ({
    id: "anel1", type: "CURVE", style: { strokeOpacity: opacidade, strokeColor: "#ffd21f" },
    lastModified: modificado, lastModifiedUserId: "gm",
    metadata: { [CHAVE]: { tokenId: "t1", papel: "iniciativa-luz", assinatura: "v9" } },
  });
  const token = (x: number) => ({
    id: "t1", type: "IMAGE", position: { x, y: 0 }, metadata: {},
  });

  it("só opacidade do anel + carimbo mudando = mesma impressão", () => {
    const forte = impressaoItensSemPulso([token(0), anel(0.85, "a")], CHAVE);
    const fraca = impressaoItensSemPulso([token(0), anel(0.34, "b")], CHAVE);
    expect(fraca).toBe(forte);
  });

  it("mudança de verdade muda a impressão; indicador é consequência", () => {
    const antes = impressaoItensSemPulso([token(0), anel(0.85, "a")], CHAVE);
    expect(impressaoItensSemPulso([token(10), anel(0.34, "b")], CHAVE)).not.toBe(antes);
    // v0.10.0 (leveza): indicador/balão fora da impressão — são
    // consequência do estado, incluí-los disparava loop a cada
    // alternância da luz e a cada arrasto do token.
    expect(impressaoItensSemPulso([token(0)], CHAVE)).toBe(antes);
  });
});
