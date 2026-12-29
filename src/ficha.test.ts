import { describe, expect, it } from "vitest";
import {
  DADOS_RIQUEZA, acoesPorCategoria, atributoRestritoCriacao,
  atributosCriacaoValidos,
  atributosParesAte, cdAtributo, compactarFicha, fichaDaCriacao,
  fichasPrecisamTratarCopias, normalizarFicha,
  criacaoPermitidaParaPapel, MAX_TALENTOS, MAX_TEXTO_LONGO,
  pmBase, podeAcessarFicha, prepararFichaParaGravar,
  podeSomarAtributoCriacao, podeSubirNivel, podeTirarAtributoCriacao,
  pontosEvolucaoCriacao, pontosPorNivel, pvBase, recursosDaCriacao,
  aplicarCargaEfeito, consumirCargasAposTeste, efeitoLiquidoTeste,
  normalizarCargasEfeito, subirNivel, talentosNoNivel, tipoFichaCru,
  tokenDadosSeguindoSelecao, tokenFichaSeguindoSelecao,
  type Atributos, type Ficha,
} from "./ficha";
import { PADRAO, normalizar, restaurarFolego, segmentosArcosAcoes } from "./recursos";

const attrs = (p: Partial<Atributos>): Atributos =>
  ({ FOR: 0, DES: 0, INT: 0, VON: 0, ...p });

describe("criação: atributos N1 (v0.13.3: 1 ponto de ancestralidade)", () => {
  it("só 1 ponto, teto +2, troca opcional −1/+1", () => {
    // Sem ponto extra livre: soma final é +1, não +2.
    expect(atributosCriacaoValidos(attrs({ FOR: 1 }), null)).toBe(true);
    expect(atributosCriacaoValidos(attrs({ FOR: 2 }), null)).toBe(false);
    expect(atributosCriacaoValidos(attrs({ FOR: 1, INT: 1 }), null)).toBe(false);
    expect(atributosCriacaoValidos(attrs({}), null)).toBe(false);
    // Redistribuição: baixar um a −1 soma +1 em outro (soma +1).
    expect(atributosCriacaoValidos(attrs({ FOR: 2, INT: -1 }), null)).toBe(true);
    expect(atributosCriacaoValidos(attrs({ FOR: 1, DES: 1, INT: -1 }), null)).toBe(true);
    expect(atributosCriacaoValidos(attrs({ FOR: 3, DES: -1 }), null)).toBe(false);
    expect(atributosCriacaoValidos(attrs({ FOR: 2, DES: 1, INT: -1, VON: -1 }), null)).toBe(false);
  });
  it("restrito não recebe o ponto de ancestralidade, só redistribuição", () => {
    // Anão: DES restrito. Ponto de ancestralidade fora dele.
    expect(atributosCriacaoValidos(attrs({ FOR: 1 }), "DES")).toBe(true);
    expect(atributosCriacaoValidos(attrs({ DES: 1 }), "DES")).toBe(false);
    expect(atributosCriacaoValidos(attrs({ DES: 2, INT: -1 }), "DES")).toBe(false);
    // Redistribuição pode ir no restrito: FOR +1 (ancestralidade),
    // INT −1 financia DES +1.
    expect(atributosCriacaoValidos(attrs({ FOR: 1, DES: 1, INT: -1 }), "DES")).toBe(true);
    // +/−: no restrito só com um atributo já baixado, até +1.
    expect(podeSomarAtributoCriacao(attrs({}), "DES", "DES")).toBe(false);
    expect(podeSomarAtributoCriacao(attrs({ INT: -1 }), "DES", "DES")).toBe(true);
    expect(podeSomarAtributoCriacao(attrs({ DES: 1, INT: -1 }), "DES", "DES")).toBe(false);
    expect(podeSomarAtributoCriacao(attrs({}), "FOR", "DES")).toBe(true);
  });
  it("personalizada indica o restrito; lista traz o dela", () => {
    expect(atributoRestritoCriacao("Anão", null, false)).toBe("DES");
    expect(atributoRestritoCriacao("Humano", null, false)).toBeNull();
    // Personalizada sem indicação: criação não avança.
    expect(atributoRestritoCriacao("Tiefling", null, true)).toBeUndefined();
    expect(atributoRestritoCriacao("Tiefling", "VON", true)).toBe("VON");
    expect(atributosCriacaoValidos(attrs({ VON: 1 }), "VON")).toBe(false);
    expect(atributosCriacaoValidos(attrs({ FOR: 1, VON: 1, INT: -1 }), "VON")).toBe(true);
  });
  it("+/− respeitam o ponto único e uma única troca", () => {
    expect(podeSomarAtributoCriacao(attrs({ FOR: 1 }), "INT", null)).toBe(false);
    expect(podeSomarAtributoCriacao(attrs({ FOR: 1, INT: -1 }), "FOR", null)).toBe(true);
    expect(podeSomarAtributoCriacao(attrs({ FOR: 2, INT: -1 }), "DES", null)).toBe(false);
    expect(podeTirarAtributoCriacao(attrs({}), "FOR")).toBe(true);
    expect(podeTirarAtributoCriacao(attrs({ FOR: -1 }), "DES")).toBe(false);
    expect(podeTirarAtributoCriacao(attrs({ FOR: -1 }), "FOR")).toBe(false);
  });
});

