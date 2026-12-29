import { describe, expect, it } from "vitest";
import {
  CASAS_PADRAO, EFEITO_SECUNDARIO_PADRAO, condicaoExpirou, contaCasas,
  dentroDoAlcance, distanciaQuadrados, efeitoSecundarioDispara,
  fragmentoEfeitoSecundario, fraseCasas, nivelCondicao,
  normalizarCasas, normalizarCondicoes, podeSalvarCasas,
  precoEfeitoSecundario, rotuloAcaoCasas, rotuloAlcance,
  sucessoDoAutor, tetoDoNivel,
  type CasasTalento, type EfeitoSecundario,
} from "./talentos";
import { compactarFicha, fichaDaCriacao, normalizarFicha } from "./ficha";

const lanca: CasasTalento = { ...CASAS_PADRAO, alvoTipo: "ameacas",
  atributo: "DES", danoFaces: 6, condicao: "leve",
  duracao: "proximo-turno" };

describe("casas do talento (v0.15.0)", () => {
  it("padrão do macro é o da captura do Mestre (0 PM)", () => {
    expect(CASAS_PADRAO).toMatchObject({ nivel: 1, quando: "propria",
      alcance: "curto", alvoTipo: "si", alvoNumero: 1,
      atributo: "sem-teste", danoFaces: 0, condicao: "sem",
      efeito: "nenhum", ajustePm: 0, duracao: "instantanea" });
    expect(contaCasas(CASAS_PADRAO)).toMatchObject(
      { custo: 0, teto: 3, dentroDoTeto: true });
  });

  it("Lança de Gelo: d6 2 + condição leve 1 = 3 PM, teto N1–4", () => {
    const conta = contaCasas(lanca);
    expect(conta).toMatchObject({ dano: 2, condicao: 1, alcance: 0,
      alvos: 0, custo: 3, teto: 3, dentroDoTeto: true });
    expect(fraseCasas("Lança de Gelo", lanca)).toContain("1 PA, 3 PM");
    expect(fraseCasas("Lança de Gelo", lanca)).toContain("testa(m) DES");
  });

  it("teto por faixa do N: 3/5/7", () => {
    expect([1, 4, 5, 8, 9, 12].map(tetoDoNivel))
      .toEqual([3, 3, 5, 5, 7, 7]);
  });

  it("acima do teto não salva", () => {
    const cara = { ...lanca, danoFaces: 12, condicao: "grave" as const };
    expect(contaCasas(cara).custo).toBe(8);
    expect(podeSalvarCasas(cara)).toBe(false);
    expect(podeSalvarCasas({ ...cara, nivel: 12 })).toBe(false);
    expect(podeSalvarCasas({ ...lanca, danoFaces: 8 })).toBe(false);
    expect(podeSalvarCasas(lanca)).toBe(true);
  });

  it("sem condição: frase não menciona condição leve", () => {
    const sem = { ...lanca, condicao: "sem" as const };
    expect(fraseCasas("Lança", sem)).not.toContain("condição");
    expect(contaCasas(sem).condicao).toBe(0);
  });

  it("sem dano e sem condição custa só alcance/alvos", () => {
    const sem = { ...lanca, danoFaces: 0, condicao: "sem" as const };
    expect(contaCasas(sem).custo).toBe(0);
    expect(contaCasas({ ...sem, alcance: "longo", alvoNumero: 3 }).custo)
      .toBe(4);
    expect(fraseCasas("Sopro", sem)).toContain("nenhum efeito");
  });

  it("tipo + número separados: custo recalcula com número", () => {
    expect(contaCasas({ ...lanca, alvoTipo: "si", alcance: "longo" }).custo)
      .toBe(3);
    expect(contaCasas({ ...lanca, alvoTipo: "aliados", alcance: "medio" }).custo)
      .toBe(4);
    expect(contaCasas({ ...lanca, alvoTipo: "aliados", alvoNumero: 3 }).custo)
      .toBe(5);
    expect(contaCasas({ ...lanca, alvoTipo: "ameacas", alvoNumero: 4 }).custo)
      .toBe(6);
    expect(fraseCasas("Bênção", { ...lanca, alvoTipo: "aliados", alvoNumero: 2 }))
      .toContain("2 aliado(s)");
    expect(fraseCasas("Foco", { ...lanca, alvoTipo: "si" }))
      .toContain("em si testa");
    // Legado migra: aliado -> aliados/1, 3 -> ameaças/3.
    expect(normalizarCasas({ ...lanca, alvoTipo: undefined, alvoNumero: undefined, alvos: "aliado" }))
      .toMatchObject({ alvoTipo: "aliados", alvoNumero: 1 });
    expect(normalizarCasas({ ...lanca, alvoTipo: undefined, alvoNumero: undefined, alvos: 3 }))
      .toMatchObject({ alvoTipo: "ameacas", alvoNumero: 3 });
  });

  it("sem teste: frase direta, sem se falhar", () => {
    const sem = { ...lanca, atributo: "sem-teste" as const };
    expect(fraseCasas("Toque", sem)).toContain("sem teste");
    expect(fraseCasas("Toque", sem)).not.toContain("se falhar");
    expect(normalizarCasas(sem)?.atributo).toBe("sem-teste");
    expect(contaCasas(sem).custo).toBe(3);
  });

  it("condição personalizada guarda nome e precifica gravidade", () => {
    const casas = { ...lanca, condicao: "personalizada" as const,
      condicaoNome: "Congelado", gravidade: "media" as const };
    expect(contaCasas(casas).condicao).toBe(2);
    expect(fraseCasas("Gelo", casas)).toContain("fica Congelado");
    expect(normalizarCasas(casas)?.condicaoNome).toBe("Congelado");
  });

  it("vantagem/desvantagem custam +1 PM (tabela da pesquisa)", () => {
    expect(contaCasas({ ...lanca, efeito: "vantagem" }).custo).toBe(4);
    expect(contaCasas({ ...lanca, efeito: "desvantagem" }).efeito).toBe(1);
    expect(fraseCasas("Bênção", { ...lanca, efeito: "vantagem" }))
      .toContain("fica com vantagem");
    expect(contaCasas({ ...lanca, ajustePm: 2 }).custo).toBe(5);
    expect(contaCasas({ ...lanca, ajustePm: -2 }).custo).toBe(1);
    expect(contaCasas({ ...lanca, ajustePm: -5 }).custo).toBe(0);
    // Ajuste PM é a única exceção ao teto (Mestre).
    expect(contaCasas({ ...lanca, ajustePm: 1 }).dentroDoTeto).toBe(true);
    expect(podeSalvarCasas({ ...lanca, ajustePm: 5 })).toBe(true);
    expect(podeSalvarCasas({ ...lanca, danoFaces: 8, ajustePm: 1 }))
      .toBe(false);
    expect(fraseCasas("Lança", { ...lanca, ajustePm: -1 })).toContain("2 PM");
    expect(normalizarCasas({ ...lanca, ajustePm: 99 })?.ajustePm).toBe(5);
    expect(normalizarCasas({ ...lanca, efeito: "x" })?.efeito)
      .toBe("nenhum");
  });

  it("legado caixa de texto não migra para efeito secundário", () => {
    // Mestre (v0.15.4): caixa de texto não — outro menu de
    // macro. O legado segundaParte/texto vira nenhum.
    const sec = { ...lanca, nivel: 9, segundaParte: "secundaria",
      segundaParteTexto: "empurra 1 quadrado" };
    const norm = normalizarCasas(sec)!;
    expect(norm.efeitoSecundario).toBeNull();
    expect(contaCasas(norm).efeitoSecundario).toBe(0);
    expect(fraseCasas("Lança", norm)).not.toContain("empurra");
  });

  it("duração instantânea e início do próximo turno na frase", () => {
    expect(fraseCasas("X", { ...lanca, duracao: "instantanea" }))
      .toContain("instantânea");
    expect(fraseCasas("X", lanca))
      .toContain("até o início do próximo turno");
    expect(fraseCasas("X", lanca)).not.toContain("do alvo");
  });

  it("iniciativa do autor: alvo falhar mantém, sucesso entrega", () => {
    expect(sucessoDoAutor(1, false)).toBe(true);
    expect(sucessoDoAutor(1, true)).toBe(false);
    expect(sucessoDoAutor("aliados", false)).toBe(true);
    expect(sucessoDoAutor("aliados", true)).toBe(false);
    expect(sucessoDoAutor("si", true)).toBe(true);
    expect(sucessoDoAutor("si", false)).toBe(false);
  });

  it("Quando 2 PA: normaliza, rotula e fraseia", () => {
    const dois = { ...lanca, quando: "propria-2pa" as const };
    expect(normalizarCasas(dois)?.quando).toBe("propria-2pa");
    expect(rotuloAcaoCasas("propria-2pa")).toBe("2 PA");
    expect(fraseCasas("Golpe", dois)).toContain("2 PA, 3 PM");
  });

  it("alcance impede nos três: curto 6q, médio 12q, longo 18q", () => {
    expect(dentroDoAlcance("curto", 6)).toBe(true);
    expect(dentroDoAlcance("curto", 7)).toBe(false);
    expect(dentroDoAlcance("medio", 12)).toBe(true);
    expect(dentroDoAlcance("medio", 13)).toBe(false);
    expect(dentroDoAlcance("longo", 18)).toBe(true);
    expect(dentroDoAlcance("longo", 19)).toBe(false);
    expect(rotuloAlcance("medio")).toBe("médio (até 12q)");
    expect(rotuloAlcance("longo")).toBe("longo (até 18q)");
    expect(fraseCasas("Lança", { ...lanca, alcance: "medio" }))
      .toContain("alcance médio (até 12q)");
    expect(distanciaQuadrados({ x: 0, y: 0 }, { x: 300, y: 400 }, 100))
      .toBe(5);
  });

  it("condição expira no início do próximo turno, não no atual", () => {
    const base = { id: "c1", nome: "Congelado", gravidade: "leve" as const,
      duracao: "proximo-turno" as const, fonte: "Lança",
      aplicadaRodada: 1, aplicadaAgindoId: "autor",
      autorId: "autor", autorNome: "Autor", sustentacaoPm: 0,
      aplicadaRevisao: 1, ultimaSustentacaoRevisao: -1 };
    // Expira no turno do DONO do talento, não no do alvo.
    expect(condicaoExpirou(base, 1, "alvo", "alvo")).toBe(false);
    expect(condicaoExpirou(base, 1, "autor", "alvo")).toBe(false);
    expect(condicaoExpirou(base, 2, "autor", "alvo")).toBe(true);
    expect(condicaoExpirou(
      { ...base, duracao: "manual" }, 2, "alvo", "alvo")).toBe(false);
  });

  it("casas inválidas normalizam sem quebrar; legado sem casas", () => {
    expect(normalizarCasas(null)).toBeNull();
    expect(normalizarCasas({ nivel: 99, danoFaces: 7 })?.nivel).toBe(12);
    expect(normalizarCasas({ danoFaces: 7 })?.danoFaces).toBe(0);
  });

  it("ficha guarda casas e condições na ida e volta compactada", () => {
    const ficha = fichaDaCriacao({
      tipo: "jogador", categoria: null, nivel: 1,
      ancestralidade: "Humano", origem: "Nômade", profissao: "Caçador",
      atributos: { FOR: 0, DES: 1, INT: 0, VON: 0 },
      pontosPv: 0, pontosPm: 0, kit: null,
    });
    ficha.talentos[0] = { ...ficha.talentos[0], nome: "Lança de Gelo",
      texto: "descrição mantida", casas: lanca };
    ficha.condicoes = [{ id: "c1", nome: "Congelado",
      gravidade: "leve", duracao: "sustentado", fonte: "Lança",
      aplicadaRodada: 1, aplicadaAgindoId: null,
      autorId: "autor", autorNome: "Autor", sustentacaoPm: 2,
      aplicadaRevisao: 3, ultimaSustentacaoRevisao: -1 }];
    ficha.equipamentos = [{ id: "eq1", nome: "Espada", descricao: "",
      macro: { ataque: "FOR", alcance: "curto", danoFaces: 6,
        bloqueioFaces: 6, bloqueiosGratuitos: 1 } }];
    const volta = normalizarFicha(compactarFicha(ficha))!;
    expect(volta.talentos[0].casas).toEqual(lanca);
    expect(volta.talentos[0].texto).toBe("descrição mantida");
    expect(volta.condicoes[0]).toMatchObject(
      { nome: "Congelado", autorId: "autor", sustentacaoPm: 2 });
    expect(volta.equipamentos[0].macro).toMatchObject(
      { ataque: "FOR", danoFaces: 6, bloqueioFaces: 6 });
  });
});

