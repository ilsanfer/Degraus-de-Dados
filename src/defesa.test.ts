import { describe, expect, it } from "vitest";
import {
  avisoTurno, capacidadeBloqueios, consumirBloqueioGratuito,
  criticoDoAutor, devoAbrirDefesaRemota, ehAtaqueComDefesa,
  quemEscolheDefesa,
  renovarBloqueios, restantesBloqueios,
} from "./defesa";
import { CASAS_PADRAO, contaCasas, fraseCasas } from "./talentos";
import { montarSelosCondicoes, temSelosCondicao } from "./selos-condicoes";
import type { Combate } from "./iniciativa";

const fichaCom = (extra: Record<string, unknown> = {}) => ({
  equipamentos: [
    { id: "e1", nome: "Escudo leve", descricao: "",
      macro: { ataque: "sem", alcance: "curto", danoFaces: 0,
        bloqueioFaces: 6, bloqueiosGratuitos: 1 } },
  ],
  talentos: [],
  ...extra,
});

describe("bloqueios gratuitos v1.10 (contador e fontes)", () => {
  it("escudo leve 1, pesado 2; dois escudos não somam", () => {
    expect(capacidadeBloqueios(fichaCom())).toEqual(
      { item: 1, talento: 0, total: 1 });
    const pesado = fichaCom({ equipamentos: [
      { macro: { bloqueiosGratuitos: 1 } },
      { macro: { bloqueiosGratuitos: 2 } },
    ] });
    expect(capacidadeBloqueios(pesado).item).toBe(2);
  });

  it("talento fornece: casas somam, 1 PM por bloqueio na construção", () => {
    const casas = { ...CASAS_PADRAO, bloqueiosGratuitos: 1 };
    expect(contaCasas(casas)).toMatchObject(
      { bloqueios: 1, custo: 1, dentroDoTeto: true });
    expect(contaCasas({ ...casas, bloqueiosGratuitos: 2 }).custo).toBe(2);
    expect(fraseCasas("Guarda", casas))
      .toContain("fornece 1 bloqueio(s) gratuito(s) por turno");
    const ficha = fichaCom({ talentos: [
      { casas: { bloqueiosGratuitos: 2 } },
      { casas: { bloqueiosGratuitos: 1 } },
      { nome: "sem casas" },
    ] });
    expect(capacidadeBloqueios(ficha)).toEqual(
      { item: 1, talento: 3, total: 4 });
  });

  it("sem contador guardado = cheio; guardado limita à capacidade", () => {
    expect(restantesBloqueios(fichaCom())).toEqual(
      { item: 1, talento: 0 });
    expect(restantesBloqueios(fichaCom({
      bloqueiosRestantes: { item: 9, talento: 9 },
    }))).toEqual({ item: 1, talento: 0 });
    expect(restantesBloqueios(fichaCom({
      bloqueiosRestantes: { item: 0, talento: 0 },
    }))).toEqual({ item: 0, talento: 0 });
    expect(restantesBloqueios(null)).toEqual({ item: 0, talento: 0 });
    expect(restantesBloqueios({ bloqueiosRestantes: "x" }))
      .toEqual({ item: 0, talento: 0 });
  });

  it("gasto consome item primeiro, depois talento, depois nada", () => {
    let r = { item: 1, talento: 2 };
    let consumo = consumirBloqueioGratuito(r);
    expect(consumo.fonte).toBe("item");
    r = consumo.restantes;
    expect(r).toEqual({ item: 0, talento: 2 });
    consumo = consumirBloqueioGratuito(r);
    expect(consumo.fonte).toBe("talento");
    r = consumirBloqueioGratuito(consumo.restantes).restantes;
    expect(r).toEqual({ item: 0, talento: 0 });
    expect(consumirBloqueioGratuito(r))
      .toEqual({ restantes: r, fonte: null });
  });

  it("renovação volta à capacidade (início do turno do defensor)", () => {
    const ficha = fichaCom({
      talentos: [{ casas: { bloqueiosGratuitos: 2 } }],
      bloqueiosRestantes: { item: 0, talento: 1 },
    });
    expect(renovarBloqueios(ficha)).toEqual({ item: 1, talento: 2 });
  });

  it("selo de restantes: cinza item, azul talento, número sempre", () => {
    const ficha = fichaCom({
      talentos: [{ casas: { bloqueiosGratuitos: 2 } }],
    });
    const selos = montarSelosCondicoes(ficha);
    expect(selos.map((s) => [s.chave, s.cor, s.nivel, s.numeroSempre]))
      .toEqual([
        ["bloqueio-item", "#9aa7b4", 1, true],
        ["bloqueio-talento", "#4da3ff", 2, true],
      ]);
    expect(temSelosCondicao(ficha)).toBe(true);
    // Esgotado não desenha selo.
    const esgotada = fichaCom({
      bloqueiosRestantes: { item: 0, talento: 0 },
    });
    expect(montarSelosCondicoes(esgotada)).toEqual([]);
    expect(temSelosCondicao(esgotada)).toBe(false);
    // Condições vêm antes na sequência de posições.
    const comCondicao = fichaCom({ condicoes: [
      { nome: "Congelado", gravidade: "leve" },
    ] });
    expect(montarSelosCondicoes(comCondicao).map((s) => s.chave))
      .toEqual(["congelado", "bloqueio-item"]);
  });
});