describe("criação: cálculos", () => {
  it("PV/PM base e CD", () => {
    expect(pvBase(attrs({ FOR: 2, DES: 1 }))).toBe(17);
    expect(pvBase(attrs({ FOR: -1 }))).toBe(15);
    expect(pmBase(attrs({ INT: 1, VON: 2 }))).toBe(10);
    expect(cdAtributo(2)).toBe(11);
    expect(cdAtributo(-1)).toBe(8);
  });
  it("PA/PR por categoria, chefe sem PR", () => {
    expect(acoesPorCategoria("jogador", null)).toEqual({ pa: 2, par: 1 });
    expect(acoesPorCategoria("ameaca", "comum")).toEqual({ pa: 2, par: 1 });
    expect(acoesPorCategoria("ameaca", "elite")).toEqual({ pa: 3, par: 1 });
    expect(acoesPorCategoria("ameaca", "lacaio")).toEqual({ pa: 1, par: 1 });
    expect(acoesPorCategoria("ameaca", "chefe")).toEqual({ pa: 2, par: 0 });
    const chefe = recursosDaCriacao({
      tipo: "ameaca", categoria: "chefe", nivel: 1, ancestralidade: "Orc",
      origem: "Nômade", profissao: "Mercenário", atributos: attrs({ FOR: 2 }),
      pontosPv: 0, pontosPm: 0, kit: null,
    }, { pv: 0, pm: 0 }, null);
    expect(chefe.parMax).toBe(0);
    // Fôlego não devolve PR a quem não tem PR próprio.
    expect(restaurarFolego({ ...chefe, pa: 0 }).par).toBe(0);
    expect(segmentosArcosAcoes(chefe).some((s) => s.recurso === "par")).toBe(false);
    expect(normalizar({ parMax: 0 }).parMax).toBe(0);
  });
  it("ameaça já no N: pontos por categoria e lacaio com base metade", () => {
    expect(pontosPorNivel("ameaca", "comum")).toBe(2);
    expect(pontosPorNivel("ameaca", "elite")).toBe(3);
    expect(pontosPorNivel("ameaca", "chefe")).toBe(4);
    expect(pontosPorNivel("ameaca", "lacaio")).toBe(1);
    expect(pontosEvolucaoCriacao({ tipo: "ameaca", categoria: "elite", nivel: 4 })).toBe(9);
    expect(atributosParesAte(5)).toBe(2);
    const lacaio = recursosDaCriacao({
      tipo: "ameaca", categoria: "lacaio", nivel: 3, ancestralidade: "Orc",
      origem: "Nômade", profissao: "Mercenário",
      atributos: attrs({ FOR: 2, INT: 1 }),
      pontosPv: 1, pontosPm: 1, kit: null,
    }, { pv: 1, pm: 0 }, null);
    // Base metade arredondando para baixo: PV 17→8, PM 9→4; +pontos+bônus par.
    expect(lacaio.pvMax).toBe(8 + 1 + 1);
    expect(lacaio.pmMax).toBe(4 + 1);
  });
  it("talentos por nível e categoria", () => {
    expect(talentosNoNivel("jogador", null, 1)).toBe(2);
    expect(talentosNoNivel("ameaca", "comum", 4)).toBe(5);
    expect(talentosNoNivel("ameaca", "lacaio", 1)).toBe(2);
    expect(talentosNoNivel("ameaca", "lacaio", 2)).toBe(2);
    expect(talentosNoNivel("ameaca", "lacaio", 3)).toBe(3);
    expect(talentosNoNivel("ameaca", "lacaio", 5)).toBe(4);
  });
  it("ficha do jogador nasce com kit, Riqueza 2 (d4) e nome personalizado", () => {
    const ficha = fichaDaCriacao({
      tipo: "jogador", categoria: null, nivel: 1,
      ancestralidade: "Tiefling", origem: "Exílio", profissao: "Ferreiro",
      atributos: attrs({ FOR: 1, INT: 1 }), pontosPv: 0, pontosPm: 0, kit: 1,
    });
    expect(ficha.ancestralidade).toBe("Tiefling");
    expect(ficha.riquezas[2]).toBe("d4");
    expect(ficha.equipamentos.map((e) => e.nome))
      .toEqual(["Arma leve", "Escudo leve", "Armadura leve"]);
    expect(ficha.talentos).toHaveLength(2);
  });
  it("dados de Riqueza são só —/d4/d6/d8/d10, sem d12 (v1.9)", () => {
    expect(DADOS_RIQUEZA).toEqual(["—", "d4", "d6", "d8", "d10"]);
    const f = normalizarFicha({
      tipo: "jogador", riquezas: { 2: "d12" },
    });
    expect(f?.riquezas[2]).toBe("—");
  });
});

