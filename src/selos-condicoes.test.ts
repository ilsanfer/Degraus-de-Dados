import { describe, expect, it } from "vitest";
import {
  CATALOGO_CONDICOES, GLIFOS_SELO, MAX_SELOS_CONDICAO,
  POSICOES_CONDICAO_HORAS, aplicarCondicaoManual, assinaturaSelo,
  comandosGlifoSelo, condicaoDoCatalogo, geometriaNumeroSelo,
  geometriaSelo, montarSelosCondicoes, removerCondicao,
  temSelosCondicao,
} from "./selos-condicoes";
import { FRACAO_DIAMETRO_SELO_CONDICAO } from "./constantes";
import { espessuraArcoRecurso, raioRodaIndicativa } from "./recursos";

const ficha = (
  condicoes: { nome: string; gravidade?: string }[],
  extra: Record<string, unknown> = {},
) => ({ condicoes, ...extra });

describe("catálogo de selos (mockup v9)", () => {
  it("12 condições + personalizada + vantagem/desvantagem, todos com glifo", () => {
    expect(CATALOGO_CONDICOES.map((c) => c.nome)).toEqual([
      "Sangrando", "Queimando", "Congelado", "Envenenado",
      "Atordoado", "Enredado", "Cego", "Amedrontado", "Lento",
      "Dormindo", "Silenciado", "Caído",
    ]);
    for (const id of [...CATALOGO_CONDICOES.map((c) => c.id),
      "personalizada", "vantagem", "desvantagem"]) {
      expect(GLIFOS_SELO[id]?.length, id).toBeGreaterThan(0);
      for (const grupo of GLIFOS_SELO[id]) {
        expect(grupo.comandos.length, id).toBeGreaterThan(0);
        // Glifo simplificado cabe na grade 24×24 do mockup.
        for (const comando of grupo.comandos) {
          for (const coord of comando.slice(1)) {
            expect(coord, id).toBeGreaterThanOrEqual(0);
            expect(coord, id).toBeLessThanOrEqual(24);
          }
        }
      }
    }
  });

  it("identifica pelo nome sem acento/caixa; fora do catálogo é personalizada", () => {
    expect(condicaoDoCatalogo("caido")?.id).toBe("caido");
    expect(condicaoDoCatalogo("  SANGRANDO ")?.id).toBe("sangrando");
    expect(condicaoDoCatalogo("Marca do Caçador")).toBeNull();
    expect(condicaoDoCatalogo("condição leve")).toBeNull();
  });

  it("catalogoId opcional identifica sem nome exato do catálogo", () => {
    const [selo] = montarSelosCondicoes({ condicoes: [
      { nome: "Ferimento aberto", catalogoId: "sangrando",
        gravidade: "grave" },
    ] });
    expect(selo.id).toBe("sangrando");
    expect(selo.nivel).toBe(3);
  });

  it("personalizada é losango sem inicial e sem nome no selo/assinatura", () => {
    const [selo] = montarSelosCondicoes(ficha([
      { nome: "Marca do Caçador", gravidade: "media" },
    ]));
    expect(selo.id).toBe("personalizada");
    expect(selo.nome).toBe("Personalizada");
    expect(selo.nivel).toBe(2);
    // Privacidade por construção: o nome não existe no selo —
    // jogador olhando a Ameaça vê só o losango.
    expect(JSON.stringify(selo)).not.toContain("Marca");
    expect(assinaturaSelo(selo)).not.toContain("Marca");
    expect(assinaturaSelo(selo)).not.toContain("M");
  });

  it("personalizadas distintas são selos distintos; mesma acumula", () => {
    const selos = montarSelosCondicoes(ficha([
      { nome: "Marca do Caçador", gravidade: "leve" },
      { nome: "Bênção do Rio", gravidade: "leve" },
      { nome: "marca do cacador", gravidade: "media" },
    ]));
    expect(selos).toHaveLength(2);
    expect(selos[0].nivel).toBe(3);
    expect(selos[0].chave).not.toBe(selos[1].chave);
  });
});