describe("efeito secundário — gatilho (mockup aprovado 2026-12-29)", () => {
  const principal: CasasTalento = { ...CASAS_PADRAO, nivel: 5,
    alvoTipo: "ameacas", atributo: "DES", danoFaces: 6,
    condicao: "leve", duracao: "proximo-turno" };
  const sec = (parcial: Partial<EfeitoSecundario>): EfeitoSecundario =>
    ({ ...EFEITO_SECUNDARIO_PADRAO, alvoTipo: "ameacas", ...parcial });

  it("padrão colapsado e neutro: nenhum, 0 PM", () => {
    expect(CASAS_PADRAO.efeitoSecundario).toBeNull();
    expect(EFEITO_SECUNDARIO_PADRAO).toMatchObject({
      quando: "propria", alcance: "curto", alvoTipo: "si",
      alvoNumero: 1, atributo: "sem-teste", danoFaces: 0,
      condicao: "sem", efeito: "nenhum", extra: "nenhum",
      ajustePm: 0, duracao: "instantanea" });
    expect(precoEfeitoSecundario(EFEITO_SECUNDARIO_PADRAO)).toBe(0);
    expect(fragmentoEfeitoSecundario(EFEITO_SECUNDARIO_PADRAO))
      .toContain("nenhum efeito (opções neutras)");
  });

  it("exemplos do mockup fecham a conta: 5/5, 5/5, 3/5", () => {
    // Condicional atordoa na falha crítica: principal 3 +
    // casas do secundário 1 (condição leve) + 1 = 5.
    const condicional = { ...principal, efeitoSecundario: sec({
      tipo: "condicional", disparaQuando: "alvo-falha-critica",
      condicao: "personalizada", condicaoNome: "Atordoado",
      duracao: "proximo-turno" }) };
    expect(contaCasas(condicional)).toMatchObject(
      { efeitoSecundario: 2, custo: 5, teto: 5, dentroDoTeto: true });
    // Secundário empurra: principal 3 + mover 2 = 5.
    const secundaria = { ...principal, efeitoSecundario: sec({
      tipo: "secundaria", extra: "mover" }) };
    expect(contaCasas(secundaria)).toMatchObject(
      { efeitoSecundario: 2, custo: 5, dentroDoTeto: true });
    // Atenuante desvantagem em quem usa: não desconta, 3.
    const atenuante = { ...principal, efeitoSecundario: sec({
      tipo: "atenuante", alvoTipo: "si", efeito: "desvantagem" }) };
    expect(contaCasas(atenuante)).toMatchObject(
      { efeitoSecundario: 0, custo: 3, dentroDoTeto: true });
  });

  it("frase marca o gatilho; cartão tira da frase principal", () => {
    const casas = { ...principal, efeitoSecundario: sec({
      tipo: "condicional", disparaQuando: "alvo-falha-critica",
      condicao: "personalizada", condicaoNome: "Atordoado",
      duracao: "proximo-turno" }) };
    expect(fraseCasas("Lança de Gelo", casas)).toContain(
      "se ativar o efeito secundário e se o alvo falhar crítico");
    expect(fraseCasas("Lança de Gelo", casas)).toContain("Atordoado");
    expect(fraseCasas("Lança de Gelo", casas, false))
      .not.toContain("efeito secundário");
    expect(fragmentoEfeitoSecundario(casas.efeitoSecundario))
      .toContain("1 ameaça(s) em alcance curto (até 6q), sem teste");
  });

  it("normaliza: atenuante trava em si, condicional sem teste pergunta", () => {
    const atenuante = normalizarCasas({ ...principal,
      efeitoSecundario: sec({ tipo: "atenuante",
        alvoTipo: "ameacas", alvoNumero: 4,
        disparaQuando: "alvo-falha" }) })!;
    expect(atenuante.efeitoSecundario).toMatchObject(
      { alvoTipo: "si", alvoNumero: 1, disparaQuando: "sempre" });
    const semTeste = normalizarCasas({ ...principal,
      atributo: "sem-teste",
      efeitoSecundario: sec({ tipo: "condicional",
        disparaQuando: "alvo-falha" }) })!;
    expect(semTeste.efeitoSecundario?.disparaQuando).toBe("perguntar");
    expect(normalizarCasas({ ...principal,
      efeitoSecundario: { tipo: "x" } })?.efeitoSecundario).toBeNull();
  });

  it("portão pelo grau: dispara, não cumpre ou pergunta", () => {
    const cond = sec({ tipo: "condicional",
      disparaQuando: "alvo-falha-critica" });
    expect(efeitoSecundarioDispara(cond, "falha-critica")).toBe(true);
    expect(efeitoSecundarioDispara(cond, "falha")).toBe(false);
    expect(efeitoSecundarioDispara(cond, null)).toBe(false);
    expect(efeitoSecundarioDispara(
      sec({ tipo: "condicional", disparaQuando: "perguntar" }), null))
      .toBeNull();
    expect(efeitoSecundarioDispara(sec({ tipo: "secundaria" }), null))
      .toBe(true);
    expect(efeitoSecundarioDispara(
      sec({ tipo: "atenuante", disparaQuando: "alvo-sucesso" }),
      "sucesso-critico")).toBe(true);
  });

  it("ficha guarda o efeito secundário na ida e volta", () => {
    const ficha = fichaDaCriacao({
      tipo: "jogador", categoria: null, nivel: 1,
      ancestralidade: "Humano", origem: "Nômade", profissao: "Caçador",
      atributos: { FOR: 0, DES: 1, INT: 0, VON: 0 },
      pontosPv: 0, pontosPm: 0, kit: null,
    });
    const casas = { ...principal, efeitoSecundario: sec({
      tipo: "secundaria", extra: "informacao",
      informacao: "revelar" }) };
    ficha.talentos[0] = { ...ficha.talentos[0], nome: "Lança",
      texto: "", casas };
    const volta = normalizarFicha(compactarFicha(ficha))!;
    expect(volta.talentos[0].casas).toEqual(casas);
    expect(precoEfeitoSecundario(casas.efeitoSecundario)).toBe(2);
  });
});