describe("subida de N", () => {
  const fichaBase = (p: Partial<Ficha>): Ficha => ({
    versao: 1, tipo: "jogador", categoria: null, nivel: 1, xp: 12,
    ancestralidade: "Humano", origem: "Plebe Urbana", profissao: "Ferreiro",
    atributos: attrs({ FOR: 1, INT: 1 }), exaustao: 0,
    talentos: [], equipamentos: [],
    riquezas: { 1: "—", 2: "d4", 3: "—", 4: "—", 5: "—" }, notas: "",
    ...p,
  });
  it("só com 10 XP; consome 10 e o excedente fica", () => {
    expect(podeSubirNivel(fichaBase({ xp: 9 }))).toBe(false);
    expect(podeSubirNivel(fichaBase({ xp: 10 }))).toBe(true);
    const subida = subirNivel(fichaBase({}), { ...PADRAO }, {
      pontosPv: 1, pontosPm: 1, atributo: "FOR",
      talentoNome: "Novo", talentoTexto: "texto",
    });
    expect(subida?.ficha.nivel).toBe(2);
    expect(subida?.ficha.xp).toBe(2);
    expect(subida?.ficha.atributos.FOR).toBe(2);
    // +1 PV do ponto e +1 PV do atributo par FOR; +1 PM do ponto.
    expect(subida?.recursos.pvMax).toBe(PADRAO.pvMax + 2);
    expect(subida?.recursos.pmMax).toBe(PADRAO.pmMax + 1);
    expect(subida?.ficha.talentos.at(-1)?.nome).toBe("Novo");
  });
  it("nível ímpar sem atributo; par exige atributo e respeita teto +4", () => {
    const impar = subirNivel(fichaBase({ nivel: 2, xp: 10 }), { ...PADRAO }, {
      pontosPv: 2, pontosPm: 0, atributo: null, talentoNome: "", talentoTexto: "",
    });
    expect(impar?.ficha.nivel).toBe(3);
    expect(subirNivel(fichaBase({}), { ...PADRAO }, {
      pontosPv: 2, pontosPm: 0, atributo: null, talentoNome: "", talentoTexto: "",
    })).toBeNull();
    expect(subirNivel(
      fichaBase({ atributos: attrs({ FOR: 4 }) }), { ...PADRAO }, {
        pontosPv: 2, pontosPm: 0, atributo: "FOR", talentoNome: "", talentoTexto: "",
      })).toBeNull();
    expect(subirNivel(fichaBase({}), { ...PADRAO }, {
      pontosPv: 1, pontosPm: 0, atributo: "FOR", talentoNome: "", talentoTexto: "",
    })).toBeNull();
  });
  it("restrição de ancestralidade não vale ao evoluir (v0.13.3)", () => {
    // Anão (DES restrito na criação) pode subir DES no nível par,
    // inclusive além de +1.
    const subida = subirNivel(fichaBase({
      ancestralidade: "Anão", atributos: attrs({ FOR: 1, DES: 1, INT: -1 }),
    }), { ...PADRAO }, {
      pontosPv: 2, pontosPm: 0, atributo: "DES",
      talentoNome: "", talentoTexto: "",
    });
    expect(subida?.ficha.atributos.DES).toBe(2);
  });
});