describe("ordem, posições e reorganização ao sair", () => {
  it("ordem de aplicação: 6h → 5h → 7h → 4h → 8h → 2h → 10h → 1h → 11h", () => {
    const nomes = CATALOGO_CONDICOES.slice(0, 9).map((c) => c.nome);
    const selos = montarSelosCondicoes(
      ficha(nomes.map((nome) => ({ nome }))));
    expect(selos.map((s) => s.hora)).toEqual(
      [6, 5, 7, 4, 8, 2, 10, 1, 11]);
    expect(POSICOES_CONDICAO_HORAS.slice(0, 9)).toEqual(
      [6, 5, 7, 4, 8, 2, 10, 1, 11]);
  });

  it("vantagem 3h e desvantagem 9h fixas, sem deslocar condições", () => {
    const sem = montarSelosCondicoes(ficha([
      { nome: "Sangrando" }, { nome: "Atordoado" },
    ]));
    const com = montarSelosCondicoes(ficha([
      { nome: "Sangrando" }, { nome: "Atordoado" },
    ], { vantagem: true, desvantagem: true }));
    expect(com.filter((s) => s.id !== "vantagem"
      && s.id !== "desvantagem").map((s) => s.hora))
      .toEqual(sem.map((s) => s.hora));
    expect(com.find((s) => s.id === "vantagem")?.hora).toBe(3);
    expect(com.find((s) => s.id === "desvantagem")?.hora).toBe(9);
  });

  it("saída do meio reorganiza sem buraco, mantendo a ordem", () => {
    const antes = montarSelosCondicoes(ficha([
      { nome: "Sangrando" }, { nome: "Atordoado" },
      { nome: "Enredado" }, { nome: "Dormindo" },
    ], { vantagem: true, desvantagem: true }));
    expect(antes.map((s) => [s.id, s.hora])).toEqual([
      ["sangrando", 6], ["atordoado", 5], ["enredado", 7],
      ["dormindo", 4], ["vantagem", 3], ["desvantagem", 9],
    ]);
    // Atordoado (5h) termina: Enredado 7h→5h, Dormindo 4h→7h.
    const depois = montarSelosCondicoes(ficha([
      { nome: "Sangrando" }, { nome: "Enredado" },
      { nome: "Dormindo" },
    ], { vantagem: true, desvantagem: true }));
    expect(depois.map((s) => [s.id, s.hora])).toEqual([
      ["sangrando", 6], ["enredado", 5], ["dormindo", 7],
      ["vantagem", 3], ["desvantagem", 9],
    ]);
    // Assinatura muda na posição nova: reconciliação redesenha.
    expect(assinaturaSelo(depois[1])).not.toBe(assinaturaSelo(antes[2]));
  });

  it("acúmulo soma no mesmo selo e mantém a primeira posição", () => {
    const selos = montarSelosCondicoes(ficha([
      { nome: "Queimando", gravidade: "grave" },
      { nome: "Cego", gravidade: "leve" },
      { nome: "Queimando", gravidade: "leve" },
    ]));
    expect(selos.map((s) => [s.id, s.nivel, s.hora])).toEqual([
      ["queimando", 4, 6], ["cego", 1, 5],
    ]);
  });

  it("ficha vazia/inválida não gera selo; temSelosCondicao é barato e exato", () => {
    expect(montarSelosCondicoes(null)).toEqual([]);
    expect(montarSelosCondicoes({})).toEqual([]);
    expect(montarSelosCondicoes(ficha([{ nome: "  " }]))).toEqual([]);
    expect(temSelosCondicao(null)).toBe(false);
    expect(temSelosCondicao({ condicoes: [] })).toBe(false);
    expect(temSelosCondicao({ vantagem: true })).toBe(true);
    expect(temSelosCondicao({ vantagem: 2, desvantagem: 1 })).toBe(true);
    expect(temSelosCondicao(ficha([{ nome: "Lento" }]))).toBe(true);
  });

  it("cargas coexistem no token com número exato (teto 4)", () => {
    const selos = montarSelosCondicoes(
      ficha([], { vantagem: 2, desvantagem: 1 }));
    expect(selos.map((s) => [s.id, s.nivel, s.hora])).toEqual([
      ["vantagem", 2, 3], ["desvantagem", 1, 9],
    ]);
    const teto = montarSelosCondicoes(
      ficha([], { vantagem: 9, desvantagem: 0 }));
    expect(teto[0].nivel).toBe(4);
  });

  it("transbordo: 10ª distinta vai às 12h; acima disso não sobrepõe", () => {
    const nomes = CATALOGO_CONDICOES.map((c) => c.nome);
    const selos = montarSelosCondicoes(
      ficha(nomes.map((nome) => ({ nome }))));
    expect(selos).toHaveLength(MAX_SELOS_CONDICAO);
    expect(selos[9].hora).toBe(12);
    expect(new Set(selos.map((s) => s.hora)).size).toBe(selos.length);
  });
});