describe("alvo escolhe a defesa (cliente do alvo)", () => {
  const base = { euId: "eu", souMestre: false,
    donoPresente: true, donoEhMestre: false };
  it("dono neste cliente pergunta local", () => {
    expect(quemEscolheDefesa({ ...base, donoId: "eu" }))
      .toEqual({ local: true, destinatarioId: "eu" });
  });
  it("dono jogador em outro cliente recebe o pedido", () => {
    expect(quemEscolheDefesa({ ...base, donoId: "outro" }))
      .toEqual({ local: false, destinatarioId: "outro" });
  });
  it("sem dono jogador, o mestre escolhe onde estiver", () => {
    expect(quemEscolheDefesa({ ...base, donoId: null }))
      .toEqual({ local: false, destinatarioId: null });
    expect(quemEscolheDefesa(
      { ...base, donoId: null, souMestre: true }))
      .toEqual({ local: true, destinatarioId: null });
    // Dono fora da sala: cai para o mestre, não trava a fila.
    expect(quemEscolheDefesa(
      { ...base, donoId: "ausente", donoPresente: false }))
      .toEqual({ local: false, destinatarioId: null });
    // Token do mestre com dono gravado: mestre escolhe.
    expect(quemEscolheDefesa(
      { ...base, donoId: "gm", donoEhMestre: true, souMestre: true }))
      .toEqual({ local: true, destinatarioId: null });
  });
  it("só o destinatário abre a pergunta remota", () => {
    expect(devoAbrirDefesaRemota(
      { destinatarioId: "eu", euId: "eu", souMestre: false })).toBe(true);
    expect(devoAbrirDefesaRemota(
      { destinatarioId: "outro", euId: "eu", souMestre: true })).toBe(false);
    expect(devoAbrirDefesaRemota(
      { destinatarioId: null, euId: "eu", souMestre: true })).toBe(true);
    expect(devoAbrirDefesaRemota(
      { destinatarioId: null, euId: "eu", souMestre: false })).toBe(false);
  });
});

describe("crítico do autor e turno que só avisa", () => {
  it("casas: falha crítica do alvo é o crítico do autor", () => {
    expect(criticoDoAutor({ contexto: "casas",
      grau: "falha-critica", alvoTipo: "ameacas" })).toBe(true);
    expect(criticoDoAutor({ contexto: "casas",
      grau: "sucesso-critico", alvoTipo: "ameacas" })).toBe(false);
    expect(criticoDoAutor({ contexto: "casas",
      grau: "falha-critica", alvoTipo: "si" })).toBe(false);
    expect(criticoDoAutor({ contexto: "casas", grau: "falha" }))
      .toBe(false);
  });
  it("item: sucesso crítico do autor pergunta", () => {
    expect(criticoDoAutor({ contexto: "item",
      grau: "sucesso-critico" })).toBe(true);
    expect(criticoDoAutor({ contexto: "item",
      grau: "falha-critica" })).toBe(false);
  });

  const combate = (agindoId: string | null): Combate => ({
    versao: 1, revisao: 1, historico: [], pilha: [],
    fase: "combate", rodada: 1, detentor: "aliados", agindoId,
    participantes: [
      { tokenId: "a1", grupo: "aliados", agiu: false },
      { tokenId: "a2", grupo: "aliados", agiu: false },
      { tokenId: "m1", grupo: "ameacas", agiu: false },
    ],
    logMesaId: "", logSessaoId: "",
  } as Combate);
  it("própria fora do turno avisa; no turno, não", () => {
    expect(avisoTurno(combate("a2"), "a1", "propria"))
      .toContain("Fora do próprio turno");
    expect(avisoTurno(combate("a1"), "a1", "propria")).toBeNull();
    expect(avisoTurno(combate(null), "a1", "propria")).toBeNull();
    expect(avisoTurno(combate("a1"), "m1", "propria"))
      .toContain("Fora do próprio turno");
  });
  it("reação dentro do turno avisa; fora, não; sem combate, não", () => {
    expect(avisoTurno(combate("a1"), "a1", "reacao"))
      .toContain("Reação no próprio turno");
    expect(avisoTurno(combate("a2"), "a1", "reacao")).toBeNull();
    expect(avisoTurno(null, "a1", "propria")).toBeNull();
    expect(avisoTurno(
      { ...combate("a2"), fase: "preparando" }, "a1", "propria"))
      .toBeNull();
  });
});

describe("item sem dano não pede defesa (auditoria)", () => {
  it("só teste vinculado a dano pergunta esquiva/bloqueio", () => {
    expect(ehAtaqueComDefesa(
      { contexto: "item", danoFaces: 0 })).toBe(false);
    expect(ehAtaqueComDefesa(
      { contexto: "item", danoFaces: 8 })).toBe(true);
    expect(ehAtaqueComDefesa({ contexto: "casas", danoFaces: 6,
      atributo: "FOR", alvoTipo: "ameacas" })).toBe(true);
    expect(ehAtaqueComDefesa({ contexto: "casas", danoFaces: 0,
      atributo: "FOR", alvoTipo: "ameacas" })).toBe(false);
    expect(ehAtaqueComDefesa({ contexto: "casas", danoFaces: 6,
      atributo: "sem-teste", alvoTipo: "ameacas" })).toBe(false);
    expect(ehAtaqueComDefesa({ contexto: "casas", danoFaces: 6,
      atributo: "FOR", alvoTipo: "si" })).toBe(false);
  });
});
