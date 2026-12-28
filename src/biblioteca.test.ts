import { describe, expect, it } from "vitest";
import {
  filtrarBiblioteca, gradeParaCenaAtual, gravarBibliotecaLocal,
  lerArquivoBiblioteca,
  lerBibliotecaLocal, mesclarBiblioteca, normalizarEntrada,
  podeVerEntrada, prepararInvocacao, salvarEntrada,
  serializarBiblioteca, type EntradaBiblioteca,
} from "./biblioteca";
import { fichaDaCriacao } from "./ficha";

const mestre = { id: "gm", papel: "GM" as const };
const jogador = { id: "jogador-1", papel: "PLAYER" as const };

function entrada(
  nome: string, tipo: "jogador" | "ameaca" = "jogador",
  categoria: "comum" | "chefe" | null = null,
  donoId: string | null = null,
): EntradaBiblioteca {
  const ficha = fichaDaCriacao({
    tipo, categoria, nivel: tipo === "ameaca" ? 3 : 1,
    ancestralidade: "Humano", origem: "Nômade", profissao: "Caçador",
    atributos: { FOR: 1, DES: 0, INT: 0, VON: 0 },
    pontosPv: 0, pontosPm: 0, kit: 0,
  });
  return {
    id: `id-${nome}`, nome, ficha,
    recursos: { pv: 7, pvMax: 16, pm: 3, pmMax: 8,
      pa: 1, paMax: 2, par: 0, parMax: 1, donoId },
    imagem: { url: "https://exemplo.test/token.png",
      mime: "image/png", width: 200, height: 200 },
    grade: { dpi: 200, offset: { x: 0, y: 0 } },
    escala: { x: 1, y: 1 }, rotacao: 0,
  };
}