describe("geometria tangente e tamanho padrão fixo", () => {
  it("borda externa tangente ao limite interno do status, sem sobrepor", () => {
    for (const largura of [40, 80, 140, 280]) {
      for (const hora of [6, 5, 7, 4, 8, 2, 10, 1, 11, 3, 9]) {
        const g = geometriaSelo(largura, hora);
        const limite = raioRodaIndicativa(largura)
          - espessuraArcoRecurso(largura) / 2;
        expect(g.limiteInternoStatus).toBeCloseTo(limite);
        // Tangência exata: centro + raio = limite interno.
        expect(g.distanciaCentro + g.raio).toBeCloseTo(limite);
        expect(Math.hypot(g.dx, g.dy)).toBeCloseTo(g.distanciaCentro);
      }
    }
  });

  it("posições no relógio: 6h embaixo, 3h direita, 9h esquerda", () => {
    const baixo = geometriaSelo(140, 6);
    expect(baixo.dx).toBeCloseTo(0);
    expect(baixo.dy).toBeGreaterThan(0);
    const direita = geometriaSelo(140, 3);
    expect(direita.dx).toBeGreaterThan(0);
    expect(direita.dy).toBeCloseTo(0);
    const esquerda = geometriaSelo(140, 9);
    expect(esquerda.dx).toBeLessThan(0);
    expect(esquerda.dy).toBeCloseTo(0);
  });

  it("diâmetro padrão fixo: mesma proporção com 1 ou 10 estados", () => {
    expect(geometriaSelo(140, 6).diametro)
      .toBeCloseTo(140 * FRACAO_DIAMETRO_SELO_CONDICAO);
    // A geometria não recebe quantidade: acumular não encolhe.
    const um = montarSelosCondicoes(ficha([{ nome: "Lento" }]));
    const muitos = montarSelosCondicoes(ficha(
      CATALOGO_CONDICOES.slice(0, 10).map((c) => ({ nome: c.nome }))));
    expect(geometriaSelo(140, um[0].hora).diametro)
      .toBe(geometriaSelo(140, muitos[9].hora).diametro);
    // Proporção igual em qualquer tamanho de token.
    expect(geometriaSelo(40, 6).diametro / 40)
      .toBeCloseTo(geometriaSelo(280, 6).diametro / 280);
  });

  it("selos vizinhos (30°) não se sobrepõem no tamanho padrão", () => {
    for (const largura of [40, 140, 280]) {
      const a = geometriaSelo(largura, 6);
      const b = geometriaSelo(largura, 5);
      const distancia = Math.hypot(a.dx - b.dx, a.dy - b.dy);
      expect(distancia).toBeGreaterThanOrEqual(a.diametro);
    }
  });
});

describe("número acima de 1 em mini-selo; anel liso", () => {
  it("nível 1 sem número; 2+ número exato voltado ao centro", () => {
    const g = geometriaSelo(140, 6);
    expect(geometriaNumeroSelo(g, 1)).toBeNull();
    for (const nivel of [2, 3, 4, 5, 8, 10]) {
      const numero = geometriaNumeroSelo(g, nivel)!;
      expect(numero.texto).toBe(String(nivel));
      // Voltado ao centro: mais perto do centro que o selo.
      expect(Math.hypot(numero.dx, numero.dy))
        .toBeLessThan(Math.hypot(g.dx, g.dy));
    }
    // Dois dígitos alargam a cápsula, fonte igual.
    const dois = geometriaNumeroSelo(g, 10)!;
    const um = geometriaNumeroSelo(g, 2)!;
    expect(dois.largura).toBeGreaterThan(um.largura);
    expect(dois.tamanhoFonte).toBe(um.tamanhoFonte);
    expect(dois.altura).toBe(um.altura);
  });

  it("gravidade vira nível: leve 1, média 2, grave 3", () => {
    const selos = montarSelosCondicoes(ficha([
      { nome: "Sangrando", gravidade: "leve" },
      { nome: "Queimando", gravidade: "media" },
      { nome: "Congelado", gravidade: "grave" },
    ]));
    expect(selos.map((s) => s.nivel)).toEqual([1, 2, 3]);
  });
});