describe("permissões e normalização", () => {
  const token = { visible: true, createdUserId: "jogador-1" };
  it("mestre tudo; jogador só o seu; oculto nunca para jogador", () => {
    expect(podeAcessarFicha(token, null, { id: "m", papel: "GM" })).toBe(true);
    expect(podeAcessarFicha({ ...token, visible: false }, null,
      { id: "m", papel: "GM" })).toBe(true);
    expect(podeAcessarFicha(token, "jogador-1",
      { id: "jogador-1", papel: "PLAYER" })).toBe(true);
    expect(podeAcessarFicha(token, "jogador-1",
      { id: "jogador-2", papel: "PLAYER" })).toBe(false);
    expect(podeAcessarFicha(token, null,
      { id: "jogador-1", papel: "PLAYER" })).toBe(true);
    expect(podeAcessarFicha(token, null,
      { id: "jogador-2", papel: "PLAYER" })).toBe(false);
    expect(podeAcessarFicha({ ...token, visible: false }, "jogador-1",
      { id: "jogador-1", papel: "PLAYER" })).toBe(false);
  });
  it("ficha corrompida não quebra; sem tipo não é ficha", () => {
    expect(normalizarFicha(undefined)).toBeNull();
    expect(normalizarFicha({ tipo: "outro" })).toBeNull();
    const f = normalizarFicha({
      tipo: "ameaca", categoria: "chefe", nivel: 99, xp: -5,
      atributos: { FOR: 99 }, riquezas: { 2: "d20" },
      talentos: [{ nome: "X" }], exaustao: 3,
    });
    expect(f?.nivel).toBe(12);
    expect(f?.xp).toBe(0);
    expect(f?.atributos.FOR).toBe(4);
    expect(f?.riquezas[2]).toBe("—");
    expect(f?.exaustao).toBe(3);
  });
});

import {
  detectarCopiasFicha, nomeBaseFicha, nomeCopiaFicha, normalizarNotas,
} from "./ficha";