describe("sustentação e ajuste PM (v0.15.6)", () => {
  it("sustentado guarda PM/turno e fraseia", () => {
    const casas = { ...lanca, duracao: "sustentado" as const,
      sustentacaoPm: 2 };
    expect(normalizarCasas(casas)?.sustentacaoPm).toBe(2);
    expect(fraseCasas("Lança", casas)).toContain("sustentar 2 PM/turno");
    expect(normalizarCasas({ ...casas, sustentacaoPm: 99 })
      ?.sustentacaoPm).toBe(5);
  });
});

describe("nível numérico da condição (editor manual)", () => {
  it("sem limite superior; inválido cai na gravidade", () => {
    const [c] = normalizarCondicoes([
      { id: "c1", nome: "Sangrando", gravidade: "grave", nivel: 42 },
    ]);
    expect(c.nivel).toBe(42);
    expect(nivelCondicao(c)).toBe(42);
    expect(nivelCondicao({ gravidade: "media" })).toBe(2);
    expect(nivelCondicao({ nivel: 0, gravidade: "grave" })).toBe(3);
    const [semNivel] = normalizarCondicoes([
      { id: "c2", nome: "Cego", gravidade: "leve", nivel: -3 },
    ]);
    expect(semNivel.nivel).toBeUndefined();
  });
});