describe("glifo na cena", () => {
  it("comandos centrados no selo, dentro de 62% do diâmetro", () => {
    const centro = { x: 100, y: 200 };
    const diametro = 20;
    for (const id of Object.keys(GLIFOS_SELO)) {
      for (const grupo of comandosGlifoSelo(id, centro, diametro)) {
        for (const comando of grupo.comandos) {
          const coords = comando.slice(1);
          for (let i = 0; i < coords.length; i += 2) {
            expect(Math.abs(coords[i] - centro.x), id)
              .toBeLessThanOrEqual(diametro * 0.62 / 2 + 0.001);
            expect(Math.abs(coords[i + 1] - centro.y), id)
              .toBeLessThanOrEqual(diametro * 0.62 / 2 + 0.001);
          }
        }
      }
    }
    // Id desconhecido cai no losango, nunca em glifo vazio.
    expect(comandosGlifoSelo("inexistente", centro, diametro))
      .toEqual(comandosGlifoSelo("personalizada", centro, diametro));
  });
});

describe("condição manual dos Bastidores (sem macro)", () => {
  it("aplica na lista da ficha com duração manual e vira selo", () => {
    const condicoes = aplicarCondicaoManual([], {
      id: "c1", nome: "Sangrando", nivel: 2,
    });
    expect(condicoes).toHaveLength(1);
    expect(condicoes[0]).toMatchObject({
      nome: "Sangrando", gravidade: "media", nivel: 2,
      duracao: "manual", fonte: "Bastidores",
    });
    const [selo] = montarSelosCondicoes({ condicoes });
    expect(selo).toMatchObject({ id: "sangrando", nivel: 2, hora: 6 });
  });

  it("personalizada escrita vira losango; aplicar de novo acumula", () => {
    let condicoes = aplicarCondicaoManual([], {
      id: "c1", nome: "  Marca do Caçador ", nivel: 1,
    });
    condicoes = aplicarCondicaoManual(condicoes, {
      id: "c2", nome: "Marca do Caçador", nivel: 3,
    });
    expect(condicoes.map((c) => c.nome))
      .toEqual(["Marca do Caçador", "Marca do Caçador"]);
    const [selo] = montarSelosCondicoes({ condicoes });
    expect(selo.id).toBe("personalizada");
    expect(selo.nivel).toBe(4);
  });

  it("nome vazio e lista cheia não mudam nada; remover mantém ordem", () => {
    const uma = aplicarCondicaoManual([], {
      id: "c1", nome: "Cego", nivel: 1,
    });
    expect(aplicarCondicaoManual(uma, {
      id: "c2", nome: "   ", nivel: 3,
    })).toBe(uma);
    const cheia = Array.from({ length: 30 }, (_, i) => ({
      ...uma[0], id: `c${i}`,
    }));
    expect(aplicarCondicaoManual(cheia, {
      id: "extra", nome: "Lento", nivel: 1,
    })).toBe(cheia);
    let tres = aplicarCondicaoManual(uma, {
      id: "c2", nome: "Lento", nivel: 1,
    });
    tres = aplicarCondicaoManual(tres, {
      id: "c3", nome: "Caído", nivel: 1,
    });
    const semMeio = removerCondicao(tres, "c2");
    expect(semMeio.map((c) => c.nome)).toEqual(["Cego", "Caído"]);
    expect(montarSelosCondicoes({ condicoes: semMeio })
      .map((selo) => selo.hora)).toEqual([6, 5]);
  });

  it("nível é número sem limite: 7 entra, acumula e vira selo 7+", () => {
    let condicoes = aplicarCondicaoManual([], {
      id: "c1", nome: "Sangrando", nivel: 7,
    });
    expect(condicoes[0]).toMatchObject({ nivel: 7, gravidade: "grave" });
    expect(montarSelosCondicoes({ condicoes })[0].nivel).toBe(7);
    condicoes = aplicarCondicaoManual(condicoes, {
      id: "c2", nome: "Sangrando", nivel: 5,
    });
    expect(montarSelosCondicoes({ condicoes })[0].nivel).toBe(12);
    // Nível inválido não aplica.
    expect(aplicarCondicaoManual(condicoes, {
      id: "c3", nome: "Cego", nivel: 0,
    })).toBe(condicoes);
  });
});