describe("biblioteca de fichas (v0.14.0)", () => {
  it("arquivo exporta e importa sem perder ficha/recursos como salvos", () => {
    const original = entrada("Lobo", "ameaca", "comum");
    const lidas = lerArquivoBiblioteca(serializarBiblioteca([original]));
    expect(lidas).toHaveLength(1);
    expect(lidas[0].nome).toBe("Lobo");
    expect(lidas[0].recursos.pv).toBe(7);
    expect(lidas[0].ficha.tipo).toBe("ameaca");
    expect(lidas[0].imagem?.url).toContain("token.png");
    expect(lerArquivoBiblioteca("não é json")).toEqual([]);
    expect(lerArquivoBiblioteca('{"formato":"outro","entradas":[]}')).toEqual([]);
  });

  it("importar várias bibliotecas monta bestiário sem duplicar idêntica", () => {
    const lobo = entrada("Lobo", "ameaca", "comum");
    const chefe = entrada("Chefe", "ameaca", "chefe");
    const primeira = mesclarBiblioteca([], [lobo]);
    const segunda = mesclarBiblioteca(primeira.entradas, [lobo, chefe]);
    expect(segunda.adicionadas).toBe(1);
    expect(segunda.repetidas).toBe(1);
    expect(segunda.entradas.map((e) => e.nome)).toEqual(["Lobo", "Chefe"]);
    // Mesmo id, conteúdo diferente: ganha id novo, nada sobrescreve.
    const alterado = { ...chefe, id: lobo.id, nome: "Outro" };
    const terceira = mesclarBiblioteca(segunda.entradas, [alterado]);
    expect(terceira.adicionadas).toBe(1);
    expect(new Set(terceira.entradas.map((e) => e.id)).size).toBe(3);
  });

  it("jogador só vê as próprias de Jogador; mestre vê tudo", () => {
    const minha = entrada("Minha", "jogador", null, jogador.id);
    const alheia = entrada("Alheia", "jogador", null, "outro");
    const ameaca = entrada("Lobo", "ameaca", "comum");
    const chefe = entrada("Chefe", "ameaca", "chefe");
    const todas = [minha, alheia, ameaca, chefe];
    expect(filtrarBiblioteca(todas, jogador, "", "tudo")
      .map((e) => e.nome)).toEqual(["Minha"]);
    expect(filtrarBiblioteca(todas, mestre, "", "chefes")
      .map((e) => e.nome)).toEqual(["Chefe"]);
    expect(filtrarBiblioteca(todas, mestre, "lob", "tudo")
      .map((e) => e.nome)).toEqual(["Lobo"]);
    expect(podeVerEntrada(ameaca, jogador)).toBe(false);
  });

  it("invocar aparece como salvou, numerado, ameaça invisível sem dono", () => {
    const lobo = entrada("Lobo", "ameaca", "comum", "jogador-1");
    const invocacao = prepararInvocacao(lobo, ["Lobo", "Lobo 2"], mestre)!;
    expect(invocacao.nome).toBe("Lobo 3");
    expect(invocacao.visivel).toBe(false);
    expect(invocacao.recursos).toMatchObject({ pv: 7, pm: 3, pa: 1, par: 0 });
    expect(invocacao.recursos.donoId).toBeNull();
    expect(invocacao.ficha.id).not.toBe(lobo.ficha.id);
    expect(prepararInvocacao(lobo, [], jogador)).toBeNull();
    const minha = entrada("Heroína", "jogador", null, null);
    const doJogador = prepararInvocacao(minha, [], jogador)!;
    expect(doJogador.nome).toBe("Heroína");
    expect(doJogador.visivel).toBe(true);
    expect(doJogador.recursos.donoId).toBe(jogador.id);
    expect(doJogador.recursos.pv).toBe(7);
  });

  it("salvar substitui mantendo id ou acrescenta cópia", () => {
    const lobo = entrada("Lobo", "ameaca", "comum");
    const novo = { ...entrada("Lobo", "ameaca", "comum"), id: "novo" };
    expect(salvarEntrada([lobo], novo, lobo.id)[0].id).toBe(lobo.id);
    expect(salvarEntrada([lobo], novo)).toHaveLength(2);
  });

  it("aparelho guarda e relê; entrada inválida é recusada", () => {
    const memoria = new Map<string, string>();
    const armazenamento = {
      getItem: (c: string) => memoria.get(c) ?? null,
      setItem: (c: string, v: string) => { memoria.set(c, v); },
    };
    expect(lerBibliotecaLocal(armazenamento)).toEqual([]);
    expect(gravarBibliotecaLocal(
      armazenamento, [entrada("Lobo", "ameaca", "comum")])).toBe(true);
    expect(lerBibliotecaLocal(armazenamento)[0].nome).toBe("Lobo");
    expect(normalizarEntrada({ nome: "X" })).toBeNull();
    expect(normalizarEntrada({
      ...entrada("Y"), imagem: { url: "javascript:alert(1)" },
    })?.imagem).toBeNull();
  });

  it("v0.14.7: invocar não carrega a grade da cena de origem", () => {
    const padrao = { url: "https://exemplo.test/i.png",
      mime: "image/png", width: 200, height: 200 };
    // Salvo em hexágonos: pegada fracionária e encaixe fora do
    // centro. Na cena atual vira 1×1 célula, encaixe no centro.
    const hex = { ...entrada("Goblin"),
      grade: { dpi: 200, offset: { x: 100, y: 86 } },
      escala: { x: 1, y: 1.1547 } };
    const atual = gradeParaCenaAtual(hex, padrao);
    expect(atual.grade).toEqual(
      { dpi: 200, offset: { x: 100, y: 100 } });
    expect(atual.escala).toEqual({ x: 1, y: 1 });
    // Grande 2×2 salvo em hex continua 2×2; miúdo 0,5 e 1×2 idem.
    const grande = gradeParaCenaAtual({ ...hex,
      escala: { x: 2, y: 2.3094 } }, padrao);
    expect(grande.grade.dpi).toBe(100);
    expect(grande.escala).toEqual({ x: 1, y: 1 });
    const miudo = gradeParaCenaAtual({ ...hex,
      grade: { dpi: 200, offset: { x: 0, y: 0 } },
      escala: { x: 0.5, y: 0.5 } }, padrao);
    expect(miudo.grade.dpi).toBe(400);
    const montaria = gradeParaCenaAtual({ ...hex,
      imagem: { ...padrao, height: 400 },
      escala: { x: 1, y: 1 } }, padrao);
    expect(montaria.grade.offset).toEqual({ x: 100, y: 200 });
    expect(montaria.escala).toEqual({ x: 1, y: 1 });
  });
});
