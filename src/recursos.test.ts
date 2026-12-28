import { describe, expect, it } from "vitest";
import { ESTILO_ARCO_RECURSO, PADRAO, ajustar, aplicarDanoPv, aplicarEntrada, clicarPip, consumirCustoTeste, fracao, normalizar, podeEditar, recursosDosMetadados } from "./recursos";

describe("cálculo ao digitar no número", () => {
  it("padrão é 15 PV, 8 PM, 2 PA, 1 PR", () => {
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

describe("arcos PV/PM cheios não parecem esgotados", () => {
  it("valor cheio cobre a trilha inteira, acima dela e sem transparência", () => {
    expect(fracao(PADRAO.pv, PADRAO.pvMax)).toBe(1);
    expect(fracao(PADRAO.pm, PADRAO.pmMax)).toBe(1);
    expect(ESTILO_ARCO_RECURSO.camadaValor).toBeGreaterThan(ESTILO_ARCO_RECURSO.camadaTrilha);
    expect(ESTILO_ARCO_RECURSO.opacidadeValor).toBe(1);
    expect(ESTILO_ARCO_RECURSO.opacidadeTrilha).toBeLessThan(0.5);
  });
  it("mantém PV vermelho e PM azul do design aprovado", () => {
    expect(ESTILO_ARCO_RECURSO.pv).toBe("#e5484d");
    expect(ESTILO_ARCO_RECURSO.pm).toBe("#3e8bff");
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

import {
  FRACAO_DIAMETRO_VISIVEL_TOKEN, SETOR_ARCO_PA, SETOR_ARCO_PAR,
  SETOR_ARCO_PM, SETOR_ARCO_PV, espessuraArcoRecurso, layoutEditorTela,
  raioRodaIndicativa,
} from "./recursos";
describe("v0.10.0: círculo inteiro = 100% (35/35/20/10)", () => {
  it("PV 35%, PM 35%, PA 20%, PR 10% somam 360°, colados sem sobra", () => {
    const extensao = (s: { inicio: number; fim: number }) => s.fim - s.inicio;
    expect(extensao(SETOR_ARCO_PV)).toBe(126);
    expect(extensao(SETOR_ARCO_PM)).toBe(126);
    expect(extensao(SETOR_ARCO_PA)).toBe(72);
    expect(extensao(SETOR_ARCO_PAR)).toBe(36);
    expect(extensao(SETOR_ARCO_PV) + extensao(SETOR_ARCO_PM)
      + extensao(SETOR_ARCO_PA) + extensao(SETOR_ARCO_PAR)).toBe(360);
    // Um pedaço colado no outro, na ordem do desenho aprovado
    // (0° = direita, horário): PA -54..18, PR 18..54, PM 54..180,
    // PV 180..306 (= -54, fechando o círculo).
    expect(SETOR_ARCO_PA).toEqual({ inicio: -54, fim: 18 });
    expect(SETOR_ARCO_PAR.inicio).toBe(SETOR_ARCO_PA.fim);
    expect(SETOR_ARCO_PM.inicio).toBe(SETOR_ARCO_PAR.fim);
    expect(SETOR_ARCO_PV.inicio).toBe(SETOR_ARCO_PM.fim);
    expect(SETOR_ARCO_PV.fim - 360).toBe(SETOR_ARCO_PA.inicio);
  });
  it("face externa termina exatamente na borda do token", () => {
    for (const largura of [70, 140, 280]) {
      const faceExterna = raioRodaIndicativa(largura)
        + espessuraArcoRecurso(largura) / 2;
      expect(faceExterna).toBeCloseTo(
        (largura * FRACAO_DIAMETRO_VISIVEL_TOKEN) / 2);
      // v0.10.1 (teste visual): 87% deixava anel escuro entre arco
      // e borda — a face externa encosta na borda visível, perto de
      // 100% dos limites, sem passar dela (não invade o vizinho).
      expect(FRACAO_DIAMETRO_VISIVEL_TOKEN).toBeGreaterThanOrEqual(0.98);
      expect(faceExterna).toBeGreaterThanOrEqual(largura / 2 * 0.98);
      expect(faceExterna).toBeLessThanOrEqual(largura / 2);
    }
  });
  it("barrinhas sobre a roda na borda, PM acima do menu nativo", () => {
    const pos = layoutEditorTela({ x: 400, y: 300 }, 70, 1);
    const r = 70 * FRACAO_DIAMETRO_VISIVEL_TOKEN;
    expect(pos.pv).toEqual({ x: 400, y: 300 - r + 4 });
    expect(pos.pm).toEqual({ x: 400, y: 300 + r - 12 });
    expect(pos.pm.y + 9).toBeLessThan(300 + r);
    expect(pos.acoes).toEqual({ x: 400 + r - 4, y: 300 });
  });
});

import { deveIgnorarRedesenho } from "./recursos";
describe("foco do campo numérico", () => {
  it("não redesenha enquanto digita, para não destruir o input focado", () => {
    expect(deveIgnorarRedesenho(true, undefined)).toBe(true);
    expect(deveIgnorarRedesenho(false, "INPUT")).toBe(true);
    expect(deveIgnorarRedesenho(false, "SELECT")).toBe(true);
    expect(deveIgnorarRedesenho(false, "BUTTON")).toBe(false);
    expect(deveIgnorarRedesenho(false, undefined)).toBe(false);
  });
});

import { MAXIMO_RECURSO } from "./recursos";
describe("auditoria v0.3.6: metadado corrompido não quebra nem explode", () => {
  it("máximo absurdo é limitado (não gera milhares de pips)", () => {
    expect(normalizar({ paMax: 1e9 }).paMax).toBe(MAXIMO_RECURSO);
    expect(normalizar({ pvMax: Number.POSITIVE_INFINITY }).pvMax).toBeLessThanOrEqual(MAXIMO_RECURSO);
  });
  it("NaN e dono vazio viram padrão seguro", () => {
    const r = normalizar({ pv: Number.NaN, donoId: "" });
    expect(r.pv).toBe(0);
    expect(r.donoId).toBeNull();
  });
  it("delta sobre estado novo não ressuscita valor velho", () => {
    // Simula ficha editando entre desenho e clique: -3 sobre 10, não 15.
    const atual = { ...PADRAO, pv: 10 };
    expect(aplicarEntrada(atual, "pv", "-3")?.pv).toBe(7);
  });
});

import { segmentosArcosAcoes } from "./recursos";
describe("v0.10.0: PA 20% cortado em 2, PR 10%, à direita", () => {
  it("padrão: 2 arcos laranja de PA e 1 verde de PR, à direita", () => {
    const segs = segmentosArcosAcoes(PADRAO);
    expect(segs).toHaveLength(3);
    expect(segs.filter((x) => x.recurso === "pa")).toHaveLength(2);
    expect(segs.filter((x) => x.recurso === "par")).toHaveLength(1);
    expect(segs[0].cor).toBe("#f59e0b");
    expect(segs[2].cor).toBe("#22c55e");
    for (const seg of segs) {
      expect(seg.fim).toBeGreaterThan(seg.inicio);
      expect(seg.aceso).toBe(true);
    }
    // PA à direita em cima (-54..18) cortado em 2; PR à direita
    // embaixo (18..54). Desde a v0.14.2 os setores vêm recuados
    // de meia divisão (4,5°) em cada fronteira entre barras.
    expect(segs[0].inicio).toBe(SETOR_ARCO_PA.inicio + 4.5);
    expect(segs[1].fim).toBe(SETOR_ARCO_PA.fim - 4.5);
    // v0.10.1: corte VISÍVEL entre os 2 PA (com 3° ele sumia e
    // parecia arco único) — respiro de pelo menos 8°, dentro dos
    // mesmos 20% do setor, cada PA ainda legível como arco.
    expect(segs[1].inicio - segs[0].fim).toBeGreaterThanOrEqual(8);
    expect(segs[0].fim - segs[0].inicio).toBe(27);
    expect(segs[1].fim - segs[1].inicio)
      .toBeCloseTo(segs[0].fim - segs[0].inicio);
    expect(segs[2].inicio).toBe(SETOR_ARCO_PAR.inicio + 4.5);
    expect(segs[2].fim).toBe(SETOR_ARCO_PAR.fim - 4.5);
    // Divisão PA|PR: mesmo respiro de 9° do corte entre os PA.
    expect(segs[2].inicio - segs[1].fim).toBe(9);
  });
  it("gasto apaga o arco correspondente, sem mudar a geometria", () => {
    const segs = segmentosArcosAcoes({ ...PADRAO, pa: 1, par: 0 });
    expect(segs.map((x) => x.aceso)).toEqual([true, false, false]);
  });
});

import { editorPrecisaReposicionar } from "./recursos";
describe("v0.10.1: pílulas acompanham o token movido", () => {
  const base = { tokenId: "t1", x: 100, y: 200, escalaX: 1, escalaY: 1 };
  it("mover ou escalar o token do editor pede reancorar", () => {
    expect(editorPrecisaReposicionar(base, { ...base, x: 240 })).toBe(true);
    expect(editorPrecisaReposicionar(base, { ...base, y: 90 })).toBe(true);
    expect(editorPrecisaReposicionar(base, { ...base, escalaX: 2 })).toBe(true);
  });
  it("parado, outro token ou sem editor: não reancora à toa", () => {
    expect(editorPrecisaReposicionar(base, { ...base })).toBe(false);
    expect(editorPrecisaReposicionar(base, { ...base, x: 100.2 })).toBe(false);
    expect(editorPrecisaReposicionar(base,
      { ...base, tokenId: "t2", x: 500 })).toBe(false);
    expect(editorPrecisaReposicionar(null, base)).toBe(false);
    expect(editorPrecisaReposicionar(base, null)).toBe(false);
  });
});

import { assinaturaIndicador } from "./recursos";
describe("v0.11.0: assinatura do indicador sem posição", () => {
  it("não carrega centro: mover o token mantém a mesma assinatura", () => {
    const sig = assinaturaIndicador("t1", 140, 0, true, "pv10/16");
    // A função nem recebe cx,cy — posição nova não entra na conta.
    expect(sig).toBe(assinaturaIndicador("t1", 140, 0, true, "pv10/16"));
    expect(sig).not.toContain("100");
  });
  it("largura/escala, rotação, visibilidade e recurso recalculam", () => {
    const sig = assinaturaIndicador("t1", 140, 0, true, "pv10/16");
    expect(assinaturaIndicador("t1", 280, 0, true, "pv10/16")).not.toBe(sig);
    expect(assinaturaIndicador("t1", 140, 90, true, "pv10/16")).not.toBe(sig);
    expect(assinaturaIndicador("t1", 140, 0, false, "pv10/16")).not.toBe(sig);
    expect(assinaturaIndicador("t1", 140, 0, true, "pv9/16")).not.toBe(sig);
  });
  it("migração: assinatura v13 (com centro) difere e atualiza no lugar", () => {
    const antiga = ["v13", "t1", 100, 200, 140, true, "pv10/16"].join("|");
    expect(assinaturaIndicador("t1", 140, 0, true, "pv10/16")).not.toBe(antiga);
  });
});

describe("0.0.12: desconto do custo do Teste na fonte única", () => {
  it("desconta só o recurso do custo e para no zero", () => {
    const noTurno = consumirCustoTeste({ ...PADRAO, pa: 2, par: 1 }, "pa")!;
    expect(noTurno.pa).toBe(1);
    expect(noTurno.par).toBe(1);
    const fora = consumirCustoTeste({ ...PADRAO, pa: 2, par: 1 }, "par")!;
    expect(fora.pa).toBe(2);
    expect(fora.par).toBe(0);
    expect(consumirCustoTeste({ ...PADRAO, pa: 0 }, "pa")).toBeNull();
    expect(consumirCustoTeste({ ...PADRAO, par: 0 }, "par")).toBeNull();
  });
});

describe("dano aplicado no PV (0.0.19)", () => {
  it("desconta do PV sem passar de 0 e reporta antes/depois", () => {
    const r = aplicarDanoPv({ ...PADRAO, pv: 10 }, 4);
    expect(r.recursos.pv).toBe(6);
    expect(r).toMatchObject({ pvAntes: 10, pvDepois: 6, aplicado: 4 });
    const zerou = aplicarDanoPv({ ...PADRAO, pv: 3 }, 8);
    expect(zerou.recursos.pv).toBe(0);
    expect(zerou.aplicado).toBe(3);
  });
});

describe("v0.13.1: números sem explosão (P2 33)", () => {
  it("entrada com dígitos demais é recusada", () => {
    expect(aplicarEntrada(PADRAO, "pv", "9".repeat(400))).toBeNull();
    expect(aplicarEntrada(PADRAO, "pv", "-3")?.pv).toBe(12);
  });
  it("Infinity vira teto, não zera o recurso", () => {
    const r = normalizar({ pv: Infinity, pm: -Infinity, pa: NaN });
    expect(r.pv).toBe(r.pvMax);
    expect(r.pm).toBe(0);
    expect(r.pa).toBe(0);
  });
  it("recursosDosMetadados lê só com a chave presente", () => {
    expect(recursosDosMetadados({}, "k")).toBeNull();
    expect(recursosDosMetadados({ k: { pv: 3 } }, "k")?.pv).toBe(3);
    expect(recursosDosMetadados(null, "k")).toBeNull();
  });
});

import {
  DIVISAO_ARCO_RECURSO, setoresArcosRecursos,
} from "./recursos";
describe("v0.14.2: divisões entre as barras e PA do Chefe sem PR", () => {
  it("divisão de 9° em toda fronteira, como o corte entre os PA", () => {
    const s = setoresArcosRecursos(PADRAO);
    expect(DIVISAO_ARCO_RECURSO).toBe(9);
    expect(s.pa.inicio - (s.pv.fim - 360)).toBe(9); // PV|PA
    expect(s.par!.inicio - s.pa.fim).toBe(9); // PA|PR
    expect(s.pm.inicio - s.par!.fim).toBe(9); // PR|PM
    expect(s.pv.inicio - s.pm.fim).toBe(9); // PM|PV
    // Partilha bruta continua 35/35/20/10 por baixo das divisões.
    expect(s.pv.fim - s.pv.inicio).toBe(126 - 9);
    expect(s.pm.fim - s.pm.inicio).toBe(126 - 9);
  });
  it("Chefe sem PR: PA cobre o espaço do PR, sem vazio nem PR", () => {
    const chefe = { ...PADRAO, pa: 2, paMax: 2, par: 0, parMax: 0 };
    const s = setoresArcosRecursos(chefe);
    expect(s.par).toBeNull();
    // PA de -54..54 recuado: encosta nas divisões com PV e PM.
    expect(s.pa).toEqual({ inicio: -49.5, fim: 49.5 });
    expect(s.pm.inicio - s.pa.fim).toBe(9);
    const segs = segmentosArcosAcoes(chefe);
    expect(segs).toHaveLength(2);
    expect(segs.every((x) => x.recurso === "pa")).toBe(true);
    expect(segs[0].inicio).toBe(-49.5);
    expect(segs[1].fim).toBe(49.5);
    // Corte entre os 2 PA do Chefe continua o respiro de 9°.
    expect(segs[1].inicio - segs[0].fim).toBe(9);
    expect(segs[0].fim - segs[0].inicio).toBe(45);
  });
  it("assinatura sobe para v15: anel antigo redesenha no lugar", () => {
    expect(assinaturaIndicador("t1", 140, 0, true, "pv-trilha"))
      .toContain("v15|");
  });
});