describe("v0.10.0: duplicar token com ficha", () => {
  const fichaLobo = (): Ficha => normalizarFicha({
    tipo: "ameaca", categoria: "comum", nivel: 1,
    id: "ficha-lobo", tokenId: "tok-lobo",
    ancestralidade: "Humano", origem: "Isolamento Selvagem",
    profissao: "Caçador",
    talentos: [{ id: "t1", nome: "Mordida", texto: "segura" }],
    notas: [{ id: "n1", titulo: "Matilha", texto: "caça em grupo" }],
  })!;
  const token = (tokenId: string, nome: string, ficha: Ficha, modificadoEm: string) =>
    ({ tokenId, nome, ficha, modificadoEm });

  it("nome da cópia ganha o próximo número livre: Lobo 2, Lobo 3", () => {
    expect(nomeBaseFicha("Lobo 3")).toBe("Lobo");
    expect(nomeCopiaFicha("Lobo", ["Lobo"])).toBe("Lobo 2");
    expect(nomeCopiaFicha("Lobo", ["Lobo", "Lobo 2"])).toBe("Lobo 3");
    expect(nomeCopiaFicha("Lobo 2", ["Lobo", "Lobo 2", "Lobo 4"])).toBe("Lobo 3");
    expect(nomeCopiaFicha("Ranger", ["Lobo", "Lobo 2"])).toBe("Ranger 2");
  });

  it("cópia vira entidade diferente; original intocado, sem loop", () => {
    const original = fichaLobo();
    const copia = fichaLobo(); // metadados copiados: mesmo id
    const detectadas = detectarCopiasFicha([
      token("tok-lobo", "Lobo", original, "2026-12-24T10:00:00Z"),
      token("tok-copia", "Lobo", copia, "2026-12-24T11:00:00Z"),
    ]);
    expect(detectadas).toHaveLength(1);
    expect(detectadas[0].tokenId).toBe("tok-copia");
    expect(detectadas[0].nome).toBe("Lobo 2");
    expect(detectadas[0].ficha.id).not.toBe(original.id);
    expect(detectadas[0].ficha.tokenId).toBe("tok-copia");
    // Ids internos novos: editar uma não afeta a outra.
    expect(detectadas[0].ficha.talentos[0].id).not.toBe("t1");
    expect(detectadas[0].ficha.notas[0].id).not.toBe("n1");
    expect(detectadas[0].ficha.talentos[0].nome).toBe("Mordida");
    // Depois do clone, ids diferem: nada detectado de novo.
    expect(detectarCopiasFicha([
      token("tok-lobo", "Lobo", original, "2026-12-24T10:00:00Z"),
      token("tok-copia", "Lobo 2", detectadas[0].ficha, "2026-12-24T11:00:00Z"),
    ])).toEqual([]);
  });

  it("duas cópias de uma vez numeram em sequência; sem id não renomeia", () => {
    const detectadas = detectarCopiasFicha([
      token("tok-lobo", "Lobo", fichaLobo(), "2026-12-24T10:00:00Z"),
      token("tok-c1", "Lobo", fichaLobo(), "2026-12-24T11:00:00Z"),
      token("tok-c2", "Lobo", fichaLobo(), "2026-12-24T12:00:00Z"),
    ]);
    expect(detectadas.map((d) => d.nome)).toEqual(["Lobo 2", "Lobo 3"]);
    const semId = { ...fichaLobo(), id: "", tokenId: "" };
    expect(detectarCopiasFicha([
      token("a", "Lobo", semId, "2026-12-24T10:00:00Z"),
      token("b", "Lobo", { ...semId }, "2026-12-24T11:00:00Z"),
    ])).toEqual([]);
  });
});

describe("v0.10.0: notas em lista, RP e descrição persistem", () => {
  it("nota antiga de texto único migra sem perda", () => {
    expect(normalizarNotas("lembrar do mapa")).toEqual([
      expect.objectContaining({ titulo: "Nota", texto: "lembrar do mapa" })]);
    expect(normalizarNotas("")).toEqual([]);
    expect(normalizarNotas([{ titulo: "A", texto: "b" }])).toEqual([
      expect.objectContaining({ titulo: "A", texto: "b" })]);
    const ficha = normalizarFicha({
      tipo: "jogador", notas: "texto velho da ficha",
    })!;
    expect(ficha.notas[0].texto).toBe("texto velho da ficha");
  });

  it("RP por característica e descrição de equipamento sobrevivem", () => {
    const ficha = normalizarFicha({
      tipo: "jogador",
      rp: { ancestralidade: "barba trançada", origem: "sotaque do porto",
        profissao: "mãos de ferreiro" },
      equipamentos: [{ nome: "Espada", descricao: "lâmina lascada" }],
      notas: [{ titulo: "Segredo", texto: "não contar" }],
    })!;
    expect(ficha.rp.ancestralidade).toBe("barba trançada");
    expect(ficha.rp.origem).toBe("sotaque do porto");
    expect(ficha.rp.profissao).toBe("mãos de ferreiro");
    expect(ficha.equipamentos[0].descricao).toBe("lâmina lascada");
    // Ida e volta pelos metadados (JSON) sem perder nada.
    const relida = normalizarFicha(JSON.parse(JSON.stringify(ficha)))!;
    expect(relida.rp).toEqual(ficha.rp);
    expect(relida.equipamentos[0].descricao).toBe("lâmina lascada");
    expect(relida.notas[0]).toMatchObject({ titulo: "Segredo", texto: "não contar" });
  });

  it("ficha antiga sem RP/descrição ganha campos vazios", () => {
    const ficha = normalizarFicha({
      tipo: "jogador", equipamentos: [{ nome: "Corda" }],
    })!;
    expect(ficha.rp).toEqual({ ancestralidade: "", origem: "", profissao: "" });
    expect(ficha.equipamentos[0].descricao).toBe("");
  });
});

describe("v0.11.3: pré-checagem de cópias sem normalizar", () => {
  it("ids únicos e presentes = nada a tratar", () => {
    expect(fichasPrecisamTratarCopias([
      { tipo: "jogador", id: "f1" }, { tipo: "ameaca", id: "f2" },
    ])).toBe(false);
    expect(fichasPrecisamTratarCopias([])).toBe(false);
  });

  it("ficha válida sem id ou id repetido = tratar", () => {
    expect(fichasPrecisamTratarCopias([{ tipo: "jogador" }])).toBe(true);
    expect(fichasPrecisamTratarCopias([{ tipo: "ameaca", id: "" }])).toBe(true);
    expect(fichasPrecisamTratarCopias([
      { tipo: "jogador", id: "f1" }, { tipo: "jogador", id: "f1" },
    ])).toBe(true);
  });

  it("malformada não conta (normaliza para null, nunca escreve)", () => {
    expect(fichasPrecisamTratarCopias([
      { tipo: "outro" }, null, "texto", { tipo: "jogador", id: "f1" },
      { tipo: "outro", id: "f1" },
    ])).toBe(false);
  });
});

describe("metadados enxutos (varredura P9/P2, v0.12.4)", () => {
  it("compactar omite vazios/padrões e a leitura repõe tudo", () => {
    const ficha = fichaDaCriacao({
      tipo: "jogador", categoria: null, nivel: 1,
      ancestralidade: "Humano", origem: "Nômade", profissao: "Caçador",
      atributos: attrs({ FOR: 2 }), pontosPv: 0, pontosPm: 0, kit: 0,
    });
    ficha.id = "f1"; ficha.tokenId = "t1";
    const compacta = compactarFicha(ficha);
    expect(compacta).not.toHaveProperty("categoria");
    expect(compacta).not.toHaveProperty("xp");
    expect(compacta).not.toHaveProperty("exaustao");
    expect(compacta).not.toHaveProperty("notas");
    expect(compacta).not.toHaveProperty("rp");
    expect(compacta.atributos).toEqual({ FOR: 2 });
    expect(compacta.riquezas).toEqual({ 2: "d4" });
    expect(JSON.stringify(compacta).length)
      .toBeLessThan(JSON.stringify(ficha).length);
    // Ida-e-volta sem perda, ids internos preservados.
    expect(normalizarFicha(compacta)).toEqual(ficha);
  });

  it("ficha cheia também faz ida-e-volta", () => {
    const ficha: Ficha = {
      versao: 1, id: "f9", tokenId: "t9", tipo: "ameaca",
      categoria: "elite", nivel: 3, xp: 4, ancestralidade: "Orc",
      origem: "", profissao: "Mercenário",
      atributos: attrs({ FOR: 2, INT: -1 }), exaustao: 2, vantagem: 2, desvantagem: 1, condicoes: [], bloqueiosRestantes: { item: 1, talento: 0 },
      talentos: [{ id: "tal1", nome: "Golpe", texto: "texto" },
        { id: "tal2", nome: "", texto: "" }],
      equipamentos: [{ id: "eq1", nome: "Espada", descricao: "" }],
      riquezas: { 1: "—", 2: "d6", 3: "—", 4: "d10", 5: "—" },
      notas: [{ id: "n1", titulo: "", texto: "lembrete" }],
      rp: { ancestralidade: "rp a", origem: "", profissao: "" },
    };
    expect(normalizarFicha(compactarFicha(ficha))).toEqual(ficha);
  });

  it("tipo cru sem normalizar: mesma validade da normalização", () => {
    expect(tipoFichaCru({ tipo: "jogador" })).toBe("jogador");
    expect(tipoFichaCru({ tipo: "ameaca" })).toBe("ameaca");
    expect(tipoFichaCru({ tipo: "outro" })).toBeNull();
    expect(tipoFichaCru(null)).toBeNull();
    expect(tipoFichaCru("jogador")).toBeNull();
    expect(tipoFichaCru(undefined)).toBeNull();
  });
});

describe("0.0.11: ficha segue a seleção", () => {
  const acessiveis = ["a", "b", "c"];
  it("um token selecionado troca a ficha para a dele", () => {
    expect(tokenFichaSeguindoSelecao("a", ["b"], acessiveis)).toBe("b");
    expect(tokenFichaSeguindoSelecao(null, ["c"], acessiveis)).toBe("c");
  });
  it("grupo ou vazio mantém a última, sem conflito", () => {
    expect(tokenFichaSeguindoSelecao("b", ["a", "c"], acessiveis)).toBe("b");
    expect(tokenFichaSeguindoSelecao("b", [], acessiveis)).toBe("b");
    expect(tokenFichaSeguindoSelecao("b", undefined, acessiveis)).toBe("b");
  });
  it("selecionar inacessível não dá acesso; última sumida cai no primeiro", () => {
    expect(tokenFichaSeguindoSelecao("a", ["alheio"], acessiveis)).toBe("a");
    expect(tokenFichaSeguindoSelecao("sumiu", ["a", "b"], acessiveis)).toBe("a");
    expect(tokenFichaSeguindoSelecao("sumiu", [], [])).toBeNull();
  });
});

describe("guia Dados é o menu completo do token da ficha", () => {
  const comFicha = ["a", "b", "c"];
  it("selecionar um token acessível com ficha troca o contexto", () => {
    expect(tokenDadosSeguindoSelecao("a", ["b"], comFicha)).toBe("b");
  });
  it("grupo/vazio mantém o token fixado da ficha (painel desseleciona)", () => {
    expect(tokenDadosSeguindoSelecao("b", ["a", "c"], comFicha)).toBe("b");
    expect(tokenDadosSeguindoSelecao("b", [], comFicha)).toBe("b");
    expect(tokenDadosSeguindoSelecao("b", undefined, comFicha)).toBe("b");
  });
  it("sem fixado válido, primeiro acessível com ficha", () => {
    expect(tokenDadosSeguindoSelecao(null, [], comFicha)).toBe("a");
    expect(tokenDadosSeguindoSelecao("sumiu", [], comFicha)).toBe("a");
    expect(tokenDadosSeguindoSelecao("alheio", ["alheio"], comFicha))
      .toBe("a");
  });
  it("só sem nenhum token com ficha acessível é rolagem avulsa", () => {
    expect(tokenDadosSeguindoSelecao("a", ["a"], [])).toBeNull();
    expect(tokenDadosSeguindoSelecao(null, undefined, [])).toBeNull();
  });
});

describe("v0.13.1: Ameaça é só do mestre; ficha tem teto", () => {
  const token = { id: "t1", createdUserId: "jogador1", visible: true };
  const jogador = { papel: "PLAYER" as const, id: "jogador1" };
  const mestre = { papel: "GM" as const, id: "gm" };
  it("Ameaça: só dono atribuído pelo mestre acessa (P0 5 + v0.14.1)", () => {
    // Dono explícito (seletor Dono) acessa só aquela Ameaça.
    expect(podeAcessarFicha(token, "jogador1", jogador, "ameaca"))
      .toBe(true);
    // Sem dono atribuído: criador não acessa; outro jogador também não.
    expect(podeAcessarFicha(token, null, jogador, "ameaca")).toBe(false);
    expect(podeAcessarFicha(token, "outro", jogador, "ameaca")).toBe(false);
    // Oculta: nem o dono atribuído.
    expect(podeAcessarFicha({ ...token, visible: false },
      "jogador1", jogador, "ameaca")).toBe(false);
    expect(podeAcessarFicha(token, "jogador1", jogador, "jogador"))
      .toBe(true);
    expect(podeAcessarFicha(token, null, mestre, "ameaca")).toBe(true);
    expect(podeAcessarFicha({ ...token, visible: false },
      "jogador1", jogador, "jogador")).toBe(false);
  });
  it("jogador só cria Jogador N1; mestre cria Ameaça (P0 4)", () => {
    const base = { categoria: null, ancestralidade: "Humano",
      origem: "", profissao: "", atributos: attrs({ FOR: 2 }) };
    expect(criacaoPermitidaParaPapel(
      { ...base, tipo: "jogador", nivel: 1 }, "PLAYER")).toBe(true);
    expect(criacaoPermitidaParaPapel(
      { ...base, tipo: "ameaca", nivel: 12 }, "PLAYER")).toBe(false);
    expect(criacaoPermitidaParaPapel(
      { ...base, tipo: "jogador", nivel: 12 }, "PLAYER")).toBe(false);
    expect(criacaoPermitidaParaPapel(
      { ...base, tipo: "ameaca", nivel: 12 }, "GM")).toBe(true);
  });
  it("prepararFichaParaGravar corta lista/texto e avisa (P1 19)", () => {
    const ficha = fichaDaCriacao({
      tipo: "jogador", categoria: null, nivel: 1,
      ancestralidade: "Humano", origem: "", profissao: "",
      atributos: attrs({ FOR: 2 }),
    });
    const normal = prepararFichaParaGravar(ficha)!;
    expect(normal.truncou).toBe(false);
    const gigante: Ficha = { ...ficha,
      talentos: Array.from({ length: MAX_TALENTOS + 40 }, (_, i) => ({
        id: `t${i}`, nome: "x".repeat(500),
        texto: "y".repeat(MAX_TEXTO_LONGO + 9000), nivel: 1,
      })),
    };
    const cortada = prepararFichaParaGravar(gigante)!;
    expect(cortada.truncou).toBe(true);
    expect(cortada.ficha.talentos).toHaveLength(MAX_TALENTOS);
    expect(cortada.ficha.talentos[0].texto.length)
      .toBeLessThanOrEqual(MAX_TEXTO_LONGO);
    expect(JSON.stringify(cortada.ficha).length)
      .toBeLessThanOrEqual(512 * 1024);
  });
});

describe("cargas de vantagem/desvantagem (Mestre, 2026-12-29)", () => {
  it("acumulam até +4 e coexistem; booleano antigo migra p/ 1", () => {
    expect(normalizarCargasEfeito(true)).toBe(1);
    expect(normalizarCargasEfeito(9)).toBe(4);
    expect(normalizarCargasEfeito(-2)).toBe(0);
    let f = { vantagem: 3, desvantagem: 1 };
    f = aplicarCargaEfeito(f, "vantagem");
    expect(f).toEqual({ vantagem: 4, desvantagem: 1 });
    f = aplicarCargaEfeito(f, "vantagem");
    expect(f.vantagem).toBe(4);
    // Crítico impondo desvantagem de novo aumenta o valor.
    f = aplicarCargaEfeito(f, "desvantagem");
    expect(f).toEqual({ vantagem: 4, desvantagem: 2 });
  });

  it("menu aplica só a diferença: 2V+1D = vantagem, 1x1 anula", () => {
    expect(efeitoLiquidoTeste(2, 1)).toBe("vantagem");
    expect(efeitoLiquidoTeste(1, 2)).toBe("desvantagem");
    expect(efeitoLiquidoTeste(2, 2)).toBeNull();
    expect(efeitoLiquidoTeste(0, 0)).toBeNull();
  });

  it("Teste consome 1 do dominante; iguais reduzem juntos até sumir", () => {
    expect(consumirCargasAposTeste({ vantagem: 2, desvantagem: 1 }))
      .toEqual({ vantagem: 1, desvantagem: 1, consumiu: true });
    expect(consumirCargasAposTeste({ vantagem: 1, desvantagem: 1 }))
      .toEqual({ vantagem: 0, desvantagem: 0, consumiu: true });
    expect(consumirCargasAposTeste({ vantagem: 0, desvantagem: 3 }))
      .toEqual({ vantagem: 0, desvantagem: 2, consumiu: true });
    expect(consumirCargasAposTeste({ vantagem: 0, desvantagem: 0 }))
      .toEqual({ vantagem: 0, desvantagem: 0, consumiu: false });
  });

  it("ficha antiga com os dois booleanos mantém os dois lados", () => {
    const f = normalizarFicha({
      tipo: "jogador", vantagem: true, desvantagem: true,
    });
    expect(f?.vantagem).toBe(1);
    expect(f?.desvantagem).toBe(1);
  });
});
